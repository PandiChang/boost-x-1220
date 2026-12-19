import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
const data = JSON.parse(readFileSync("POSTS.json", "utf8"));
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) throw new Error("posts must be 1-4");
const accounts = new Set<string>();
for (const p of data.posts) {
  const m = /^https:\/\/x\.com\/([^/]+)\/status\/\d+$/.exec(p);
  if (!m) throw new Error("bad post url: " + p);
  accounts.add(m[1].toLowerCase());
}
if (accounts.size !== 1) throw new Error("posts must share one X account");
if (new Set(data.posts).size !== data.posts.length) throw new Error("duplicate post url");
mkdirSync("/output", { recursive: true });
copyFileSync("POSTS.json", "/output/POSTS.json");
