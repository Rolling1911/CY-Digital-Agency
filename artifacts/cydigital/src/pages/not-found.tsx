import { useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  const [location] = useLocation();

  useEffect(() => {
    const isEnglish =
      location === "/en" || location.startsWith("/en/");

    document.title = isEnglish
      ? "404 - Page Not Found | CY Digital Agency"
      : "404 - Η σελίδα δεν βρέθηκε | CY Digital Agency";

    document.documentElement.lang = isEnglish ? "en" : "el";

    document.head
      .querySelectorAll(
        'link[rel="canonical"], ' +
        'link[rel="alternate"][hreflang], ' +
        'script[type="application/ld+json"], ' +
        'meta[property^="og:"], ' +
        'meta[property^="article:"], ' +
        'meta[name^="twitter:"], ' +
        'meta[name="description"], ' +
        'meta[name="robots"]'
      )
      .forEach((element) => element.remove());

    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, follow";
    document.head.appendChild(robots);

    const description = document.createElement("meta");
    description.name = "description";
    description.content = isEnglish
      ? "The requested page could not be found."
      : "Η σελίδα που ζητήσατε δεν βρέθηκε.";
    document.head.appendChild(description);
  }, [location]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">404 Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Did you forget to add the page to the router?
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
