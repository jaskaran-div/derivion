"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";

export default function Placement() {
  const [showFullArticle, setShowFullArticle] = useState(false);

  return (
    <section id="framework" aria-labelledby="founder-heading" className="w-full py-6 text-black sm:py-8">
      <div className="d-container grid gap-4 lg:grid-cols-12">
        {/* Founder statement: the brand-filled feature card */}
        <AnimateOnScroll animation="fade-up" className="lg:col-span-7"><figure className="relative h-full overflow-hidden rounded-[2rem] bg-[#D6124B] p-5 text-white sm:rounded-[2.5rem] sm:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <h2 id="founder-heading" className="relative inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[0.8125rem] font-semibold">
            Founder&apos;s article &amp; leadership quote
          </h2>
          <blockquote className="relative mt-8">
            <p className="type-heading text-[1.35rem] leading-[1.3] sm:text-[1.75rem]">
              &ldquo;Completing our first cohort has validated what we set out to build – a programme where students go beyond learning about financial markets to operating within them. Seeing 100% of participants report improved career confidence and aspiration is exactly the outcome we designed this for. This is the foundation for what comes next across India.&rdquo;
            </p>
          </blockquote>
          <figcaption className="relative mt-8 flex flex-col gap-6 border-t border-white/20 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <span className="flex shrink-0 items-center gap-4">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-white/40 bg-white/20">
                <Image src="/isft/ratender.jpg" alt="" fill sizes="56px" className="object-cover object-top" />
              </span>
              <span>
                <span className="block font-semibold">Ratender Dhull</span>
                <span className="block text-sm text-white/80">Founder &amp; CEO, ISFT by Derivion</span>
              </span>
            </span>
            <span className="flex flex-col gap-3 sm:flex-row">
              <Link href="/programs" className="d-btn !min-h-12 bg-white text-black hover:bg-[#F5F5F3]">Explore programmes</Link>
              <Link href="/contact" className="d-btn d-btn-outline-light !min-h-12">Admissions inquiry</Link>
            </span>
          </figcaption>
        </figure></AnimateOnScroll>

        {/* Press release */}
        <AnimateOnScroll animation="fade-up" delay={150} className="lg:col-span-5"><article aria-labelledby="press-heading" className="flex h-full flex-col rounded-[2rem] bg-white p-5 sm:rounded-[2.5rem] sm:p-8">
          <p className="tabular flex flex-wrap items-center justify-between gap-2 text-sm text-[#737373]">
            <span className="rounded-full bg-[#A8FF24] px-3 py-1 text-xs font-semibold text-black">Press release, 23 April 2026</span>
            <span>London | India</span>
          </p>
          <h3 id="press-heading" className="type-heading mt-5 text-xl leading-snug sm:text-2xl">
            First Indian Cohort Reports Increased Career Aspiration in Financial Trading
          </h3>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-[#525252]">
            ZISHI reports participant-surveyed results from the first Indian cohort of the ZISHI &amp; ISFT by Derivion Trading Diploma (Level 5 Advanced Diploma in Financial Trading).
          </p>

          <figure className="mb-6 mt-6 rounded-[1.25rem] bg-[#F5F5F3] p-5">
            <blockquote className="text-[0.9375rem] leading-relaxed text-black">
              &ldquo;This first cohort provides clear evidence that regulated, practitioner-led trading education can be delivered effectively within international higher-education environments.&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-sm text-[#737373]">
              Robert Russell, Global Head of Professional Trader Qualifications, ZISHI
            </figcaption>
          </figure>

          <div id="article-details" hidden={!showFullArticle} className="space-y-3 mb-6 border-t border-[#ECECEC] pt-6 text-sm leading-relaxed text-[#525252]">
            <p>
              <strong className="text-black">Applied Learning:</strong> Participants engaged with tier-one front-end trading systems, working with real-time pricing across multi-asset markets where execution, control, and risk management are critical.
            </p>
            <p>
              <strong className="text-black">Reported Outcomes:</strong> According to ZISHI&apos;s release, participants rated overall programme satisfaction 5★, all participants said they would recommend the programme, and all reported increased aspiration to pursue careers in financial trading. The release does not state the cohort size or survey method.
            </p>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#ECECEC] pt-5">
            <a
              href="https://thezishi.com/news/2026/04/all-participants-report-improved-financial-career-prospects-f112hei/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#C20F42] hover:text-[#B50F40]"
            >
              Read full article
              <ArrowUpRight aria-label="(opens in a new tab)" className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setShowFullArticle(!showFullArticle)}
              aria-expanded={showFullArticle}
              aria-controls="article-details"
              className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#525252] hover:text-black"
            >
              {showFullArticle ? "Hide article details" : "Show article details"}
              <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${showFullArticle ? "rotate-180" : ""}`} />
            </button>
          </div>
        </article></AnimateOnScroll>
      </div>
    </section>
  );
}
