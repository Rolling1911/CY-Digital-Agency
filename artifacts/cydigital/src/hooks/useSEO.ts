import { useEffect } from "react";
import { useLocation } from "wouter";
import { languageRoutes } from "@/lib/languageRoutes";
import { getBlogMetadataByPath } from "@/content/blogMetadata";

import {
  SITE_URL,
  BUSINESS_ID,
  getBusinessSchema,
  getWebsiteSchema,
  getPageSchema,
  getServiceSchema,
  getFAQSchema,
  getPackageSchema,
  getServiceCatalogueSchema,
  getBreadcrumbSchema,
  type BreadcrumbEntry,
  type FAQEntry,
} from "@/lib/structuredData";

interface SEOOptions {
  title: string;
  description: string;
  path: string;
  service?: {
    name: string;
    description: string;
  };
  faqs?: readonly FAQEntry[];
}

function normalizePath(path: string) {
  let result = path;
  while (result.length > 1 && result.endsWith("/")) {
    result = result.slice(0, -1);
  }
  return result;
}

function setMetaTag(selector: string, attr: string, key: string, value: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;

  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }

  el.setAttribute("content", value);
}

function setLinkTag(rel: string, attributes: Record<string, string>) {
  const selector = `link[rel="${rel}"]${
    attributes.hreflang ? `[hreflang="${attributes.hreflang}"]` : ""
  }`;

  let el = document.querySelector(selector) as HTMLLinkElement | null;

  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    el!.setAttribute(key, value);
  });
}

export function useSEO({
  title,
  description,
  path,
  service,
  faqs,
}: SEOOptions) {
  const [location] = useLocation();

  useEffect(() => {
    const currentPath = normalizePath(location);
    const basePath = normalizePath(path);
    const article = getBlogMetadataByPath(currentPath);
    const currentLanguage =
      currentPath === "/en" || currentPath.startsWith("/en/")
        ? "en"
        : "el";

    const articleContent = article?.content[currentLanguage];

    const socialImage = article
      ? `${SITE_URL}${article.image}`
      : `${SITE_URL}/opengraph.png`;

    const matchingRoute = Object.values(languageRoutes).find(
      (routes) => normalizePath(routes.el) === basePath,
    );

    const greekPath = matchingRoute?.el ?? basePath;
    const englishPath = matchingRoute?.en;

    const canonicalPath = matchingRoute
      ? currentPath === normalizePath(matchingRoute.en)
        ? matchingRoute.en
        : matchingRoute.el
      : basePath;

    const canonical = `${SITE_URL}${canonicalPath}`;

    const pageType =
      basePath === languageRoutes.about.el
        ? "AboutPage"
        : basePath === languageRoutes.contact.el
          ? "ContactPage"
          : basePath === languageRoutes.blog.el ||
              basePath === languageRoutes.services.el
            ? "CollectionPage"
            : "WebPage";

    let structuredData = document.getElementById(
      "site-structured-data",
    ) as HTMLScriptElement | null;

    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.id = "site-structured-data";
      structuredData.type = "application/ld+json";
      document.head.appendChild(structuredData);
    }

    const districtByPath: Record<string, string> = {
      [languageRoutes.webDesignLarnaca.el]: "Larnaca District",
      [languageRoutes.webDesignNicosia.el]: "Nicosia District",
      [languageRoutes.webDesignLimassol.el]: "Limassol District",
      [languageRoutes.webDesignPaphos.el]: "Paphos District",
      [languageRoutes.webDesignFamagusta.el]: "Famagusta District",
    };

    const pageSchema = getPageSchema({
      canonicalUrl: canonical,
      title,
      description,
      language: currentLanguage,
      pageType,
    });

    const graph: object[] = [
      getBusinessSchema(currentLanguage),
      getWebsiteSchema(),
      faqs?.length
        ? {
            ...pageSchema,
            ...getFAQSchema(canonical, faqs),
          }
        : pageSchema,
    ];

    if (service) {
      graph.push(
        getServiceSchema({
          canonicalUrl: canonical,
          name: service.name,
          description: service.description,
          area: districtByPath[basePath],
        }),
      );
    }

    document.title = title;

    setMetaTag(
      'meta[name="robots"]',
      "name",
      "robots",
      "index, follow",
    );

    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[property="og:title"]', "property", "og:title", title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", description);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonical);
    setMetaTag(
      'meta[property="og:type"]',
      "property",
      "og:type",
      article ? "article" : "website",
    );

    setMetaTag(
      'meta[property="og:image"]',
      "property",
      "og:image",
      socialImage,
    );

    setMetaTag(
      'meta[property="og:locale"]',
      "property",
      "og:locale",
      currentLanguage === "el" ? "el_CY" : "en_GB",
    );

    setMetaTag(
      'meta[name="twitter:card"]',
      "name",
      "twitter:card",
      "summary_large_image",
    );

    setMetaTag(
      'meta[name="twitter:title"]',
      "name",
      "twitter:title",
      title,
    );

    setMetaTag(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      description,
    );

    setMetaTag(
      'meta[name="twitter:image"]',
      "name",
      "twitter:image",
      socialImage,
    );

    document
      .querySelectorAll(
        'meta[property^="article:"], #blog-article-schema',
      )
      .forEach((element) => element.remove());

    if (article && articleContent) {
      setMetaTag(
        'meta[property="article:published_time"]',
        "property",
        "article:published_time",
        article.publishedAt,
      );

      if (article.updatedAt) {
        setMetaTag(
          'meta[property="article:modified_time"]',
          "property",
          "article:modified_time",
          article.updatedAt,
        );
      }

      setMetaTag(
        'meta[property="article:section"]',
        "property",
        "article:section",
        articleContent.category,
      );

      graph.push({
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,
        headline: articleContent.title,
        description: articleContent.seoDescription,
        image: [socialImage],
        datePublished: article.publishedAt,
        dateModified: article.updatedAt ?? article.publishedAt,
        inLanguage: currentLanguage,
        articleSection: articleContent.category,
        author: {
          "@id": BUSINESS_ID,
        },
        publisher: {
          "@id": BUSINESS_ID,
        },
        mainEntityOfPage: {
          "@id": `${canonical}#webpage`,
        },
      });
    }
    const catalogueReferences: { "@id": string }[] = [];

    if (
      basePath === languageRoutes.home.el ||
      basePath === languageRoutes.services.el
    ) {
      const serviceCatalogue = getServiceCatalogueSchema(
        currentLanguage,
      );

      graph.push(serviceCatalogue);

      catalogueReferences.push({
        "@id": serviceCatalogue["@id"],
      });
    }

    if (
      basePath === languageRoutes.home.el ||
      basePath === languageRoutes.packages.el
    ) {
      const packageCatalogue = getPackageSchema(
        canonical,
        currentLanguage,
      );

      graph.push(packageCatalogue);

      catalogueReferences.push({
        "@id": packageCatalogue["@id"],
      });
    }

    if (catalogueReferences.length) {
      Object.assign(graph[0], {
        hasOfferCatalog: catalogueReferences,
      });
    }

    if (
      matchingRoute &&
      currentPath === normalizePath(canonicalPath) &&
      basePath !== languageRoutes.home.el
    ) {
      const isEnglish = currentLanguage === "en";

      const breadcrumbs: BreadcrumbEntry[] = [
        {
          name: isEnglish ? "Home" : "Αρχική",
          url: `${SITE_URL}${languageRoutes.home[currentLanguage]}`,
        },
      ];

      if (article) {
        breadcrumbs.push({
          name: isEnglish ? "Blog" : "Άρθρα",
          url: `${SITE_URL}${languageRoutes.blog[currentLanguage]}`,
        });
      } else if (service) {
        breadcrumbs.push({
          name: isEnglish ? "Services" : "Υπηρεσίες",
          url: `${SITE_URL}${languageRoutes.services[currentLanguage]}`,
        });
      }

      breadcrumbs.push({
        name: articleContent?.title ?? service?.name ?? title.split("|")[0].trim(),
        url: canonical,
      });

      graph.push(
        getBreadcrumbSchema(canonical, breadcrumbs),
      );

      Object.assign(graph[2], {
        breadcrumb: {
          "@id": `${canonical}#breadcrumb`,
        },
      });
    }

    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    });

    setMetaTag('meta[property="og:site_name"]', "property", "og:site_name", "CYDigital");

    setLinkTag("canonical", { href: canonical });

    document
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((el) => el.remove());

    if (englishPath) {
      setLinkTag("alternate", {
        hreflang: "el",
        href: `${SITE_URL}${greekPath}`,
      });

      setLinkTag("alternate", {
        hreflang: "en",
        href: `${SITE_URL}${englishPath}`,
      });

      setLinkTag("alternate", {
        hreflang: "x-default",
        href: `${SITE_URL}${greekPath}`,
      });
    }

    document.documentElement.lang =
      currentPath === "/en" || currentPath.startsWith("/en/") ? "en" : "el";
  }, [
    location,
    title,
    description,
    path,
    service?.name,
    service?.description,
    faqs,
  ]);
}
