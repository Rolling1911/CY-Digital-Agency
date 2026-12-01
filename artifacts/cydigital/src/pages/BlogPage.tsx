import { useState } from "react";
import { ArrowUpRight, ArrowRight, Clock3 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSEO } from "@/hooks/useSEO";
import { getLanguageRoute } from "@/lib/languageRoutes";
import {
  blogArticles,
  getBlogArticlePath,
  type BlogArticle,
} from "@/content/blogArticles";

export default function BlogPage() {
  const { language } = useLanguage();
  const isGreek = language === "el";
  const [category, setCategory] = useState("all");

  useSEO({
    title: isGreek
      ? "Άρθρα & Ψηφιακοί Οδηγοί | CY Digital Agency"
      : "Blog & Digital Insights | CY Digital Agency",
    description: isGreek
      ? "Άρθρα και πρακτικοί οδηγοί για κατασκευή ιστοσελίδων, SEO και ψηφιακή ανάπτυξη επιχειρήσεων στην Κύπρο."
      : "Explore professional guides on web design, website development, SEO and digital business growth in Cyprus.",
    path: "/blog",
  });

  const categories = [
    ...new Set(blogArticles.map((article) => article.content.en.category)),
  ];

  const activeCategory =
    category === "all" || categories.includes(category)
      ? category
      : "all";

  const featured = blogArticles.find((article) => article.featured);

  const articles = blogArticles.filter(
    (article) =>
      (activeCategory === "all" ||
        article.content.en.category === activeCategory) &&
      (activeCategory !== "all" || article.id !== featured?.id),
  );

  function readingTime(article: BlogArticle) {
    const content = article.content[language];
    const words = [
      ...content.introduction,
      ...content.sections.flatMap((section) => [
        section.heading,
        ...section.paragraphs,
        ...(section.bullets ?? []),
      ]),
      ...content.conclusion,
    ].join(" ").trim().split(/\s+/).length;

    return Math.max(1, Math.ceil(words / 200));
  }

  function ArticleMeta({ article }: { article: BlogArticle }) {
    return (
      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#171717]/60">
        <time dateTime={article.publishedAt}>
          {new Date(article.publishedAt).toLocaleDateString(
            isGreek ? "el-CY" : "en-GB",
            {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            },
          )}
        </time>
        <span className="h-1 w-1 rounded-full bg-[#FF6633]" />
        <span className="inline-flex items-center gap-1.5">
          <Clock3 size={13} />
          {readingTime(article)} {isGreek ? "λεπτά" : "min read"}
        </span>
      </div>
    );
  }

  function ArticleImage({
    article,
    eager = false,
  }: {
    article: BlogArticle;
    eager?: boolean;
  }) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E4E8FA]">
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#171717] to-[#3155F5]">
          <span className="text-6xl font-extrabold tracking-tighter text-white/20">
            CY.
          </span>
        </div>
        <img
          src={article.image}
          alt={article.content[language].imageAlt}
          loading={eager ? "eager" : "lazy"}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
          className="relative h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F7F5EF] text-[#171717]">
        <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-36 md:px-10 md:pb-20 md:pt-44 lg:px-16">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#FF6633]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#3155F5]">
              CY DIGITAL JOURNAL
            </span>
          </div>

          <h1 className="max-w-5xl text-[clamp(3rem,7vw,7rem)] font-extrabold leading-[0.98] tracking-[-0.075em]">
            {isGreek ? "Άρθρα & Γνώσεις" : "Blog & Insights"}
            <span className="text-[#3155F5]">.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#171717]/60 md:text-lg">
            {isGreek
              ? "Ιδέες, πρακτικοί οδηγοί και γνώσεις για τον ψηφιακό κόσμο. Ανακαλύψτε πώς η τεχνολογία, ο σχεδιασμός και το μάρκετινγκ μπορούν να βοηθήσουν την επιχείρησή σας να εξελιχθεί."
              : "Ideas, practical guides and perspectives on the digital world. Discover how design, technology and marketing can help your business move forward."}
          </p>
        </section>

        {featured && activeCategory === "all" && (
          <section className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10 lg:px-16">
            <div className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#3155F5]">
              {isGreek ? "Επιλεγμένο άρθρο" : "Featured article"}
            </div>

            <a
              href={getBlogArticlePath(featured, language)}
              className="group grid overflow-hidden border border-[#171717]/10 bg-white lg:grid-cols-[1.2fr_1fr]"
            >
              <ArticleImage article={featured} eager />

              <div className="flex flex-col justify-center p-7 md:p-12">
                <span className="mb-5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#3155F5]">
                  {featured.content[language].category}
                </span>

                <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.045em] md:text-5xl">
                  {featured.content[language].title}
                </h2>

                <p className="mb-6 mt-5 text-sm leading-7 text-[#171717]/60 md:text-base">
                  {featured.content[language].excerpt}
                </p>

                <ArticleMeta article={featured} />

                <span className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#3155F5]">
                  {isGreek ? "Διαβάστε το άρθρο" : "Read the article"}
                  <ArrowUpRight size={19} />
                </span>
              </div>
            </a>
          </section>
        )}

        <section className="border-t border-[#171717]/10 bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-4xl font-extrabold tracking-[-0.055em] md:text-5xl">
                {isGreek ? "Όλα τα άρθρα" : "Explore articles"}
                <span className="text-[#3155F5]">.</span>
              </h2>

              <div className="flex flex-wrap gap-2">
                {["all", ...categories].map((item) => {
                  const label =
                    item === "all"
                      ? isGreek ? "Όλα" : "All"
                      : blogArticles.find(
                          (article) => article.content.en.category === item,
                        )?.content[language].category ?? item;

                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={activeCategory === item}
                      onClick={() => setCategory(item)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                        activeCategory === item
                          ? "border-[#3155F5] bg-[#3155F5] text-white"
                          : "border-[#171717]/15 hover:border-[#3155F5]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {articles.map((article) => (
                <a
                  key={article.id}
                  href={getBlogArticlePath(article, language)}
                  className="group flex flex-col overflow-hidden border border-[#171717]/10 bg-[#F7F5EF] transition-shadow hover:shadow-xl"
                >
                  <ArticleImage article={article} />

                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <span className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3155F5]">
                      {article.content[language].category}
                    </span>

                    <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.04em]">
                      {article.content[language].title}
                    </h3>

                    <p className="mb-6 mt-4 text-sm leading-7 text-[#171717]/60">
                      {article.content[language].excerpt}
                    </p>

                    <div className="mt-auto">
                      <ArticleMeta article={article} />

                      <div className="mt-6 flex items-center justify-between border-t border-[#171717]/10 pt-5">
                        <span className="text-sm font-bold text-[#3155F5]">
                          {isGreek ? "Διαβάστε περισσότερα" : "Read more"}
                        </span>
                        <ArrowUpRight size={20} className="text-[#3155F5]" />
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#3155F5] px-5 py-20 text-white md:px-10 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-extrabold tracking-[-0.05em] md:text-6xl">
              {isGreek
                ? "Η επόμενη ψηφιακή σας κίνηση."
                : "Your next digital move."}
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/75">
              {isGreek
                ? "Ανακαλύψτε πώς μπορούμε να βοηθήσουμε την επιχείρησή σας να αναπτυχθεί στο διαδίκτυο."
                : "Discover how we can help your business build a stronger digital presence."}
            </p>

            <a
              href={getLanguageRoute("contact", language)}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#3155F5]"
            >
              {isGreek ? "Ζητήστε προσφορά" : "Request a quotation"}
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
