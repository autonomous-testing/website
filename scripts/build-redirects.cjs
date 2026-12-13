// Writes build/_redirects from redirects.csv so Cloudflare Pages serves the retired URLs as real
// 301s (backlog#5344). redirects.csv stays the single source of truth; the format is the one the
// Cloudflare Bulk Redirect list used: no header, `source,target,status,preserve_query_string`,
// source without scheme (`wopee.io/beer/`), target with it.
//
// Pages matches a source path exactly, so a source ending in `/` also gets its slashless twin.
// Pages caps a _redirects file at 2,000 static rules.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const csvPath = path.join(root, "redirects.csv");
const outDir = path.join(root, "build");
const MAX_RULES = 2000;

function parse(csv) {
  return csv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      const [source, target, status] = line.split(",");
      const where = `redirects.csv line ${i + 1}`;
      if (!source || !target || !status)
        throw new Error(`${where}: expected source,target,status,preserve_query_string`);
      if (!source.startsWith("wopee.io/"))
        throw new Error(`${where}: source must start with wopee.io/ (got ${source})`);
      if (!/^https:\/\//.test(target)) throw new Error(`${where}: target must be an https:// URL (got ${target})`);
      if (!["301", "302", "307", "308"].includes(status)) throw new Error(`${where}: unsupported status ${status}`);
      return { from: source.slice("wopee.io".length), to: target, status };
    });
}

function toRules(rows) {
  const seen = new Set();
  const rules = [];
  for (const { from, to, status } of rows) {
    const variants = from.length > 1 && from.endsWith("/") ? [from, from.slice(0, -1)] : [from];
    for (const variant of variants) {
      if (seen.has(variant)) continue;
      seen.add(variant);
      rules.push(`${variant} ${to} ${status}`);
    }
  }
  if (rules.length > MAX_RULES) throw new Error(`${rules.length} redirect rules, Cloudflare Pages allows ${MAX_RULES}`);
  return rules;
}

if (require.main === module) {
  if (!fs.existsSync(outDir)) throw new Error("build/ does not exist: run docusaurus build first");
  const rules = toRules(parse(fs.readFileSync(csvPath, "utf8")));
  const header = "# Generated from redirects.csv by scripts/build-redirects.cjs. Edit the CSV, not this file.\n";
  fs.writeFileSync(path.join(outDir, "_redirects"), header + rules.join("\n") + "\n");
  console.log(`build/_redirects: ${rules.length} rules`);
}

module.exports = { parse, toRules };
