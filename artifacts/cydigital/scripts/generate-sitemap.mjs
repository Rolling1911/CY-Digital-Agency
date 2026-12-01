import { writeFile } from "node:fs/promises";
import { languageRoutes } from "../src/lib/languageRoutes.ts";
import {
  blogArticles,
  getBlogArticlePath,
} from "../src/content/blogArticles.ts";

const SITE_URL = "https://cydigital.agency";

const escapeXml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const absoluteUrl = (route) =>
  escapeXml(`${SITE_URL}${route}`);

const articleDates = new Map(
  blogArticles.flatMap((article) =>
    ["el", "en"].map((language) => [
      getBlogArticlePath(article, language),
      article.updatedAt ?? article.publishedAt,
    ]),
  ),
);

const pairs = Object.values(languageRoutes);
const paths = pairs.flatMap((pair) => [pair.el, pair.en]);

if (new Set(paths).size !== paths.length) {
  throw new Error("Duplicate sitemap URLs detected.");
}

const entries = pairs.flatMap((pair) =>
  ["el", "en"].map((language) => {
    const route = pair[language];
    const lastmod = articleDates.get(route);

    return [
      "  <url>",
      `    <loc>${absoluteUrl(route)}</loc>`,
      ...(lastmod
        ? [`    <lastmod>${escapeXml(lastmod)}</lastmod>`]
        : []),
      `    <xhtml:link rel="alternate" hreflang="el" href="${absoluteUrl(pair.el)}" />`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${absoluteUrl(pair.en)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(pair.el)}" />`,
      "  </url>",
    ].join("\n");
  }),
);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...entries,
  "</urlset>",
  "",
].join("\n");

await writeFile(
  new URL("../public/sitemap.xml", import.meta.url),
  sitemap,
  "utf8",
);

console.log(`Sitemap generated: ${paths.length} unique URLs.`);
