// Shared helpers for reading tools.json, the single source of truth for tool data.
import fs from "node:fs";

export const TOOLS_PATH = "tools.json";

const REMOTE_COLUMNS = { platforms: "Platforms", layout: "Layout Style", terminal: "Embedded Terminal", remote: "Remote Protocols" };

// Section -> finder category and COMPARISON.md columns (Name and License are added automatically).
export const SECTIONS = {
  "Terminal": { category: "Terminal", columns: { platforms: "Platforms", layout: "Layout Style", shell: "Embedded / Shell Access", extensibility: "Extensibility" } },
  "Linux": { category: "Desktop", columns: REMOTE_COLUMNS },
  "Windows": { category: "Desktop", columns: REMOTE_COLUMNS },
  "macOS": { category: "Desktop", columns: REMOTE_COLUMNS },
  "Cross-platform": { category: "Desktop", columns: REMOTE_COLUMNS },
  "Web-based": { category: "Web-based", columns: { stack: "Stack", layout: "Layout Style", console: "Built-in Console / Editor", remote: "Remote / Protocols" } },
  "Mobile": { category: "Mobile", columns: { platforms: "Platforms", layout: "Layout Style", remote: "Remote Protocols", system: "Root / System Access" } }
};

export const LICENSES = ["Open Source", "Freeware", "Freemium", "Commercial"];
export const FEATURES = ["dual-pane", "miller", "terminal", "sftp", "webdav-s3", "plugins"];
export const OSES = ["Linux", "macOS", "Windows", "Web", "Android", "iOS"];

export function loadTools() {
  return JSON.parse(fs.readFileSync(TOOLS_PATH, "utf8"));
}

export function installCommands(tool) {
  const { cmd, byOs = {} } = tool.install;
  return [cmd, ...Object.values(byOs)].filter(Boolean);
}
