import { m } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSEO } from "@/hooks/useSEO";
import { getLanguageRoute, languageRoutes } from "@/lib/languageRoutes";

interface ServiceCopy {
  title: string;
  subtitle: string;
  heading: string;
  paragraphs: string[];
  sections?: {
    heading: string;
    paragraphs?: string[];
    items?: { title: string; description: string }[];
  }[];
  faqs?: { question: string; answer: string }[];
  showPackagesLink?: boolean;
  featuresHeading: string;
  features: string[];
  seoTitle: string;
  seoDescription: string;
}

interface RelatedService {
  href: string;
  el: string;
  en: string;
}

interface ServiceDetailPageProps {
  icon: LucideIcon;
  path: string;
  greek: ServiceCopy;
  english: ServiceCopy;
  relatedServices: RelatedService[];
}

export function ServiceDetailPage({
  icon: Icon,
  path,
  greek,
  english,
  relatedServices,
}: ServiceDetailPageProps) {
  const { language } = useLanguage();
  const copy = language === "en" ? english : greek;

  useSEO({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path,
    service: {
      name: copy.title,
      description: copy.seoDescription,
    },
    faqs: copy.faqs,
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5EF] text-[#171717]">
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-[#171717]/10 bg-[#F7F5EF]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(23,23,23,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(23,23,23,0.045) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage: "linear-gradient(to bottom, black, transparent 90%)",
            }}
          />

          <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 md:px-8 md:pb-20 lg:px-12 xl:px-16">
            <m.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl"
            >
              <div className="mb-7 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FF6633]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#3155F5]">
                  {language === "el"
                    ? "ΨΗΦΙΑΚΕΣ ΥΠΗΡΕΣΙΕΣ · ΚΥΠΡΟΣ"
                    : "DIGITAL SERVICES · CYPRUS"}
                </span>
              </div>

              <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#3155F5] text-white">
                <Icon size={27} strokeWidth={1.6} />
              </div>

              <h1 className="max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-[1.02] tracking-[-0.075em]">
                {copy.title}
                <span className="text-[#3155F5]">.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-[1.85] text-[#171717]/65 md:text-lg">
                {copy.subtitle}
              </p>

              <a
                href={getLanguageRoute("contact", language)}
                className="mt-9 inline-flex min-h-[54px] items-center gap-5 rounded-full bg-[#3155F5] px-7 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2444D8] hover:shadow-[0_12px_30px_rgba(49,85,245,0.2)]"
              >
                {language === "el" ? "Ζητήστε Προσφορά" : "Request a Quote"}
                <span aria-hidden="true">↗</span>
              </a>
            </m.div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-5 md:px-8 lg:grid-cols-[1fr_0.85fr] lg:gap-20 lg:px-12">
            <m.div
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#FF6633]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3155F5]">
                  {language === "el" ? "Η ΠΡΟΣΕΓΓΙΣΗ ΜΑΣ" : "OUR APPROACH"}
                </span>
              </div>

              <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-[-0.055em] md:text-4xl">
                {copy.heading}
              </h2>

              {copy.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-6 max-w-2xl text-[15px] leading-[1.9] text-[#171717]/65"
                >
                  {paragraph}
                </p>
              ))}
            </m.div>

            <m.div
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="border border-[#171717]/10 bg-[#F7F5EF] p-7 md:p-9"
            >
              <h3 className="mb-7 text-xl font-extrabold tracking-[-0.04em]">
                {copy.featuresHeading}
              </h3>

              <div className="flex flex-col gap-5">
                {copy.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3155F5] text-xs font-bold text-white">
                      ✓
                    </span>
                    <span className="text-sm leading-relaxed text-[#171717]/75">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </m.div>
          </div>
        </section>


        {copy.sections?.map((section, index) => (
          <section
            key={section.heading}
            className={`border-t border-[#171717]/10 py-16 md:py-24 ${
              index % 2 === 0 ? "bg-[#F7F5EF]" : "bg-white"
            }`}
          >
            <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
              <h2 className="max-w-3xl text-3xl font-extrabold tracking-[-0.055em] md:text-4xl">
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-6 max-w-3xl text-[15px] leading-[1.9] text-[#171717]/70">
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item) => (
                    <article key={item.title} className="border border-[#171717]/10 bg-white p-7">
                      <div className="mb-5 h-[2px] w-8 bg-[#FF6633]" />
                      <h3 className="text-xl font-extrabold tracking-[-0.04em]">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-[1.85] text-[#171717]/70">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}

        {copy.showPackagesLink && (
          <section className="border-t border-[#171717]/10 bg-white py-16 md:py-24">
            <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
              <h2 className="text-3xl font-extrabold tracking-[-0.055em] md:text-4xl">
                {language === "el"
                  ? "Πόσο κοστίζει μια ιστοσελίδα στην Κύπρο;"
                  : "How much does a website cost in Cyprus?"}
              </h2>
              <p className="mt-6 max-w-3xl text-[15px] leading-[1.9] text-[#171717]/70">
                {language === "el"
                  ? "Το κόστος εξαρτάται από τον αριθμό σελίδων, τον σχεδιασμό, τις λειτουργίες και τις ανάγκες της επιχείρησής σας. Δείτε τα διαθέσιμα πακέτα μας και ζητήστε εξατομικευμένη προσφορά."
                  : "Website pricing depends on the number of pages, design, functionality and your business requirements. Explore our website packages and request a tailored quotation."}
              </p>
              <a
                href={getLanguageRoute("packages", language)}
                className="mt-8 inline-flex rounded-full bg-[#3155F5] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white"
              >
                {language === "el" ? "Δείτε τα πακέτα μας" : "View Website Packages"}
              </a>
            </div>
          </section>
        )}

        {copy.faqs && copy.faqs.length > 0 && (
          <section className="border-t border-[#171717]/10 bg-[#F7F5EF] py-16 md:py-24">
            <div className="mx-auto max-w-[960px] px-5 md:px-8">
              <h2 className="mb-10 text-3xl font-extrabold tracking-[-0.055em] md:text-4xl">
                {language === "el" ? "Συχνές Ερωτήσεις" : "Frequently Asked Questions"}
              </h2>
              <div className="flex flex-col gap-3">
                {copy.faqs.map((faq) => (
                  <details key={faq.question} className="border border-[#171717]/10 bg-white p-6">
                    <summary className="cursor-pointer font-bold">
                      {faq.question}
                    </summary>
                    <p className="mt-4 text-sm leading-[1.85] text-[#171717]/70">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {copy.sections && (
          <section className="bg-[#171717] py-16 text-white md:py-24">
            <div className="mx-auto max-w-[960px] px-5 text-center md:px-8">
              <h2 className="text-3xl font-extrabold tracking-[-0.055em] md:text-5xl">
                {language === "el"
                  ? "Ας δημιουργήσουμε την επόμενη ιστοσελίδα σας."
                  : "Let's build your next website."}
              </h2>
              <a
                href={getLanguageRoute("contact", language)}
                className="mt-8 inline-flex rounded-full bg-[#3155F5] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white"
              >
                {language === "el" ? "Ζητήστε Προσφορά" : "Request a Quote"}
              </a>
            </div>
          </section>
        )}

        <section className="border-t border-[#171717]/10 bg-[#F7F5EF] py-14">
          <div className="mx-auto max-w-[1280px] px-5 text-center md:px-8 lg:px-12">
            <div className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#3155F5]">
              {language === "el" ? "ΑΝΑΚΑΛΥΨΤΕ ΠΕΡΙΣΣΟΤΕΡΑ" : "EXPLORE MORE"}
            </div>

            <h2 className="mb-8 text-2xl font-extrabold tracking-[-0.05em] md:text-3xl">
              {language === "el" ? "Οι υπηρεσίες μας" : "Our Services"}
            </h2>

            <div className="flex flex-wrap justify-center gap-3">
              {relatedServices.map((service) => (
                <a
                  key={service.href}
                  href={
                    language === "en"
                      ? Object.values(languageRoutes).find(
                          (routes) => routes.el === service.href,
                        )?.en ?? service.href
                      : service.href
                  }
                  className="border border-[#171717]/15 bg-white px-5 py-3 text-xs font-bold text-[#171717]/75 transition-all hover:border-[#3155F5] hover:text-[#3155F5]"
                >
                  {language === "el" ? service.el : service.en}
                  <span className="ml-2 text-[#FF6633]">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
