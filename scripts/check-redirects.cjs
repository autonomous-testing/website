// Checks every retired URL in redirects.csv against a live host (backlog#5344):
//   node scripts/check-redirects.cjs https://wopee-io.pages.dev
// For each source it requests the path with and without the trailing slash and once with a query
// string, and expects the CSV status plus a Location equal to the target (query kept when the CSV
// says preserve_query_string). It also expects a few live pages to answer 200. Exit 1 on any miss.
const fs = require("fs");
const path = require("path");
const { parse } = require("./build-redirects.cjs");

const base = (process.argv[2] || "https://wopee.io").replace(/\/$/, "");
const csv = fs.readFileSync(path.join(__dirname, "..", "redirects.csv"), "utf8");
const preserve = new Map(
  csv
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => [line.split(",")[0].slice("wopee.io".length), /true/i.test(line.split(",")[3] || "")]),
);
const LIVE_PAGES = ["/", "/pricing/", "/terms-and-conditions/", "/about-us/", "/mcp/", "/agent-setup/prompt.md"];

async function probe(url) {
  const res = await fetch(url, { method: "GET", redirect: "manual" });
  return { status: res.status, location: res.headers.get("location") };
}

(async () => {
  const misses = [];
  let checks = 0;
  for (const { from, to, status } of parse(csv)) {
    const cases = [
      { path: from, want: to },
      { path: from.replace(/\/$/, ""), want: to },
      { path: `${from}?utm_source=redirect-check`, want: preserve.get(from) ? `${to}?utm_source=redirect-check` : to },
    ];
    for (const c of cases) {
      checks++;
      const got = await probe(base + c.path);
      const location = got.location && new URL(got.location, base).href;
      if (String(got.status) !== status || location !== c.want) {
        misses.push(`${c.path}: got ${got.status} ${got.location || "(no Location)"}, want ${status} ${c.want}`);
      }
    }
  }
  for (const page of LIVE_PAGES) {
    checks++;
    const got = await probe(base + page);
    if (got.status !== 200) misses.push(`${page}: got ${got.status}, want 200`);
  }
  console.log(`${base}: ${checks - misses.length}/${checks} checks passed`);
  for (const miss of misses) console.log(`  MISS ${miss}`);
  process.exit(misses.length ? 1 : 0);
})();
