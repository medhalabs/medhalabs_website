// Turns the built app into real HTML pages, so visitors, search engines and
// link previews get the content without waiting for JavaScript.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { NOT_FOUND, render, ROUTES, SITE } from "../dist-ssr/entry-server.js";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const template = await readFile(join(dist, "index.html"), "utf8");
const HEAD = /<!--head-->[\s\S]*?<!--\/head-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error("index.html is missing the head markers or the root element");
}

const page = (route) => {
  const { head, html } = render(route);
  return template
    .replace(HEAD, () => head)
    .replace('<html lang="en">', () => `<html lang="en" data-path="${route.path}">`)
    .replace(ROOT, () => `<div id="root">${html}</div>`);
};

for (const route of ROUTES) {
  const file = join(dist, route.path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(route));
}
await writeFile(join(dist, "404.html"), page(NOT_FOUND));

const urls = ROUTES.map((r) => `  <url><loc>${SITE}${r.path}</loc></url>`).join("\n");
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`Pre-rendered ${ROUTES.length} pages, 404.html and sitemap.xml`);
