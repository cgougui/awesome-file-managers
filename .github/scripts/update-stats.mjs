import fs from "node:fs";
import { loadTools } from "./tools.mjs";

const STATS_PATH = "docs/stats.json";

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "awesome-file-managers-stats-updater"
};
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function fetchJson(url) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const previous = JSON.parse(fs.readFileSync(STATS_PATH, "utf8")).repos;
let failed = 0;

const entries = await Promise.all(loadTools().filter((t) => t.repo).map(async ({ name, repo }) => {
  try {
    const [data, release] = await Promise.all([
      fetchJson(`https://api.github.com/repos/${repo}`),
      fetchJson(`https://api.github.com/repos/${repo}/releases/latest`)
    ]);
    if (!data) throw new Error("repository not found");
    return [name, {
      repo,
      stars: data.stargazers_count ?? 0,
      pushedAt: data.pushed_at ?? null,
      releaseTag: release?.tag_name ?? null,
      releaseAt: release?.published_at ?? null,
      language: data.language ?? null
    }];
  } catch (err) {
    failed++;
    console.warn(`${name} (${repo}): ${err.message}; keeping the previous stats`);
    return [name, previous[name]];
  }
}));

if (failed === entries.length) {
  console.error("Every request failed; stats.json was not changed.");
  process.exit(1);
}

const repos = Object.fromEntries(entries.filter(([, stats]) => stats));
fs.writeFileSync(STATS_PATH, JSON.stringify({ updatedAt: new Date().toISOString(), repos }, null, 2) + "\n");
console.log(`Wrote ${Object.keys(repos).length} repositories to ${STATS_PATH}`);
