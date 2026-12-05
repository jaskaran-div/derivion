"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Users } from "lucide-react";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";
import { PROGRAMMES, programmeHref, newTabProps } from "@/app/data/programmes";

export default function OurProgrammes() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Young Learners", "Adult Learners", "ISFT Awards", "ISFT Series", "ISFT Excellence"];

  const filteredProgrammes =
    activeCategory === "All"
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.category === activeCategory);

  return (
    <section id="programmes" aria-labelledby="programmes-heading" className="w-full py-6 text-black sm:py-8">
      <div className="d-container"><div className="d-panel px-4 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <AnimateOnScroll animation="fade-up" className="max-w-2xl">
            <span className="d-label">Derivion curriculum catalogue</span>
            <h2 id="programmes-heading" className="type-display mt-4 text-[2.25rem] sm:text-5xl">
              Our featured programmes
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525252]">
              Explore practitioner-crafted education calibrated for young minds, teenagers, and adult decision-makers.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={150}>
            <Link href="/programs" className="d-btn d-btn-dark">
              View full catalogue
            </Link>
          </AnimateOnScroll>
        </div>

        {/* Category filter: segmented pill */}
        <div
          role="group"
          aria-label="Filter featured programmes by category"
          className="no-scrollbar mt-8 flex w-full gap-1 overflow-x-auto rounded-full bg-[#F5F5F3] p-1.5 sm:w-max"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`h-10 shrink-0 rounded-full px-5 text-sm font-medium transition-colors ${
                  isActive ? "bg-black text-white" : "text-[#525252] hover:bg-white hover:text-black"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <ul key={activeCategory} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProgrammes.slice(0, 6).map((prog, i) => {
            const href = programmeHref(prog);
            return (
              <AnimateOnScroll
                as="li"
                key={prog.id}
                animation="fade-up"
                delay={(i % 3) * 100}
                className="group relative flex flex-col rounded-[1.75rem] border border-[#ECECEC] bg-white p-2.5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgba(0,0,0,0.3)]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.25rem] bg-[#F5F5F3]">
                  <Image
                    src={prog.heroImage}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="d-glass absolute left-3 top-3 rounded-full px-3 py-1.5 text-xs font-semibold text-black">
                    {prog.category}
                  </span>
                  {prog.comingSoon && (
                    <span className="absolute right-3 top-3 rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white">
                      Coming soon
                    </span>
                  )}
                  <span className="d-glass absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-black">
                    <Users aria-hidden="true" className="h-3.5 w-3.5" />
                    {prog.targetAge}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <h3 className="type-heading text-xl leading-snug">
                    {prog.comingSoon ? (
                      prog.title
                    ) : (
                      <Link href={href} {...newTabProps(href)} className="after:absolute after:inset-0 after:rounded-[1.75rem]">
                        {prog.title}
                      </Link>
                    )}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#737373]">{prog.description}</p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <span className="inline-flex items-center gap-1.5 text-sm text-[#525252]">
                      <Clock aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span className="line-clamp-1">{prog.duration}</span>
                    </span>
                    {!prog.comingSoon && (
                      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F3] transition-colors group-hover:bg-[#ED1654] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                </div>
              </AnimateOnScroll>
            );
          })}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link href="/programs" className="d-btn d-btn-outline !whitespace-normal py-3 text-center">
            Explore all {PROGRAMMES.length} programmes, ISFT Awards, Series &amp; Excellence
          </Link>
        </div>
      </div></div>
    </section>
  );
}
