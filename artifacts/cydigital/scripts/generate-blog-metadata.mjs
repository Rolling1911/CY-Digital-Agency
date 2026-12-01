import { writeFile } from "node:fs/promises";
import { blogArticles } from "../src/content/blogArticles.ts";

const metadata = blogArticles.map((article) => ({
  id: article.id,
  slug: article.slug,
  publishedAt: article.publishedAt,
  updatedAt: article.updatedAt ?? null,
  author: article.author,
  image: article.image,
  content: Object.fromEntries(
    ["el", "en"].map((language) => {
      const content = article.content[language];

      return [
        language,
        {
          title: content.title,
          seoTitle: content.seoTitle,
          seoDescription: content.seoDescription,
          category: content.category,
        },
      ];
    }),
  ),
}));

const output = [
  "// Automatically generated from blogArticles.ts.",
  "// Do not edit manually.",
  "",
  "export const blogMetadata = " +
    JSON.stringify(metadata, null, 2) + ";",
  "",
  "export function getBlogMetadataByPath(pathname: string) {",
  '  const normalizedPath = pathname.replace(/\\/+$/, "");',
  "",
  "  return blogMetadata.find(",
  "    (article) =>",
  '      "/blog/" + article.slug.el === normalizedPath ||',
  '      "/en/blog/" + article.slug.en === normalizedPath,',
  "  );",
  "}",
  "",
].join("\n");

await writeFile(
  new URL("../src/content/blogMetadata.ts", import.meta.url),
  output,
  "utf8",
);

console.log(
  "Generated metadata for " +
    metadata.length +
    " bilingual articles."
);
