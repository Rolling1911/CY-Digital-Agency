import { useLocation } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock3,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useSEO } from "@/hooks/useSEO";
import { getLanguageRoute, getPathLanguage } from "@/lib/languageRoutes";
import {
  blogArticles,
  getBlogArticleByPath,
  getBlogArticlePath,
  type BlogArticle,
} from "@/content/blogArticles";
import NotFound from "@/pages/not-found";

function ArticleContent({
  article,
  language,
}: {
  article: BlogArticle;
  language: "el" | "en";
}) {
  const isGreek = language === "el";
  const content = article.content[language];

  useSEO({
    title: content.seoTitle,
    description: content.seoDescription,
    path: getBlogArticlePath(article, "el"),
  });

  const related = blogArticles
    .filter((item) => item.id !== article.id)
    .slice(0, 3);

  const words = [
    ...content.introduction,
    ...content.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
    ...content.conclusion,
  ].join(" ").trim().split(/\s+/).length;

  const readingTime = Math.max(1, Math.ceil(words / 200));

  const blogPath = isGreek ? "/blog" : "/en/blog";

  const formattedDate = new Date(
    article.publishedAt,
  ).toLocaleDateString(isGreek ? "el-CY" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F7F5EF] text-[#171717]">
        <article>
          <header className="mx-auto max-w-[1440px] px-5 pb-12 pt-32 md:px-10 md:pt-40 lg:px-16">
            <a
              href={blogPath}
              className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#3155F5] hover:underline"
            >
              <ArrowLeft size={17} />
              {isGreek ? "Όλα τα άρθρα" : "Back to insights"}
            </a>

            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FF6633]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#3155F5]">
                {content.category}
              </span>
            </div>

            <h1 className="max-w-6xl text-[clamp(2.6rem,5.5vw,5.8rem)] font-extrabold leading-[1.06] tracking-[-0.06em]">
              {content.title}
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[#171717]/65 md:text-xl">
              {content.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#171717]/10 pt-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3155F5] text-sm font-extrabold text-white">
                CY
              </span>

              <div>
                <p className="text-sm font-bold">{article.author}</p>
                <time
                  dateTime={article.publishedAt}
                  className="text-xs text-[#171717]/60"
                >
                  {formattedDate}
                </time>
              </div>

              <span className="ml-auto inline-flex items-center gap-2 text-xs font-medium text-[#171717]/60">
                <Clock3 size={15} />
                {readingTime} {isGreek ? "λεπτά ανάγνωσης" : "min read"}
              </span>
            </div>
          </header>

          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
            <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#171717] to-[#3155F5] md:aspect-[21/9]">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl font-extrabold tracking-tighter text-white/15">
                  CY.
                </span>
              </div>

              <img
                src={article.image}
                alt={content.imageAlt}
                loading="eager"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
                className="relative h-full w-full object-cover"
              />
            </div>
          </div>

          <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 lg:px-16">
            <aside className="min-w-0">
              <div className="border border-[#171717]/10 bg-white p-6 lg:sticky lg:top-28 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto">
                <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#3155F5]">
                  {isGreek ? "Περιεχόμενα" : "Table of contents"}
                </p>

                <nav aria-label={isGreek ? "Περιεχόμενα άρθρου" : "Article contents"}>
                  <ol className="space-y-4">
                    {content.sections.map((section, index) => (
                      <li key={index}>
                        <a
                          href={`#section-${index + 1}`}
                          className="block text-sm leading-6 text-[#171717]/65 transition-colors hover:text-[#3155F5]"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            <div className="min-w-0 max-w-[850px]">
              <div className="space-y-5 text-[17px] leading-[1.9] text-[#171717]/75 md:text-lg">
                {content.introduction.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {content.sections.map((section, index) => (
                <section
                  key={index}
                  id={`section-${index + 1}`}
                  className="mt-12 scroll-mt-28 border-t border-[#171717]/10 pt-10"
                >
                  <span className="mb-4 block h-[3px] w-9 bg-[#FF6633]" />

                  <h2 className="mb-6 text-2xl font-extrabold leading-tight tracking-[-0.035em] md:text-3xl">
                    {section.heading}
                  </h2>

                  <div className="space-y-5 text-[16px] leading-[1.9] text-[#171717]/75 md:text-[17px]">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && (
                    <ul className="mt-6 space-y-3 border border-[#171717]/10 bg-white p-5 md:p-7">
                      {section.bullets.map((bullet, bulletIndex) => (
                        <li
                          key={bulletIndex}
                          className="flex items-start gap-3 text-[15px] leading-7 text-[#171717]/75"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3155F5]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <section className="mt-12 border-t border-[#171717]/10 pt-10">
                <h2 className="mb-6 text-3xl font-extrabold tracking-[-0.04em]">
                  {isGreek ? "Συμπέρασμα" : "Final thoughts"}
                </h2>

                <div className="space-y-5 text-[17px] leading-[1.9] text-[#171717]/75">
                  {content.conclusion.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section className="mt-12 border-l-4 border-[#3155F5] bg-white p-6 md:p-9">
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#3155F5]">
                  {isGreek ? "Χρήσιμοι σύνδεσμοι" : "Explore our services"}
                </p>

                <div className="space-y-4">
                  {[
                    {
                      page: "websiteDevelopment",
                      label: isGreek
                        ? "Κατασκευή Ιστοσελίδων στην Κύπρο"
                        : "Website Design & Development in Cyprus",
                    },
                    {
                      page: "webDesignLarnaca",
                      label: isGreek
                        ? "Κατασκευή Ιστοσελίδων στη Λάρνακα"
                        : "Web Design in Larnaca",
                    },
                    {
                      page: "packages",
                      label: isGreek
                        ? "Πακέτα και Τιμές Ιστοσελίδων"
                        : "Website Packages & Pricing",
                    },
                  ].map(({ page, label }) => (
                    <a
                      key={page}
                      href={getLanguageRoute(
                        page as "websiteDevelopment" | "webDesignLarnaca" | "packages",
                        language,
                      )}
                      className="flex items-center justify-between gap-4 border-b border-[#171717]/10 pb-4 text-sm font-semibold hover:text-[#3155F5]"
                    >
                      {label}
                      <ArrowUpRight size={17} className="shrink-0 text-[#3155F5]" />
                    </a>
                  ))}
                </div>
              </section>

              <section className="mt-12 bg-[#171717] p-7 text-white md:p-12">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#8FA2FF]">
                  CY DIGITAL AGENCY
                </p>

                <h2 className="text-3xl font-extrabold tracking-[-0.04em] md:text-4xl">
                  {isGreek
                    ? "Ας δημιουργήσουμε την επόμενη ιστοσελίδα σας."
                    : "Let's build your next website."}
                </h2>

                <p className="mt-5 text-sm leading-7 text-white/65 md:text-base">
                  {isGreek
                    ? "Συζητήστε μαζί μας τις ανάγκες της επιχείρησής σας και λάβετε μια εξατομικευμένη προσφορά."
                    : "Tell us about your business and receive a personalised quotation for your next digital project."}
                </p>

                <a
                  href={getLanguageRoute("contact", language)}
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#3155F5] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#2444D8]"
                >
                  {isGreek ? "Ζητήστε προσφορά" : "Request a quotation"}
                  <ArrowRight size={17} />
                </a>
              </section>
            </div>
          </section>
        </article>

        {related.length > 0 && (
          <section className="border-t border-[#171717]/10 bg-white py-16 md:py-24">
            <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
              <h2 className="mb-10 text-4xl font-extrabold tracking-[-0.05em] md:text-5xl">
                {isGreek ? "Σχετικά άρθρα" : "Related insights"}
                <span className="text-[#3155F5]">.</span>
              </h2>

              <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                {related.map((item) => (
                  <a
                    key={item.id}
                    href={getBlogArticlePath(item, language)}
                    className="group overflow-hidden border border-[#171717]/10 bg-[#F7F5EF] transition-shadow hover:shadow-lg"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#171717] to-[#3155F5]">
                      <img
                        src={item.image}
                        alt={item.content[language].imageAlt}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-6 md:p-8">
                      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#3155F5]">
                        {item.content[language].category}
                      </p>

                      <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.035em]">
                        {item.content[language].title}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-[#171717]/60">
                        {item.content[language].excerpt}
                      </p>

                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#3155F5]">
                        {isGreek ? "Διαβάστε περισσότερα" : "Read more"}
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default function BlogArticlePage() {
  const [location] = useLocation();
  const article = getBlogArticleByPath(location);
  const language = getPathLanguage(location);

  if (!article) {
    return <NotFound />;
  }

  return (
    <ArticleContent
      key={`${article.id}-${language}`}
      article={article}
      language={language}
    />
  );
}
