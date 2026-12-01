// Automatically generated from blogArticles.ts.
// Do not edit manually.

export const blogMetadata = [
  {
    "id": "web-design-guide-cyprus",
    "slug": {
      "el": "odigos-kataskevis-istoselidon-kypros",
      "en": "web-design-guide-cyprus"
    },
    "publishedAt": "2026-12-01",
    "updatedAt": null,
    "author": "CY Digital Agency",
    "image": "/images/blog/web-design-guide-cyprus.webp",
    "content": {
      "el": {
        "title": "Ο Πλήρης Οδηγός Κατασκευής Ιστοσελίδων στην Κύπρο",
        "seoTitle": "Οδηγός Κατασκευής Ιστοσελίδων Κύπρος | CY Digital",
        "seoDescription": "Πλήρης οδηγός κατασκευής ιστοσελίδων στην Κύπρο: σχεδιασμός, ανάπτυξη, SEO, ηλεκτρονικά καταστήματα, ασφάλεια και συντήρηση.",
        "category": "Κατασκευή Ιστοσελίδων"
      },
      "en": {
        "title": "The Complete Guide to Web Design in Cyprus",
        "seoTitle": "The Complete Guide to Web Design in Cyprus | CY Digital",
        "seoDescription": "A practical guide to web design in Cyprus covering website planning, development, responsive design, SEO, e-commerce and maintenance.",
        "category": "Web Design"
      }
    }
  },
  {
    "id": "choose-web-design-agency-cyprus",
    "slug": {
      "el": "epilogi-etaireias-kataskevis-istoselidon",
      "en": "choose-web-design-agency-cyprus"
    },
    "publishedAt": "2026-12-01",
    "updatedAt": null,
    "author": "CY Digital Agency",
    "image": "/images/blog/choose-web-design-agency.webp",
    "content": {
      "el": {
        "title": "Πώς να Επιλέξετε Εταιρεία Κατασκευής Ιστοσελίδων στην Κύπρο",
        "seoTitle": "Επιλογή Εταιρείας Κατασκευής Ιστοσελίδων | CY Digital",
        "seoDescription": "Μάθετε πώς να επιλέξετε εταιρεία κατασκευής ιστοσελίδων στην Κύπρο, αξιολογώντας τιμές, ποιότητα, SEO, ιδιοκτησία και υποστήριξη.",
        "category": "Επιχειρηματικοί Οδηγοί"
      },
      "en": {
        "title": "How to Choose a Web Design Agency in Cyprus",
        "seoTitle": "How to Choose a Web Design Agency in Cyprus | CY Digital",
        "seoDescription": "Learn how to choose a web design agency in Cyprus. Compare experience, pricing, website quality, SEO, ownership and ongoing support.",
        "category": "Business Guides"
      }
    }
  },
  {
    "id": "website-cost-cyprus",
    "slug": {
      "el": "kostos-istoselidas-kypros",
      "en": "website-cost-cyprus"
    },
    "publishedAt": "2026-12-01",
    "updatedAt": null,
    "author": "CY Digital Agency",
    "image": "/images/blog/website-cost-cyprus.webp",
    "content": {
      "el": {
        "title": "Πόσο Κοστίζει η Κατασκευή Ιστοσελίδας στην Κύπρο;",
        "seoTitle": "Κόστος Κατασκευής Ιστοσελίδας Κύπρος | CY Digital",
        "seoDescription": "Μάθετε το κόστος κατασκευής ιστοσελίδας στην Κύπρο. Επαγγελματικές ιστοσελίδες από €390, εταιρικές ιστοσελίδες και ηλεκτρονικά καταστήματα.",
        "category": "Κατασκευή Ιστοσελίδων"
      },
      "en": {
        "title": "How Much Does a Website Cost in Cyprus?",
        "seoTitle": "How Much Does a Website Cost in Cyprus? | CY Digital",
        "seoDescription": "Explore website development costs in Cyprus, from €390 starter websites to professional business websites and e-commerce solutions.",
        "category": "Web Design"
      }
    }
  }
];

export function getBlogMetadataByPath(pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, "");

  return blogMetadata.find(
    (article) =>
      "/blog/" + article.slug.el === normalizedPath ||
      "/en/blog/" + article.slug.en === normalizedPath,
  );
}
