import { getWebsitePackages } from "@/content/websitePackages";
import { publishPackageSelection } from "@/lib/packageSelection";
import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Packages() {
  const { language } = useLanguage();
  const isGreek = language === "el";

  const packages = getWebsitePackages(language);

  const [selectedId, setSelectedId] = useState("starter");
  const selectedPackage =
    packages.find((pkg) => pkg.id === selectedId) ?? packages[0];

  const selectPackageAndContact = () => {
    publishPackageSelection({
      name: selectedPackage.name,
      price: selectedPackage.price
        ? `${isGreek ? "Από" : "From"} ${selectedPackage.price}`
        : isGreek
          ? "Κατόπιν επικοινωνίας"
          : "Contact us",
    });

    document.querySelector("#contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section id="packages" className="bg-[#F7F5EF] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12 xl:px-16">
        <div className="mb-12 text-center md:mb-14">
          <m.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-7 bg-[#FF6633]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3155F5]">
              {isGreek ? "ΣΥΝΕΡΓΑΣΙΑ" : "WORK WITH US"}
            </span>
            <span className="h-[2px] w-7 bg-[#FF6633]" />
          </m.div>

          <m.h2
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-[clamp(2.4rem,5vw,4.7rem)] font-extrabold leading-[1.04] tracking-[-0.07em] text-[#171717]"
          >
            {isGreek ? "Πακέτα Ιστοσελίδων" : "Website Packages"}
            <span className="text-[#3155F5]">.</span>
          </m.h2>

          <m.p
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mx-auto mt-5 max-w-[560px] text-[14px] leading-[1.9] text-[#171717]/70"
          >
            {isGreek
              ? "Επιλέξτε το πακέτο που ανταποκρίνεται στις ανάγκες της επιχείρησής σας."
              : "Choose the website package that matches your business needs."}
          </m.p>
        </div>

        <div className="mb-7 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:hidden">
          {packages.map((pkg, index) => {
            const isSelected = selectedId === pkg.id;

            return (
              <div key={pkg.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => setSelectedId(isSelected ? "" : pkg.id)}
                  aria-expanded={isSelected}
                  className={`flex min-h-[104px] w-full flex-col justify-between border p-4 text-left transition-all duration-300 md:p-5 ${
                    isSelected
                      ? "border-[#3155F5] bg-[#171717] text-white shadow-[0_12px_30px_rgba(49,85,245,0.12)]"
                      : "border-[#171717]/10 bg-white text-[#171717] hover:border-[#3155F5]"
                  }`}
                >
                  <span className={`text-[9px] font-bold uppercase tracking-[0.16em] ${
                    isSelected ? "text-[#8FA2FF]" : "text-[#3155F5]"
                  }`}>
                    {isGreek ? "ΠΑΚΕΤΟ" : "PACKAGE"} 0{index + 1}
                  </span>

                  <span className="mt-4 text-[14px] font-bold leading-snug tracking-[-0.02em] md:text-[15px]">
                    {pkg.name}
                  </span>

                  <span className={`mt-2 h-[2px] w-8 ${
                    isSelected ? "bg-[#FF6633]" : "bg-[#3155F5]"
                  }`} />
                </button>

                <AnimatePresence initial={false}>
                  {isSelected && (
                    <m.article
                      key={pkg.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 border border-[#171717]/10 bg-white p-[18px] sm:p-5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#3155F5]">
                          {isGreek ? "Η ΕΠΙΛΟΓΗ ΣΑΣ" : "YOUR SELECTED PACKAGE"}
                        </span>

                        <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.05em] text-[#171717]">
                          {selectedPackage.name}
                        </h3>

                        <p className="mt-4 text-[13px] leading-[1.8] text-[#171717]/70">
                          {selectedPackage.description}
                        </p>

                        <div className="mt-6 border-t border-[#171717]/10 pt-5">
                          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#3155F5]">
                            {isGreek ? "ΕΝΔΕΙΚΤΙΚΗ ΤΙΜΗ" : "STARTING PRICE"}
                          </span>

                          <div className="mt-2 text-3xl font-extrabold tracking-[-0.06em] text-[#171717]">
                            {selectedPackage.price
                              ? `${isGreek ? "Από " : "From "}${selectedPackage.price}`
                              : isGreek ? "Κατόπιν επικοινωνίας" : "Contact us"}
                          </div>

                          {selectedPackage.price && (
                            <p className="mt-2 text-[11px] text-[#171717]/70">
                              {isGreek ? "+ ΦΠΑ, όπου εφαρμόζεται" : "+ VAT, where applicable"}
                            </p>
                          )}
                        </div>

                        <div className="mt-6 border-t border-[#171717]/10 pt-5">
                          <h4 className="mb-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3155F5]">
                            {isGreek ? "ΤΙ ΠΕΡΙΛΑΜΒΑΝΕΤΑΙ" : "WHAT'S INCLUDED"}
                          </h4>

                          <ul className="flex flex-col gap-4">
                            {selectedPackage.features.map((feature) => (
                              <li key={feature} className="flex items-start gap-3">
                                <Check
                                  size={17}
                                  strokeWidth={2}
                                  className="mt-[2px] shrink-0 text-[#FF6633]"
                                />
                                <span className="text-[13px] leading-[1.7] text-[#171717]/75">
                                  {feature}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={selectPackageAndContact}
                          className="group mt-7 flex w-full items-center justify-between gap-3 bg-[#3155F5] px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#2445DC]"
                        >
                          <span>
                            {isGreek ? "ΕΠΙΚΟΙΝΩΝΗΣΤΕ ΜΑΖΙ ΜΑΣ" : "GET STARTED"}
                          </span>
                          <ArrowUpRight size={18} className="shrink-0" />
                        </button>
                      </div>
                    </m.article>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <div className="mb-7 hidden lg:block">
          <div className="grid grid-cols-3 items-stretch gap-4 xl:grid-cols-5">
            {packages.map((pkg, index) => {
              const isSelected = selectedId === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedId(isSelected ? "" : pkg.id)}
                  aria-expanded={isSelected}
                  className={`flex min-h-[156px] w-full flex-col items-start justify-between border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#3155F5] bg-[#171717] text-white shadow-[0_12px_30px_rgba(49,85,245,0.12)]"
                      : "border-[#171717]/10 bg-white text-[#171717] hover:border-[#3155F5]"
                  }`}
                >
                  <span className={`text-[9px] font-bold uppercase tracking-[0.16em] ${
                    isSelected ? "text-[#8FA2FF]" : "text-[#3155F5]"
                  }`}>
                    {isGreek ? "ΠΑΚΕΤΟ" : "PACKAGE"} 0{index + 1}
                  </span>
                  <span className="mt-5 text-[15px] font-bold leading-snug tracking-[-0.02em]">
                    {pkg.name}
                  </span>
                  <span className="mt-4 text-[13px] font-semibold">
                    {pkg.price ?? (isGreek ? "Κατόπιν επικοινωνίας" : "Contact us")}
                  </span>
                  <span className={`mt-3 h-[2px] w-8 ${
                    isSelected ? "bg-[#FF6633]" : "bg-[#3155F5]"
                  }`} />
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {selectedId && (
              <m.article
                key={selectedPackage.id}
                initial={{ opacity: 0, height: 0, y: 8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: 8 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-4 border border-[#171717]/10 bg-white p-7 xl:p-9">
                  <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.1fr_0.9fr] xl:gap-12">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#3155F5]">
                        {isGreek ? "Η ΕΠΙΛΟΓΗ ΣΑΣ" : "YOUR SELECTED PACKAGE"}
                      </span>
                      <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-[#171717]">
                        {selectedPackage.name}
                      </h3>
                      <p className="mt-4 max-w-3xl text-[14px] leading-[1.9] text-[#171717]/70">
                        {selectedPackage.description}
                      </p>
                      <div className="mt-7 border-t border-[#171717]/10 pt-5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#3155F5]">
                          {isGreek ? "ΕΝΔΕΙΚΤΙΚΗ ΤΙΜΗ" : "STARTING PRICE"}
                        </span>
                        <div className="mt-2 text-3xl font-extrabold tracking-[-0.06em] text-[#171717]">
                          {selectedPackage.price
                            ? `${isGreek ? "Από " : "From "}${selectedPackage.price}`
                            : isGreek ? "Κατόπιν επικοινωνίας" : "Contact us"}
                        </div>
                        {selectedPackage.price && (
                          <p className="mt-2 text-[11px] text-[#171717]/70">
                            {isGreek ? "+ ΦΠΑ, όπου εφαρμόζεται" : "+ VAT, where applicable"}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-[#171717]/10 pt-5 xl:border-l xl:border-t-0 xl:pl-9 xl:pt-0">
                      <h4 className="mb-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3155F5]">
                        {isGreek ? "ΤΙ ΠΕΡΙΛΑΜΒΑΝΕΤΑΙ" : "WHAT'S INCLUDED"}
                      </h4>
                      <ul className="flex flex-col gap-4">
                        {selectedPackage.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <Check
                              size={17}
                              strokeWidth={2}
                              className="mt-[2px] shrink-0 text-[#FF6633]"
                            />
                            <span className="text-[13px] leading-[1.7] text-[#171717]/75">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={selectPackageAndContact}
                        className="group mt-7 flex w-full items-center justify-between gap-3 bg-[#3155F5] px-5 py-4 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#2445DC]"
                      >
                        <span>
                          {isGreek ? "ΕΠΙΚΟΙΝΩΝΗΣΤΕ ΜΑΖΙ ΜΑΣ" : "GET STARTED"}
                        </span>
                        <ArrowUpRight size={18} className="shrink-0" />
                      </button>
                    </div>
                  </div>
                </div>
              </m.article>
            )}
          </AnimatePresence>
        </div>

        <m.p
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-9 text-center text-[11px] leading-[1.8] text-[#171717]/70"
        >
          {isGreek
            ? "Οι τιμές είναι ενδεικτικές τιμές εκκίνησης και δεν περιλαμβάνουν ΦΠΑ, όπου εφαρμόζεται. Η τελική τιμή εξαρτάται από τις απαιτήσεις και το συμφωνημένο εύρος του έργου."
            : "All prices are starting prices and exclude VAT, where applicable. Final pricing depends on project requirements and agreed scope."}
        </m.p>
      </div>
    </section>
  );
}
