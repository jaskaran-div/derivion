import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import PageHeader from "@/app/components/PageHeader";
import { BreadcrumbJsonLd } from "@/app/components/JsonLd";
import { getPublishedArticles, getVisibleArticles } from "@/app/data/articles";
import { createPageMetadata } from "@/app/lib/seo";

const baseMetadata = createPageMetadata(
  "Guides to Financial Markets, Money and Digital Safety",
  "Practical, source-backed guides from Derivion on trading risk, government securities, market analysis, payment scams and deepfake fraud.",
  "/learn",
);

// The hub is only indexable once at least one article is published.
export const metadata: Metadata =
  getPublishedArticles().length > 0
    ? baseMetadata
    : { ...baseMetadata, robots: { index: false, follow: false } };

export default function LearnPage() {
  const articles = getVisibleArticles();
  if (articles.length === 0) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F1EF] text-black">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", pathname: "/" },
          { name: "Learn", pathname: "/learn" },
        ]}
      />
      <Navbar />
      <main id="main-content" className="flex-1 pb-6 sm:pb-8">
        <PageHeader
          crumbs={[{ name: "Home", href: "/" }, { name: "Learn" }]}
          label="Learn"
          title="Guides to markets, money and"
          muted="digital safety"
          description="Short, source-backed explanations of the topics our programmes teach. Each guide links to the official sources it relies on."
        />

        <section aria-label="Guides" className="w-full">
          <div className="d-container">
            <div className="d-panel px-4 py-8 sm:px-8 sm:py-10">
              <ul className="grid gap-4 md:grid-cols-2">
                {articles.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/learn/${article.slug}`}
                      className="group flex h-full flex-col rounded-[1.75rem] border border-[#ECECEC] bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgba(0,0,0,0.3)] sm:p-7"
                    >
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#F5F5F3] px-3 py-1 text-xs font-semibold">{article.cluster}</span>
                        {article.status === "draft" && (
                          <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">Draft</span>
                        )}
                      </span>
                      <h2 className="type-heading mt-5 text-xl leading-snug sm:text-2xl">{article.title}</h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#737373]">{article.description}</p>
                      <span className="mt-auto flex items-center justify-between pt-6 text-sm font-semibold">
                        Read guide
                        <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5F3] transition-colors group-hover:bg-[#ED1654] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
