import { CheckCircle, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ContactForm from "./ContactForm";

export function Contact({ showHeading = true }: { showHeading?: boolean }) {
  const { t, language } = useLanguage();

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
            <div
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
            </div>
          </div>
        )}

        <div className="grid items-start gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16 lg:gap-24">
          <div
            className="pt-2"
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
                <div
                  key={i}
                  className="flex items-start gap-4"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3155F5]/10 text-[#3155F5]">
                    <CheckCircle size={15} strokeWidth={2} />
                  </div>
                  <span className="pt-1 text-sm leading-6 text-[#171717]/75">
                    {point}
                  </span>
                </div>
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
          </div>

          <div
            className="relative border border-[#171717]/10 bg-white p-6 shadow-[0_20px_70px_rgba(23,23,23,0.06)] sm:p-9 md:p-10"
          >
            <div className="absolute right-0 top-0 h-1.5 w-24 bg-[#3155F5]" />

            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
