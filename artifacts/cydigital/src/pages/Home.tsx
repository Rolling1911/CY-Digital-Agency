import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { AIServices } from "@/components/AIServices";
import { HowItWorks } from "@/components/HowItWorks";
import { Packages } from "@/components/Packages";
import { ContentCreation } from "@/components/ContentCreation";
import { WhyUs } from "@/components/WhyUs";
import { StrongCta } from "@/components/StrongCta";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSEO } from "@/hooks/useSEO";
import { getLanguageRoute } from "@/lib/languageRoutes";

export default function Home() {
  const { t, language } = useLanguage();

  useEffect(() => {
    const target = sessionStorage.getItem("scrollTo");
    if (!target) return;
    sessionStorage.removeItem("scrollTo");
    const attempt = (tries: number) => {
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else if (tries > 0) {
        setTimeout(() => attempt(tries - 1), 150);
      }
    };
    setTimeout(() => attempt(10), 200);
  }, []);

  useSEO({
    title:
      language === "en"
        ? "Digital Agency Cyprus – Web Design & Marketing | CYDigital"
        : "Digital Agency Κύπρος – Κατασκευή Ιστοσελίδων | CYDigital",
    description:
      language === "en"
        ? "Digital agency in Larnaca, serving Cyprus with professional web design, e-commerce development, SEO, social media management and branding."
        : "Digital agency στη Λάρνακα με υπηρεσίες σε όλη την Κύπρο: κατασκευή ιστοσελίδων, e-shop, SEO, social media και branding.",
    path: "/",
  });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Services />
        <HowItWorks />
        <Packages />
        <ContentCreation />
        <AIServices />
        <WhyUs />
        <section className="border-t border-[#171717]/10 bg-[#F7F5EF] py-12 md:py-16">
          <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
            <div className="mb-5 h-[2px] w-8 bg-[#FF6633]" />
            <h2 className="text-2xl font-extrabold tracking-[-0.05em] md:text-3xl">
              {language === "el"
                ? "Κατασκευή ιστοσελίδων σε όλη την Κύπρο"
                : "Web design for businesses across Cyprus"}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-[1.85] text-[#171717]/70">
              {language === "el"
                ? "Με έδρα τη Λάρνακα, προσφέρουμε εξατομικευμένες ιστοσελίδες, ηλεκτρονικά καταστήματα και λύσεις τοπικού SEO για επιχειρήσεις σε όλη την Κύπρο."
                : "Based in Larnaca, we provide tailored websites, e-commerce development and local SEO solutions for businesses throughout Cyprus."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {([
                {
                  route: "webDesignLarnaca",
                  el: "Υπηρεσίες στη Λάρνακα",
                  en: "Web Design in Larnaca",
                },
                {
                  route: "webDesignNicosia",
                  el: "Υπηρεσίες στη Λευκωσία",
                  en: "Web Design in Nicosia",
                },
              ] as const).map((city) => (
                <a
                  key={city.route}
                  href={getLanguageRoute(city.route, language)}
                  className="inline-flex items-center gap-3 rounded-full bg-[#3155F5] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#2444D8]"
                >
                  {language === "el" ? city.el : city.en}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        {/* Testimonials temporarily hidden pending verified reviews. */}
        <StrongCta />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
