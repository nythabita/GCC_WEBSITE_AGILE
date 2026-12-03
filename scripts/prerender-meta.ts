// Runs after `vite build`. The site renders in the browser, so dist/index.html alone gives every URL
// the same title and no link preview. This writes one HTML file per known route with that page's
// <head> tags (see src/data/seo.ts), plus 404.html and sitemap.xml. Vercel serves these files
// directly (cleanUrls in vercel.json); the app itself is unchanged and still takes over in the browser.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { growthWorkJobs } from "../src/data/growthwork-jobs.ts";
import { headTags, jobApplyMeta, jobMeta, notFoundMeta, pageMeta, SITE_URL, type PageMeta } from "../src/data/seo.ts";

const dist = join(import.meta.dirname, "..", "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const block = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
if (!block.test(template)) throw new Error("index.html has no <!-- seo:start --> … <!-- seo:end --> block");

// "/" → index.html, "/about" → about.html, "/learn/growthcamp" → learn/growthcamp.html.
const fileFor = (path: string) => (path === "/" ? "index.html" : `${path.slice(1)}.html`);

function write(path: string, meta: PageMeta, file = fileFor(path)) {
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, template.replace(block, headTags(meta, path)));
}

const pages: [string, PageMeta][] = [
  ...Object.entries(pageMeta),
  ...growthWorkJobs.flatMap((job): [string, PageMeta][] => [
    [`/apply/growthwork/${job.id}`, jobMeta(job)],
    [`/apply/growthwork/${job.id}/lamar`, jobApplyMeta(job)],
  ]),
];
for (const [path, meta] of pages) write(path, meta);
write("/404", notFoundMeta, "404.html");

const today = new Date().toISOString().slice(0, 10);
const urls = pages
  .filter(([, meta]) => !meta.noindex)
  .map(([path]) => `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod></url>`);
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);

console.log(`prerender-meta: ${pages.length} pages, 404.html, sitemap.xml (${urls.length} URLs)`);
