// Runs after `vite build` (see package.json). Takes the server build of the
// app, renders it to HTML and writes it into dist/index.html, so the page
// has real content and structured data before any JavaScript runs.
import { readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.cwd();
const htmlPath = path.join(root, "dist", "index.html");
const server = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

let html = await readFile(htmlPath, "utf8");

const mark = (token) => {
  if (!html.includes(token)) throw new Error(`prerender: "${token}" not found in dist/index.html`);
};

mark('<div id="root"></div>');
html = html.replace('<div id="root"></div>', `<div id="root" data-prerendered>${server.render()}</div>`);

mark("<!--seo-jsonld-->");
html = html.replace(
  "<!--seo-jsonld-->",
  `<script type="application/ld+json">${JSON.stringify(server.jsonLd()).replace(/</g, "\\u003c")}</script>`,
);

await writeFile(htmlPath, html);
await writeFile(path.join(root, "dist", "llms.txt"), server.llmsTxt());
await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });

console.log(`prerendered dist/index.html (${(html.length / 1024).toFixed(0)} kB) and dist/llms.txt`);
