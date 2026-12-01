import { Header } from "@/components/Header";
import { Packages } from "@/components/Packages";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { InternalPageHero } from "@/components/InternalPageHero";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSEO } from "@/hooks/useSEO";

export default function PackagesPage() {
  const { language } = useLanguage();
  const isEnglish = language === "en";

  useSEO({
    title: isEnglish
      ? "Website Packages & Pricing Cyprus | CYDigital"
      : "Πακέτα & Τιμές Ιστοσελίδων Κύπρος | CYDigital",
    description: isEnglish
      ? "Compare professional website packages in Cyprus from €390. Explore business websites, e-commerce and custom web development solutions by CYDigital."
      : "Δείτε πακέτα κατασκευής ιστοσελίδων στην Κύπρο από €390. Επαγγελματικές ιστοσελίδες, e-shop και εξατομικευμένες λύσεις από τη CYDigital.",
    path: "/paketa",
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5EF] text-[#171717]">
      <Header />
      <main className="flex-1">
        <InternalPageHero
          eyebrow={isEnglish ? "CLEAR OPTIONS. SMARTER GROWTH." : "ΞΕΚΑΘΑΡΕΣ ΕΠΙΛΟΓΕΣ. ΕΞΥΠΝΗ ΑΝΑΠΤΥΞΗ."}
          title={isEnglish ? "Packages & Pricing" : "Πακέτα & Τιμές"}
          subtitle={
            isEnglish
              ? "Strategic digital solutions shaped around your business needs and ambitions."
              : "Στρατηγικές ψηφιακές λύσεις προσαρμοσμένες στις ανάγκες και τους στόχους της επιχείρησής σας."
          }
        />
        <Packages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
