// Generates the finder data and comparison tables from tools.json, and checks the
// handwritten files against it.
//
//   node .github/scripts/build.mjs          write generated content, then check
//   node .github/scripts/build.mjs --check  change nothing, fail if anything is out of date
import fs from "node:fs";
import { SECTIONS, LICENSES, FEATURES, OSES, loadTools } from "./tools.mjs";

const checkOnly = process.argv.includes("--check");
const errors = [];
const tools = loadTools();
const total = tools.length;
const read = (file) => fs.readFileSync(file, "utf8");
const link = (tool) => `[${tool.name}](${tool.url})`;
const inSection = (section) => tools.filter((t) => t.section === section);

function validate() {
  const seen = new Set();
  for (const t of tools) {
    const fail = (msg) => errors.push(`tools.json: ${t.name ?? "(unnamed)"}: ${msg}`);
    if (!t.name || !t.desc) fail("name and desc are required");
    if (seen.has(t.name)) fail("duplicate name");
    seen.add(t.name);
    if (!/^https?:\/\/[^\s"<>]+[^\s"<>/]$/.test(t.url ?? "")) fail("url must be a full link without a trailing slash");
    if (t.repo && !/^[\w.-]+\/[\w.-]+$/.test(t.repo)) fail("repo must look like owner/name");
    if (!LICENSES.includes(t.license)) fail(`license must be one of: ${LICENSES.join(", ")}`);
    if (!t.os?.length || t.os.some((o) => !OSES.includes(o))) fail(`os must use: ${OSES.join(", ")}`);
    if (!Array.isArray(t.features) || t.features.some((f) => !FEATURES.includes(f))) fail(`features must use: ${FEATURES.join(", ")}`);
    if (!Array.isArray(t.tags)) fail("tags must be a list");
    if (!t.install?.cmd && !t.install?.note) fail("install needs a cmd or a note");
    const section = SECTIONS[t.section];
    if (!section) fail(`section must be one of: ${Object.keys(SECTIONS).join(", ")}`);
    else {
      const want = Object.keys(section.columns);
      const have = Object.keys(t.matrix ?? {});
      if (want.some((k) => !t.matrix?.[k]) || have.some((k) => !want.includes(k))) fail(`matrix needs exactly: ${want.join(", ")}`);
    }
  }
  if (errors.length) finish();
}

// Replaces exactly one match, so a moved or missing anchor is an error instead of a silent no-op.
function replaceOnce(text, pattern, replacement, what) {
  const found = text.match(new RegExp(pattern.source, pattern.flags + "g")) ?? [];
  if (found.length !== 1) {
    errors.push(`${what}: expected 1 match, found ${found.length}`);
    return text;
  }
  return text.replace(pattern, replacement);
}

function buildFinder(html) {
  const rows = tools.map(({ name, url, section, os, features, tags, license, install, desc, matrix }) =>
    "      " + JSON.stringify({ name, url, category: SECTIONS[section].category, section, layout: matrix.layout, os, features, tags, license, install, desc }).replace(/</g, "\\u003c"));
  const block = `const APPS = [\n${rows.join(",\n")}\n    ];`;
  html = replaceOnce(html, /(\/\/ BEGIN GENERATED TOOLS[^\n]*\n)[\s\S]*?( *\/\/ END GENERATED TOOLS)/, (_, a, b) => `${a}    ${block}\n${b}`, "finder data markers");
  html = replaceOnce(html, /(Filter and compare )\d+/, `$1${total}`, "finder meta description");
  html = replaceOnce(html, /(file manager across )\d+/, `$1${total}`, "finder intro");
  html = replaceOnce(html, /Showing \d+ of \d+ file managers/, `Showing ${total} of ${total} file managers`, "finder result count");
  const counts = { countAll: total };
  for (const [id, category] of [["countTerminal", "Terminal"], ["countDesktop", "Desktop"], ["countWeb", "Web-based"], ["countMobile", "Mobile"]]) {
    counts[id] = tools.filter((t) => SECTIONS[t.section].category === category).length;
  }
  for (const [id, n] of Object.entries(counts)) html = replaceOnce(html, new RegExp(`(id="${id}">)\\d+`), `$1${n}`, `finder ${id}`);
  return html;
}

function buildComparison(md) {
  for (const [section, { columns }] of Object.entries(SECTIONS)) {
    const header = ["Name", ...Object.values(columns), "License"];
    const rows = inSection(section).map((t) => [link(t), ...Object.keys(columns).map((k) => t.matrix[k]), t.license]);
    const table = [header, header.map(() => ":---"), ...rows].map((r) => `| ${r.join(" | ")} |`).join("\n");
    const pattern = new RegExp(`(^#{2,3} ${section}\\n\\n)\\|[^\\n]*(?:\\n\\|[^\\n]*)*`, "m");
    md = replaceOnce(md, pattern, (_, heading) => heading + table, `COMPARISON.md table "${section}"`);
  }
  return md;
}

function output(file, transform) {
  const before = read(file);
  const after = transform(before);
  if (before === after) return;
  if (checkOnly) errors.push(`${file} is out of date. Run: node .github/scripts/build.mjs`);
  else {
    fs.writeFileSync(file, after);
    console.log(`Updated ${file}`);
  }
}

// The README is handwritten, so it is only ever checked.
function checkReadme() {
  const md = read("README.md");
  const listed = {};
  let section = "";
  for (const line of md.split("\n")) {
    const heading = line.match(/^#{2,3} (.+)/);
    if (heading) section = heading[1];
    else if (SECTIONS[section] && line.startsWith("- ")) (listed[section] ??= []).push(line);
  }
  for (const name of Object.keys(SECTIONS)) {
    const expected = inSection(name).map((t) => `- ${link(t)} - ${t.desc.replace(/\.$/, "")} (${t.license}).`);
    const actual = listed[name] ?? [];
    for (const l of expected) if (!actual.includes(l)) errors.push(`README.md, ${name}: missing or different, expected:\n    ${l}`);
    for (const l of actual) if (!expected.includes(l)) errors.push(`README.md, ${name}: not in tools.json:\n    ${l}`);
    const names = actual.map((l) => l.match(/\[([^\]]+)\]/)?.[1] ?? l);
    const sorted = [...names].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
    if (names.join() !== sorted.join()) errors.push(`README.md, ${name}: entries are not in alphabetical order`);
  }
  if (!md.includes(`[Filter ${total} tools]`)) errors.push(`README.md: the finder link should say "Filter ${total} tools"`);
}

function checkGuide() {
  const known = new Set(tools.map((t) => t.url));
  for (const [, name, url] of read("GUIDE.md").matchAll(/\[([^\]]+)\]\((https?:[^)]+)\)/g)) {
    if (!url.includes("cgougui.github.io") && !known.has(url)) errors.push(`GUIDE.md: ${name} (${url}) is not in tools.json`);
  }
}

// Map labels are shortened ("Total Cmd", "Caja / Nemo"), so match them as part of a tool name.
function checkLandscape() {
  for (const [, label] of read("docs/landscape.svg").matchAll(/class="pill-\w+-text"[^>]*>([^<]+)</g)) {
    for (const part of label.split(" / ")) {
      const name = part.replace(/\bCmd\b/, "Commander");
      if (!tools.some((t) => t.name.includes(name))) errors.push(`docs/landscape.svg: "${part}" is not in tools.json`);
    }
  }
}

function checkBanner() {
  for (const [, name] of read("docs/banner.svg").matchAll(/class="(?:tool|name)"[^>]*>([^<]+)</g)) {
    if (!tools.some((t) => t.name === name)) errors.push(`docs/banner.svg: "${name}" is not in tools.json`);
  }
}

function finish() {
  if (errors.length) {
    console.error(`${errors.length} problem(s):\n` + errors.map((e) => `- ${e}`).join("\n"));
    process.exit(1);
  }
  console.log(`OK: ${total} tools, everything matches tools.json`);
}

validate();
output("docs/index.html", buildFinder);
output("COMPARISON.md", buildComparison);
output("GUIDE.md", (md) => replaceOnce(md, /(With )\d+( active file managers)/, `$1${total}$2`, "GUIDE.md count"));
output(".github/social-preview.html", (html) => {
  const next = replaceOnce(html, /(<p>)\d+( tools)/, `$1${total}$2`, "social preview count");
  if (next !== html && !checkOnly) console.log("The tool count changed: re-render docs/social-preview.png (see the comment in .github/social-preview.html)");
  return next;
});
checkReadme();
checkGuide();
checkLandscape();
checkBanner();
finish();
