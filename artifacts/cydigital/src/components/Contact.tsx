import { m } from "framer-motion";
import { CheckCircle, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { PACKAGE_SELECTION_EVENT } from "@/lib/packageSelection";

const ContactForm = lazy(() => import("./ContactForm"));

export function Contact({ showHeading = true }: { showHeading?: boolean }) {
  const { t, language } = useLanguage();

  const formContainer = useRef<HTMLDivElement>(null);

  const [shouldLoadForm, setShouldLoadForm] = useState(
    () =>
      !showHeading ||
      (typeof window !== "undefined" &&
        (window.location.hash === "#contact" ||
          new URLSearchParams(window.location.search).has("__prerender")))
  );

  useEffect(() => {
    if (shouldLoadForm) return;

    const loadForm = () => setShouldLoadForm(true);

    window.addEventListener(PACKAGE_SELECTION_EVENT, loadForm);

    const handleHashChange = () => {
      if (window.location.hash === "#contact") loadForm();
    };

    window.addEventListener("hashchange", handleHashChange);

    let observer: IntersectionObserver | undefined;

    if ("IntersectionObserver" in window && formContainer.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadForm();
            observer?.disconnect();
          }
        },
        { rootMargin: "600px" }
      );

      observer.observe(formContainer.current);
    } else {
      loadForm();
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener(PACKAGE_SELECTION_EVENT, loadForm);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [shouldLoadForm]);

  const formPlaceholder = (
    <div
      data-contact-loading="true"
      role="status"
      className="flex min-h-[620px] items-center justify-center"
    >
      <div className="flex flex-col items-center gap-4">
        <div
          aria-hidden="true"
          className="h-8 w-8 animate-spin rounded-full border-2 border-[#3155F5]/20 border-t-[#3155F5]"
        />
        <span className="text-sm text-[#171717]/70">
          {language === "en"
            ? "Loading contact form..."
            : "Φόρτωση φόρμας επικοινωνίας..."}
        </span>
      </div>
    </div>
  );


  const trustPoints = [t.contact_trust1, t.contact_trust2, t.contact_trust3];

  return (
    <section id="contact" className="relative overflow-hidden bg-[#F7F5EF] py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#3155F5]/[0.06] blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12 xl:px-16">
        {showHeading && (
          <div className="mb-14 max-w-3xl md:mb-16">
            <m.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#FF6633]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#171717]/70">
                  {t.contact_heading}
                </span>
              </div>

              <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-[#171717] md:text-6xl">
                {t.contact_heading}
                <span className="text-[#3155F5]">.</span>
              </h2>
            </m.div>
          </div>
        )}

        <div className="grid items-start gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16 lg:gap-24">
          <m.div
            className="pt-2"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="mb-6 inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#3155F5]">
              {language === "en" ? "LET'S TALK" : "ΑΣ ΜΙΛΗΣΟΥΜΕ"}
            </span>

            <h3 className="max-w-lg text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-[#171717] md:text-5xl">
              {t.contact_subheading_1}{" "}
              <span className="text-[#3155F5]">
                {t.contact_subheading_2}
              </span>
              <span className="text-[#FF6633]">.</span>
            </h3>

            <div className="mt-7 h-1 w-16 bg-[#FF6633]" />

            <p className="mt-7 max-w-md text-sm leading-7 text-[#171717]/65 md:text-base">
              {t.contact_desc}
            </p>

            <div className="mt-10 space-y-5">
              {trustPoints.map((point, i) => (
                <m.div
                  key={i}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3155F5]/10 text-[#3155F5]">
                    <CheckCircle size={15} strokeWidth={2} />
                  </div>
                  <span className="pt-1 text-sm leading-6 text-[#171717]/75">
                    {point}
                  </span>
                </m.div>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-3 border-t border-[#171717]/10 pt-6">
              <div className="flex h-10 w-10 items-center justify-center bg-[#171717] text-white">
                <ShieldCheck size={19} strokeWidth={1.6} />
              </div>
              <p className="max-w-xs text-xs leading-5 text-[#171717]/70">
                {t.contact_privacy}
              </p>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative border border-[#171717]/10 bg-white p-6 shadow-[0_20px_70px_rgba(23,23,23,0.06)] sm:p-9 md:p-10"
          >
            <div className="absolute right-0 top-0 h-1.5 w-24 bg-[#3155F5]" />

            <div ref={formContainer}>
              {shouldLoadForm ? (
                <Suspense fallback={formPlaceholder}>
                  <ContactForm />
                </Suspense>
              ) : (
                formPlaceholder
              )}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
