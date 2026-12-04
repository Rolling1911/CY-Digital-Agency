import { getWebsitePackages } from "../content/websitePackages";
import { languageRoutes, type SiteLanguage } from "./languageRoutes";

export const SITE_URL = "https://cydigital.agency";

export const BUSINESS_ID = SITE_URL;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function getBusinessSchema(language: SiteLanguage) {
  const isEnglish = language === "en";

  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: "CY Digital Agency",
    alternateName: "CYDigital",
    url: SITE_URL,
    description: isEnglish
      ? "Digital agency based in Larnaca, serving businesses across Cyprus with professional web design, website development, e-commerce, SEO, social media management, branding and content creation."
      : "Ψηφιακή εταιρεία με έδρα τη Λάρνακα, που εξυπηρετεί επιχειρήσεις σε όλη την Κύπρο με κατασκευή ιστοσελίδων, ηλεκτρονικά καταστήματα, SEO, διαχείριση κοινωνικών δικτύων, branding και δημιουργία περιεχομένου.",
    telephone: "+35794344355",
    email: "info@cydigital.agency",
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo-agency-transparent.webp`,
      width: 700,
      height: 234,
    },
    image: `${SITE_URL}/opengraph.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Larnaca",
      addressRegion: "Larnaca",
      addressCountry: "CY",
    },
    areaServed: [
      {
        "@type": "Country",
        name: "Cyprus",
      },
      ...[
        "Larnaca District",
        "Nicosia District",
        "Limassol District",
        "Paphos District",
        "Famagusta District",
      ].map((name) => ({
        "@type": "AdministrativeArea",
        name,
      })),
    ],
    sameAs: [
      "https://www.instagram.com/cy_digital_agency/",
      "https://facebook.com/Cydigitalagaency1",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+35794344355",
      email: "info@cydigital.agency",
      contactType: "customer service",
      availableLanguage: ["Greek", "English"],
    },
  };
}

export function getWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "CY Digital Agency",
    alternateName: "CYDigital",
    inLanguage: ["el", "en"],
    publisher: {
      "@id": BUSINESS_ID,
    },
  };
}

export interface PageSchemaInput {
  canonicalUrl: string;
  title: string;
  description: string;
  language: SiteLanguage;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}

export function getPageSchema(input: PageSchemaInput) {
  return {
    "@type": input.pageType ?? "WebPage",
    "@id": `${input.canonicalUrl}#webpage`,
    url: input.canonicalUrl,
    name: input.title,
    description: input.description,
    inLanguage: input.language,
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    about: {
      "@id": BUSINESS_ID,
    },
    publisher: {
      "@id": BUSINESS_ID,
    },
  };
}

export interface ServiceSchemaInput {
  canonicalUrl: string;
  name: string;
  description: string;
  area?: string;
}

export function getServiceSchema(input: ServiceSchemaInput) {
  return {
    "@type": "Service",
    "@id": `${input.canonicalUrl}#service`,
    url: input.canonicalUrl,
    name: input.name,
    description: input.description,
    serviceType: input.name,
    provider: {
      "@id": BUSINESS_ID,
    },
    areaServed: input.area
      ? {
          "@type": "AdministrativeArea",
          name: input.area,
          containedInPlace: {
            "@type": "Country",
            name: "Cyprus",
          },
        }
      : {
          "@type": "Country",
          name: "Cyprus",
        },
    mainEntityOfPage: {
      "@id": `${input.canonicalUrl}#webpage`,
    },
  };
}

export interface BreadcrumbEntry {
  name: string;
  url: string;
}

export function getBreadcrumbSchema(
  canonicalUrl: string,
  entries: BreadcrumbEntry[],
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.url,
    })),
  };
}

export function getPackageSchema(
  canonicalUrl: string,
  language: SiteLanguage,
) {
  const isEnglish = language === "en";

  return {
    "@type": "OfferCatalog",
    "@id": `${canonicalUrl}#packages`,
    name: isEnglish
      ? "Website Packages & Pricing"
      : "Πακέτα και Τιμές Ιστοσελίδων",
    url: canonicalUrl,
    itemListElement: getWebsitePackages(language).map((pkg) => ({
      "@type": "Offer",
      "@id": `${canonicalUrl}#offer-${pkg.id}`,
      name: pkg.name,
      url: canonicalUrl,
      seller: {
        "@id": BUSINESS_ID,
      },
      description: isEnglish
        ? "Starting price, excluding VAT where applicable. Final pricing depends on project scope."
        : "Ενδεικτική τιμή εκκίνησης, χωρίς ΦΠΑ όπου εφαρμόζεται. Η τελική τιμή εξαρτάται από τις απαιτήσεις του έργου.",
      ...(pkg.price
        ? {
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: Number(pkg.price.replace(/[€,]/g, "")),
              priceCurrency: "EUR",
            },
          }
        : {
            description: isEnglish
              ? "Custom quotation required."
              : "Απαιτείται εξατομικευμένη προσφορά.",
          }),
      itemOffered: {
        "@type": "Service",
        "@id": `${canonicalUrl}#package-${pkg.id}`,
        name: pkg.name,
        description: [pkg.description, ...pkg.features].join(" "),
        provider: {
          "@id": BUSINESS_ID,
        },
        areaServed: {
          "@type": "Country",
          name: "Cyprus",
        },
      },
    })),
  };
}

export interface FAQEntry {
  question: string;
  answer: string;
}

export function getFAQSchema(
  canonicalUrl: string,
  faqs: readonly FAQEntry[],
) {
  return {
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#webpage`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}


export function getServiceCatalogueSchema(language: SiteLanguage) {
  const isEnglish = language === "en";
  const catalogueUrl = `${SITE_URL}${languageRoutes.services[language]}`;

  const services = [
    {
      route: languageRoutes.websiteDevelopment,
      el: "Κατασκευή Ιστοσελίδας",
      en: "Website Design",
    },
    {
      route: languageRoutes.socialMedia,
      el: "Social Media Management",
      en: "Social Media Management",
    },
    {
      route: languageRoutes.graphicDesign,
      el: "Γραφιστικά & Branding",
      en: "Graphic Design & Branding",
    },
    {
      route: languageRoutes.contentCreation,
      el: "Δημιουργία Περιεχομένου",
      en: "Content Creation",
    },
  ];

  return {
    "@type": "OfferCatalog",
    "@id": `${catalogueUrl}#services`,
    name: isEnglish ? "Digital Services" : "Ψηφιακές Υπηρεσίες",
    url: catalogueUrl,
    itemListElement: services.map((service) => {
      const serviceUrl = `${SITE_URL}${service.route[language]}`;

      return {
        "@type": "Offer",
        name: service[language],
        url: serviceUrl,
        seller: {
          "@id": BUSINESS_ID,
        },
        itemOffered: {
          "@id": `${serviceUrl}#service`,
        },
      };
    }),
  };
}
