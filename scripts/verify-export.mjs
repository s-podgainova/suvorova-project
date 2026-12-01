import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

import projectData from "../data/projects/projectsData.js";

const exportRoot = path.resolve("out");
const requiredPages = [
  "index.html",
  "about/index.html",
  "services/index.html",
  "contacts/index.html",
  "projects/index.html",
  "404.html",
  ...projectData.projects.map(({ slug }) => `projects/${slug}/index.html`),
];

for (const page of requiredPages) {
  assert(statSync(path.join(exportRoot, page)).size > 0, `Empty page: ${page}`);
}

const missing = new Set();
const htmlFiles = readdirSync(exportRoot, { recursive: true })
  .filter((file) => file.endsWith(".html"));

for (const file of htmlFiles) {
  const html = readFileSync(path.join(exportRoot, file), "utf8");
  for (const [, attribute, value] of html.matchAll(/\b(href|src|srcset)="([^"]+)"/gi)) {
    const urls = attribute.toLowerCase() === "srcset"
      ? value.split(",").map((candidate) => candidate.trim().split(/\s+/)[0])
      : [value];

    for (const url of urls) {
      if (!url.startsWith("/") || url.startsWith("//")) continue;
      const pathname = decodeURIComponent(url.split(/[?#]/)[0]);
      const target = path.join(exportRoot, pathname);
      const file = existsSync(target) && statSync(target).isDirectory()
        ? path.join(target, "index.html")
        : target;
      if (!existsSync(file) || !statSync(file).isFile() || statSync(file).size === 0) {
        missing.add(pathname);
      }
    }
  }
}

assert.equal(missing.size, 0, `Missing exported files:\n${[...missing].join("\n")}`);
console.log(`Verified ${htmlFiles.length} HTML files and their local links.`);
