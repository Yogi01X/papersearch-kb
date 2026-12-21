const fs = require("node:fs");
const crypto = require("node:crypto");
const manifest = require("./addon/manifest.json");
const app = manifest.applications.zotero;
const version = manifest.version;
const base = "https://raw.githubusercontent.com/Yogi01X/papersearch-kb/main/";
if (app.id !== "knowledge@papersearch.local" || app.update_url !== base + "updates.json") {
  throw Error("Unexpected Zotero plugin ID or update URL");
}
if (!/^\d+\.\d+\.\d+$/.test(version)) throw Error("Expected stable version");
const file = "dist/PaperSearch-KB-" + version + ".xpi";
const update = {
  version,
  update_link: base + file,
  update_hash: "sha256:" + crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex"),
  applications: {zotero: {
    strict_min_version: app.strict_min_version,
    strict_max_version: app.strict_max_version
  }}
};
const feed = {addons: {[app.id]: {updates: [update]}}};
if (process.argv.includes("--write")) {
  fs.writeFileSync("updates.json", JSON.stringify(feed, null, 2) + "\n");
} else {
  require("node:assert/strict").deepEqual(JSON.parse(fs.readFileSync("updates.json","utf8")),feed);
  console.log("Verified", file, update.update_hash);
}
