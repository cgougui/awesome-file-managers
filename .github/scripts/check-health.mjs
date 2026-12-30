// Looks for archived or inactive repositories, dead links and missing install packages.
// Prints a Markdown report. Problems are confirmed failures; anything that could not be
// checked (rate limits, bot blocking, timeouts) is listed separately.
import { loadTools, installCommands } from "./tools.mjs";

const INACTIVE_DAYS = 365;
const CONCURRENCY = 8;
const UA = "awesome-file-managers-health-check";
const problems = [];
const unchecked = [];

async function request(url, headers = {}) {
  let last;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA, ...headers }, signal: AbortSignal.timeout(15000) });
      if (res.status < 500 && res.status !== 429) return res;
      last = `HTTP ${res.status}`;
      await res.body?.cancel();
    } catch (err) {
      last = err.cause?.code ?? err.name;
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
  throw new Error(last);
}

// Returns the response, or null if the thing does not exist.
async function lookup(url, headers) {
  const res = await request(url, headers);
  if (res.status === 404 || res.status === 410) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

const github = (path) => lookup(`https://api.github.com/${path}`, {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})
});

async function checkRepo({ repo }) {
  const res = await github(`repos/${repo}`);
  if (!res) return `repository ${repo} no longer exists`;
  const data = await res.json();
  if (data.archived) return `repository ${repo} is archived`;
  const days = Math.floor((Date.now() - Date.parse(data.pushed_at)) / 86400000);
  if (days > INACTIVE_DAYS) return `no commits to ${repo} for ${days} days`;
  if (data.full_name.toLowerCase() !== repo.toLowerCase()) return `repository moved from ${repo} to ${data.full_name}`;
}

async function checkLink({ url }) {
  try {
    if (!(await lookup(url))) return `dead link: ${url}`;
  } catch (err) {
    if (err.message === "ENOTFOUND") return `domain no longer resolves: ${url}`;
    throw err;
  }
}

async function checkPackage(cmd) {
  const missing = `package not found: \`${cmd}\``;
  let m;
  if ((m = cmd.match(/^brew install (--cask )?(\S+)$/))) {
    const [, cask, name] = m;
    if (name.includes("/")) {
      const [owner, tap, pkg] = name.split("/");
      return (await github(`repos/${owner}/homebrew-${tap}/contents/${cask ? "Casks" : "Formula"}/${pkg}.rb`)) ? undefined : missing;
    }
    const res = await lookup(`https://formulae.brew.sh/api/${cask ? "cask" : "formula"}/${name}.json`);
    if (!res) return missing;
    const data = await res.json();
    if (data.disabled || data.deprecated) return `package ${data.disabled ? "disabled" : "deprecated"} in Homebrew: \`${cmd}\``;
    return;
  }
  if (cmd.startsWith("winget install ")) {
    const id = cmd.match(/--id[= ](\S+)/)?.[1] ?? cmd.split(" ").find((w, i) => i > 1 && !w.startsWith("-"));
    return (await github(`repos/microsoft/winget-pkgs/contents/manifests/${id[0].toLowerCase()}/${id.split(".").map(encodeURIComponent).join("/")}`)) ? undefined : missing;
  }
  if ((m = cmd.match(/^npm install (\S+)/))) return (await lookup(`https://registry.npmjs.org/${m[1]}`)) ? undefined : missing;
  if ((m = cmd.match(/^pip install (\S+)$/))) return (await lookup(`https://pypi.org/pypi/${m[1]}/json`)) ? undefined : missing;
  if ((m = cmd.match(/^cargo install --git (\S+?)(\.git)?$/))) return (await lookup(m[1])) ? undefined : missing;
  if ((m = cmd.match(/^cargo install (\S+)$/))) return (await lookup(`https://crates.io/api/v1/crates/${m[1]}`)) ? undefined : missing;
  throw new Error("unknown package manager");
}

const jobs = loadTools().flatMap((tool) => [
  ...(tool.repo ? [[tool, `repository ${tool.repo}`, () => checkRepo(tool)]] : []),
  [tool, `link ${tool.url}`, () => checkLink(tool)],
  ...installCommands(tool).map((cmd) => [tool, `\`${cmd}\``, () => checkPackage(cmd)])
]);
const jobCount = jobs.length;

await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  for (let job; (job = jobs.shift()); ) {
    const [tool, what, run] = job;
    try {
      const problem = await run();
      if (problem) problems.push(`- **${tool.name}:** ${problem}`);
    } catch (err) {
      unchecked.push(`- **${tool.name}:** ${what} (${err.message})`);
    }
  }
}));

const lines = [problems.length ? `## Problems (${problems.length})` : "No problems found.", ...problems.sort()];
if (unchecked.length) lines.push("", `## Could not be checked (${unchecked.length})`, "Often bot blocking or rate limits. Check by hand if one keeps appearing.", "", ...unchecked.sort());
lines.push("", `${jobCount} checks run.`);
console.log(lines.join("\n"));

// A run where most checks could not complete says nothing about the list.
if (unchecked.length > jobCount / 2) process.exit(2);
process.exitCode = problems.length ? 1 : 0;
