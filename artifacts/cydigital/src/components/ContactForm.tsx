import { consumePackageSelections, PACKAGE_SELECTION_EVENT, type PackageSelection } from "@/lib/packageSelection";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, CheckCircle, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const inputClass =
  "w-full rounded-sm border border-[#171717]/15 bg-[#F7F5EF] px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#171717]/35 outline-none transition-all duration-200 hover:border-[#171717]/30 focus:border-[#3155F5] focus:ring-2 focus:ring-[#3155F5]/10";

export default function ContactForm() {
  const { t, language } = useLanguage();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const formSchema = z.object({
    name: z.string().min(2, { message: t.val_name }),
    company: z.string().min(2, { message: t.val_company }),
    phone: z.string().min(8, { message: t.val_phone }),
    email: z.string().email({ message: t.val_email }),
    city: z.string().min(2, { message: t.val_city }),
    service: z.string().min(1, { message: t.val_service }),
    message: z.string().optional(),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      city: "",
      service: "",
      message: "",
    },
  });

  useEffect(() => {
    const applyPackageSelection = (selected: PackageSelection) => {
      if (!selected?.name || !selected?.price) return;

      form.setValue("service", "web", { shouldValidate: true });

      const existingMessage = form.getValues("message")?.trim();
      const packageMessage =
        language === "el"
          ? `Ενδιαφέρομαι για το πακέτο: ${selected.name} (${selected.price}).`
          : `I'm interested in the ${selected.name} package (${selected.price}).`;

      form.setValue(
        "message",
        existingMessage
          ? `${existingMessage}\n\n${packageMessage}`
          : packageMessage,
        { shouldDirty: true }
      );
    };

    const handlePackageSelected = () => {
      consumePackageSelections().forEach(applyPackageSelection);
    };

    handlePackageSelected();

    window.addEventListener(
      PACKAGE_SELECTION_EVENT,
      handlePackageSelected
    );

    return () => {
      window.removeEventListener(
        PACKAGE_SELECTION_EVENT,
        handlePackageSelected
      );
    };
  }, [form, language]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Server error");

      setIsSubmitted(true);
    } catch {
      setSubmitError(t.contact_error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
            {isSubmitted ? (
              <div className="flex min-h-[480px] flex-col items-center justify-center px-3 py-12 text-center">
                <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-[#3155F5]/10 text-[#3155F5]">
                  <CheckCircle size={40} strokeWidth={1.5} />
                </div>

                <h3 className="mb-4 text-2xl font-semibold tracking-tight text-[#171717]">
                  {t.contact_success_title}
                </h3>

                <p className="mb-8 max-w-sm text-sm leading-7 text-[#171717]/70">
                  {t.contact_success_desc}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    form.reset();
                  }}
                  className="inline-flex items-center gap-3 bg-[#3155F5] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#2445DC]"
                >
                  {t.contact_send_new}
                  <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h3 className="text-xl font-semibold tracking-tight text-[#171717]">
                    {language === "en" ? "Tell us about your project" : "Πείτε μας για το project σας"}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-[#171717]/70">
                    {language === "en"
                      ? "Fill in the details below and we'll get back to you."
                      : "Συμπληρώστε τα στοιχεία σας και θα επικοινωνήσουμε μαζί σας."}
                  </p>
                </div>

                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex flex-col gap-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#171717]/65">
                              {t.contact_label_name}
                            </FormLabel>
                            <FormControl>
                              <input
                                className={inputClass}
                                placeholder={t.contact_placeholder_name}
                                {...field}
                                data-testid="input-name"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#171717]/65">
                              {t.contact_label_company}
                            </FormLabel>
                            <FormControl>
                              <input
                                className={inputClass}
                                placeholder={t.contact_placeholder_company}
                                {...field}
                                data-testid="input-company"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#171717]/65">
                              {t.contact_label_phone}
                            </FormLabel>
                            <FormControl>
                              <input
                                type="tel"
                                className={inputClass}
                                placeholder={t.contact_placeholder_phone}
                                {...field}
                                data-testid="input-phone"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#171717]/65">
                              {t.contact_label_email}
                            </FormLabel>
                            <FormControl>
                              <input
                                type="email"
                                className={inputClass}
                                placeholder="email@example.com"
                                {...field}
                                data-testid="input-email"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#171717]/65">
                              {t.contact_label_city}
                            </FormLabel>
                            <FormControl>
                              <input
                                className={inputClass}
                                placeholder={t.contact_placeholder_city}
                                {...field}
                                data-testid="input-city"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="service"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#171717]/65">
                              {t.contact_label_service}
                            </FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                            >
                              <FormControl>
                                <SelectTrigger
                                  className="h-[50px] rounded-sm border-[#171717]/15 bg-[#F7F5EF] text-sm text-[#171717] focus:ring-[#3155F5]"
                                  data-testid="select-service"
                                >
                                  <SelectValue placeholder={t.contact_select_placeholder} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="border-[#171717]/15 bg-white text-[#171717]">
                                <SelectItem value="web">{t.contact_service_web}</SelectItem>
                                <SelectItem value="social">{t.contact_service_social}</SelectItem>
                                <SelectItem value="graphics">{t.contact_service_graphics}</SelectItem>
                                <SelectItem value="branding">{t.contact_service_branding}</SelectItem>
                                <SelectItem value="google">{t.contact_service_google}</SelectItem>
                                <SelectItem value="ads">{t.contact_service_ads}</SelectItem>
                                <SelectItem value="content">{t.contact_service_content}</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#171717]/65">
                            {t.contact_label_message}
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder={t.contact_message_placeholder}
                              className="min-h-[120px] resize-y rounded-sm border-[#171717]/15 bg-[#F7F5EF] text-sm text-[#171717] placeholder:text-[#171717]/35 focus-visible:ring-[#3155F5]"
                              {...field}
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <button
                      type="submit"
                      disabled={isLoading}
                      data-testid="button-submit-contact"
                      className="group mt-2 flex min-h-14 w-full items-center justify-center gap-4 bg-[#3155F5] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-[#2445DC] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isLoading ? t.contact_submit_loading : t.contact_submit}
                      {!isLoading && (
                        <ArrowRight
                          size={17}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      )}
                    </button>

                    {submitError && (
                      <p
                        role="alert"
                        className="text-center text-xs leading-5 text-red-600"
                      >
                        {submitError}
                      </p>
                    )}

                    <div className="flex items-center justify-center gap-2 text-[#171717]/70">
                      <ShieldCheck size={13} />
                      <p className="text-[10px] leading-5">
                        {t.contact_privacy}
                      </p>
                    </div>
                  </form>
                </Form>
              </>
            )}
    </>
  );
}
