import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ArticleContent from "@/app/components/ArticleContent";
import { Breadcrumbs, BrandGlow } from "@/app/components/PageHeader";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/app/components/JsonLd";
import { getVisibleArticle, getVisibleArticles } from "@/app/data/articles";
import { getProgrammeBySlug } from "@/app/data/programmes";
import { createPageMetadata } from "@/app/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

// Draft articles are only generated when ARTICLES_PREVIEW=true; any other
// slug (including drafts on production) returns 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getVisibleArticle(slug);
  if (!article) return {};

  const metadata = createPageMetadata(article.seoTitle, article.description, `/learn/${article.slug}`);
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
    },
    ...(article.status === "draft" ? { robots: { index: false, follow: false } } : {}),
  };
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getVisibleArticle(slug);
  if (!article) notFound();

  const programmes = article.relatedProgrammes
    .map((programmeSlug) => getProgrammeBySlug(programmeSlug))
    .filter((programme) => programme !== undefined);

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F1EF] text-black">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", pathname: "/" },
          { name: "Learn", pathname: "/learn" },
          { name: article.title, pathname: `/learn/${article.slug}` },
        ]}
      />
      <ArticleJsonLd article={article} />
      <Navbar />

      <main id="main-content" className="flex-1 pb-6 sm:pb-8">
        <article data-article-status={article.status}>
          <header className="relative w-full overflow-hidden">
            <BrandGlow />
            <div className="d-container relative pb-8 pt-8 sm:pb-12 sm:pt-12">
              <Breadcrumbs
                crumbs={[
                  { name: "Home", href: "/" },
                  { name: "Learn", href: "/learn" },
                  { name: article.title },
                ]}
              />
              <div className="mx-auto max-w-3xl">
                {article.status === "draft" && (
                  <aside className="mt-8 space-y-2 rounded-[1.5rem] border border-[#ED1654]/30 bg-white p-5 text-sm">
                    <p className="font-semibold text-[#C20F42]">Draft preview — not published, not indexed</p>
                    <p>Approvals still needed before publication:</p>
                    <ul className="list-disc space-y-1 pl-5 text-[#525252]">
                      {article.pendingApprovals.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </aside>
                )}
                <p className="rise-in mt-8 [animation-delay:60ms] sm:mt-10">
                  <span className="d-label">{article.cluster}</span>
                </p>
                <h1 className="type-display rise-in mt-4 text-[2.25rem] [animation-delay:100ms] sm:text-5xl lg:text-6xl">
                  {article.title}
                </h1>
                <p className="rise-in mt-6 text-base leading-relaxed text-[#525252] [animation-delay:160ms] sm:text-lg">
                  {article.description}
                </p>
                <p className="rise-in mt-6 flex flex-wrap gap-x-2 gap-y-1 text-sm text-[#737373] [animation-delay:200ms]">
                  <span className="font-medium text-black">By Derivion</span>
                  {article.reviewer && <span>· Reviewed by {article.reviewer.name}, {article.reviewer.role}</span>}
                  {article.publishedAt && <span>· Published {formatDate(article.publishedAt)}</span>}
                  {article.updatedAt && <span>· Updated {formatDate(article.updatedAt)}</span>}
                </p>
              </div>
            </div>
          </header>

          <div className="d-container">
            <div className="d-panel px-5 py-10 sm:px-10 sm:py-14">
              <div className="mx-auto max-w-3xl space-y-12">
                <section aria-labelledby="key-points" className="d-tile p-6 sm:p-7">
                  <h2 id="key-points" className="d-label">Key points</h2>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed sm:text-base">
                    {article.keyPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </section>

                <ArticleContent sections={article.sections} />

                {article.financialDisclaimer && (
                  <p className="rounded-[1.5rem] border border-[#ECECEC] p-5 text-sm leading-relaxed text-[#525252]">
                    This guide is general education, not investment advice or a recommendation to buy or sell any
                    instrument. Figures in worked examples are illustrative. Trading and investing involve risk,
                    including the loss of capital.
                  </p>
                )}

                <aside className="relative overflow-hidden rounded-[1.75rem] bg-black p-6 text-white sm:p-8">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ED1654]/30 blur-3xl" />
                  <p className="relative text-base leading-relaxed sm:text-lg">{article.cta.text}</p>
                  <Link href={article.cta.href} className="d-btn d-btn-primary relative mt-6">
                    {article.cta.label}
                  </Link>
                </aside>

                {programmes.length > 0 && (
                  <section aria-labelledby="related-programmes">
                    <h2 id="related-programmes" className="d-label">Related programmes</h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {programmes.map((programme) => (
                        <li key={programme.slug}>
                          <Link
                            href={`/programs/${programme.slug}`}
                            className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F3] px-4 py-2.5 text-sm font-medium transition-colors hover:bg-black hover:text-white"
                          >
                            {programme.title}
                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {article.sources.length > 0 && (
                  <section aria-labelledby="sources" className="border-t border-[#ECECEC] pt-8">
                    <h2 id="sources" className="d-label">Sources</h2>
                    <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[#525252]">
                      {article.sources.map((source) => (
                        <li key={source.url}>
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="d-link text-black"
                          >
                            {source.title}
                          </a>{" "}
                          — {source.publisher}
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
