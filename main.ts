import { copyFile, mkdir, readFile } from "node:fs/promises";

// boost-x-daily-20261214-2000: copy POSTS.json to /output for make.fun.
const data = JSON.parse(await readFile("POSTS.json", "utf8"));
if (!Array.isArray(data.posts) || data.posts.length === 0) {
  throw new Error("POSTS.json must contain a non-empty posts array");
}
await mkdir("/output", { recursive: true });
await copyFile("POSTS.json", "/output/POSTS.json");
console.log("Wrote /output/POSTS.json with " + data.posts.length + " posts");
