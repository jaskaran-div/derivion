"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowUpRight, Clock, Users } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";
import PageHeader from "@/app/components/PageHeader";
import { PROGRAMMES, programmeHref, newTabProps } from "@/app/data/programmes";

export default function ProgrammeDirectoryClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Young Learners", "Adult Learners", "ISFT Awards", "ISFT Series", "ISFT Excellence"];

  const filteredProgrammes = PROGRAMMES.filter((prog) => {
    const matchesCategory =
      selectedCategory === "All" || prog.category === selectedCategory;
    const matchesQuery =
      prog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prog.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prog.targetAge.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prog.curriculum.some((c) =>
        c.topics.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F1EF] text-black">
      <Navbar />

      <main id="main-content" className="flex-1 pb-6 sm:pb-8">
        <PageHeader
          crumbs={[{ name: "Home", href: "/" }, { name: "Programmes" }]}
          label="Derivion academic catalogue"
          title="Curated for every stage of"
          muted="financial & digital capability"
          description={
            <p>
              Explore Derivion&apos;s practitioner-crafted programmes designed to build safe instincts, screen hygiene, AI verification, and financial defence across youth and adulthood. Choose from literacy programmes for ages 9–11, 11–14 and adults, online ISFT awards accredited by OCN London, or the job-ready ISFT Series certificates in financial markets, technical analysis, derivatives and fixed income, and trader risk.
            </p>
          }
        />

        <section aria-label="Programme catalogue" className="w-full text-black">
          <div className="d-container">
            <div className="d-panel px-4 py-8 sm:px-8 sm:py-10">
              {/* ─── Search & category filter ─── */}
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div
                  role="group"
                  aria-label="Filter programmes by category"
                  className="no-scrollbar flex w-full gap-1 overflow-x-auto rounded-full bg-[#F5F5F3] p-1.5 lg:w-max"
                >
                  {categories.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setSelectedCategory(category)}
                        className={`h-10 shrink-0 rounded-full px-5 text-sm font-medium transition-colors ${
                          isActive ? "bg-black text-white" : "text-[#525252] hover:bg-white hover:text-black"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:max-w-sm">
                  <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
                  <input
                    aria-label="Search programmes by topic, keyword, or age group"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by topic, keyword, or age group..."
                    className="d-field !rounded-full pl-11"
                  />
                </div>
              </div>

              <p className="mt-6 text-sm text-[#737373]" aria-live="polite">
                Showing <span className="tabular font-semibold text-black">{filteredProgrammes.length}</span> programmes
              </p>

              {/* ─── Programmes grid ─── */}
              {filteredProgrammes.length === 0 ? (
                <div className="d-tile mt-6 space-y-5 px-6 py-16 text-center">
                  <p className="text-base text-[#525252]">No programmes matched your filter or search query.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="d-btn d-btn-dark"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <ul key={selectedCategory} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProgrammes.map((programme, i) => {
                    const href = programmeHref(programme);
                    return (
                      <AnimateOnScroll
                        as="li"
                        key={programme.id}
                        animation="fade-up"
                        delay={(i % 3) * 100}
                        className="group relative flex flex-col rounded-[1.75rem] border border-[#ECECEC] bg-white p-2.5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgba(0,0,0,0.3)]"
                      >
                        <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.25rem] bg-[#F5F5F3]">
                          <Image
                            src={programme.heroImage}
                            alt={programme.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                          <span className="d-glass absolute left-3 top-3 rounded-full px-3 py-1.5 text-xs font-semibold text-black">
                            {programme.category}
                          </span>
                          {programme.comingSoon && (
                            <span className="absolute right-3 top-3 rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white">
                              Coming soon
                            </span>
                          )}
                          <span className="d-glass absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-black">
                            <Users aria-hidden="true" className="h-3.5 w-3.5" />
                            {programme.targetAge}
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                          <h2 className="type-heading text-xl leading-snug">
                            {programme.comingSoon ? (
                              programme.title
                            ) : (
                              <Link href={href} {...newTabProps(href)} className="after:absolute after:inset-0 after:rounded-[1.75rem]">
                                {programme.title}
                              </Link>
                            )}
                          </h2>
                          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#737373]">{programme.description}</p>
                          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                            <span className="inline-flex min-w-0 items-center gap-1.5 text-sm text-[#525252]">
                              <Clock aria-hidden="true" className="h-4 w-4 shrink-0" />
                              <span className="line-clamp-1">{programme.duration}</span>
                            </span>
                            {!programme.comingSoon && (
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
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
