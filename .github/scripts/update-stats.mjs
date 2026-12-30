import fs from "node:fs";
import path from "node:path";

const INDEX_PATH = path.resolve("docs/index.html");
const STATS_PATH = path.resolve("docs/stats.json");

// Verified GitHub repositories for open-source entries whose primary link is an official website
const EXTRA_GITHUB_REPOS = {
  "Files": "files-community/Files",
  "Explorer++": "derceg/explorerplusplus",
  "Far Manager": "FarGroup/FarManager",
  "Midnight Commander": "MidnightCommander/mc",
  "Double Commander": "doublecmd/doublecmd",
  "muCommander": "mucommander/mucommander"
};

function extractApps(html) {
  const regex = /\{\s*name:\s*"([^"]+)",\s*url:\s*"(https?:\/\/[^"]+)"/g;
  const apps = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    apps.push({ name: match[1], url: match[2] });
  }
  return apps;
}

function getRepoSlug(app) {
  if (EXTRA_GITHUB_REPOS[app.name]) return EXTRA_GITHUB_REPOS[app.name];
  const m = app.url.match(/^https?:\/\/github\.com\/([^/]+\/[^/#?]+)/i);
  return m ? m[1].replace(/\.git$/, "") : null;
}

async function fetchJson(url, headers) {
  const res = await fetch(url, { headers });
  if (!res.ok) return null;
  return res.json();
}

async function main() {
  const html = fs.readFileSync(INDEX_PATH, "utf8");
  const apps = extractApps(html);

  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "awesome-file-managers-stats-updater"
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const repos = {};
  for (const app of apps) {
    const slug = getRepoSlug(app);
    if (!slug) continue;

    try {
      const repoData = await fetchJson(`https://api.github.com/repos/${slug}`, headers);
      if (!repoData) {
        console.warn(`Skipped ${app.name} (${slug}): repo API unavailable`);
        continue;
      }

      const releaseData = await fetchJson(`https://api.github.com/repos/${slug}/releases/latest`, headers);
      repos[app.name] = {
        repo: slug,
        stars: repoData.stargazers_count ?? 0,
        pushedAt: repoData.pushed_at ?? null,
        releaseTag: releaseData?.tag_name ?? null,
        releaseAt: releaseData?.published_at ?? null,
        language: repoData.language ?? null
      };
      console.log(`Updated ${app.name}: ★ ${repos[app.name].stars}`);
    } catch (err) {
      console.warn(`Error fetching ${app.name} (${slug}):`, err.message);
    }
  }

  const output = {
    updatedAt: new Date().toISOString(),
    repos
  };
  fs.writeFileSync(STATS_PATH, JSON.stringify(output, null, 2) + "\n", "utf8");
  console.log(`Wrote ${Object.keys(repos).length} repositories to ${STATS_PATH}`);
}

main();
