"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Clock,
  ArrowRight,
  ArrowUpRight,
  Download,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Cpu,
  ShieldCheck,
  ChevronRight,
  BookOpen,
  X,
} from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";
import { Breadcrumbs, BrandGlow, Panel, SectionHeading } from "@/app/components/PageHeader";
import { Programme } from "@/app/data/programmes";
import type { ProgrammeAssessment } from "@/app/data/programme-assessment";
import AgeConsent from "@/app/components/AgeConsent";
import type { ConsentRole } from "@/app/lib/consent";
import { trackEvent } from "@/app/lib/analytics";

export default function ProgramDetailClient({
  programme,
  relatedProgrammes,
  assessment,
  relatedGuides,
}: {
  programme: Programme;
  assessment?: ProgrammeAssessment;
  relatedGuides: { slug: string; title: string }[];
  relatedProgrammes: Pick<
    Programme,
    "slug" | "title" | "category" | "targetAge" | "description"
  >[];
}) {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isBrochureFormOpen, setIsBrochureFormOpen] = useState(false);
  const [brochureLead, setBrochureLead] = useState({ fullName: "", email: "", phone: "", consent: "" as ConsentRole | "" });
  const [isSubmittingBrochureLead, setIsSubmittingBrochureLead] = useState(false);
  const [brochureLeadError, setBrochureLeadError] = useState<string | null>(null);
  const moduleTabsRef = useRef<HTMLDivElement>(null);

  const submitBrochureLead = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmittingBrochureLead(true);
    setBrochureLeadError(null);

    try {
      const response = await fetch("/api/brochure-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...brochureLead, programmeSlug: programme.slug }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result?.error || "Unable to submit your details. Please try again.");
      }

      // GA4 enhanced measurement records the PDF itself as file_download.
      trackEvent("generate_lead", { form_name: "brochure", programme: programme.slug });
      if (!programme.brochure) return;
      const downloadLink = document.createElement("a");
      downloadLink.href = `/course-pdf/${encodeURIComponent(programme.brochure)}`;
      downloadLink.download = programme.brochure;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      setIsBrochureFormOpen(false);
      setBrochureLead({ fullName: "", email: "", phone: "", consent: "" });
    } catch (error) {
      setBrochureLeadError(
        error instanceof Error
          ? error.message
          : "Unable to submit your details. Please try again."
      );
    } finally {
      setIsSubmittingBrochureLead(false);
    }
  };

  const scrollModuleTabs = (direction: -1 | 1) => {
    const tabs = moduleTabsRef.current;
    if (tabs) {
      tabs.scrollBy({ left: direction * tabs.clientWidth * 0.8, behavior: "smooth" });
    }
  };

  // Live LMS courses link straight to the course; everything else goes to admissions.
  const contactHref = `/contact?programme=${encodeURIComponent(programme.slug)}`;
  const renderEnrollLink = (label: string, className: string) => {
    const text = programme.enrollUrl
      ? "Get This Course"
      : programme.comingSoon
        ? "Coming Soon · Register Interest"
        : label;
    const content = (
      <>
        <span>{text}</span>
        <ArrowRight className="w-4 h-4" />
      </>
    );
    return programme.enrollUrl ? (
      <a
        href={programme.enrollUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("enroll_click", { programme: programme.slug })}
        className={className}
      >
        {content}
      </a>
    ) : (
      <Link href={contactHref} className={className}>
        {content}
      </Link>
    );
  };

  const isSeries = programme.category === "ISFT Series";

  const titleWords = programme.title.split(" ");
  const firstWord = titleWords[0];
  const restWords = titleWords.slice(1).join(" ");


  const sectionLinks = [
    { href: "#overview", label: "Overview", show: true },
    { href: "#curriculum", label: "Curriculum", show: true },
    { href: "#assessment", label: "Assessment", show: Boolean(assessment) },
    { href: "#case-studies", label: "Case Studies", show: Boolean(programme.caseStudies && programme.caseStudies.length > 0) },
    { href: "#tools", label: "Learning Tools", show: true },
    { href: "#outcomes", label: "Reflex Outcomes", show: true },
    { href: "#admissions", label: "Enrollment", show: true },
    { href: "#faq", label: "FAQ", show: true },
  ].filter((link) => link.show);

  // Sections sit below the sticky header and this page's own section bar.
  const anchorOffset = "scroll-mt-36";

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F1EF] text-black">
      <Navbar />

      <main id="main-content" className="flex-1 pb-6 sm:pb-8">
        {/* ─── Hero ─── */}
        <section className="relative w-full overflow-hidden text-black">
          <BrandGlow />
          <div className="d-container relative pb-8 pt-8 sm:pb-12 sm:pt-12">
            <Breadcrumbs
              crumbs={[
                { name: "Home", href: "/" },
                { name: "Programmes", href: "/programs" },
                { name: programme.title },
              ]}
            />

            <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                {/* Category & age chips */}
                <div className="rise-in flex flex-wrap items-center gap-2 [animation-delay:60ms]">
                  <span className="d-label mr-2">{programme.category}</span>
                  {programme.comingSoon && (
                    <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                      Coming soon
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-black">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ED1654]" />
                    Target: {programme.targetAge}
                  </span>
                </div>

                <h1 className="type-display rise-in mt-5 text-[2.5rem] [animation-delay:100ms] sm:text-6xl lg:text-[4.25rem]">
                  {firstWord}{" "}
                  <span className="text-[#A3A3A3]">{restWords}</span>
                </h1>

                <p className="rise-in mt-6 max-w-2xl text-base leading-relaxed text-[#525252] [animation-delay:160ms] sm:text-lg">
                  {programme.description}
                </p>

                {/* Quick specs */}
                <dl className="rise-in mt-8 grid gap-3 [animation-delay:200ms] sm:grid-cols-2">
                  <div className="rounded-[1.25rem] bg-white p-4">
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-[#737373]">
                      <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                      Duration
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold">{programme.duration}</dd>
                  </div>
                  <div className="rounded-[1.25rem] bg-white p-4">
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-[#737373]">
                      <GraduationCap aria-hidden="true" className="h-3.5 w-3.5" />
                      Eligibility
                    </dt>
                    <dd className="mt-1.5 break-words text-sm font-semibold">{programme.eligibility}</dd>
                  </div>
                </dl>

                {/* Actions */}
                <div className="rise-in mt-8 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
                  {renderEnrollLink("Enroll For Cohort", "d-btn d-btn-primary")}

                  {programme.brochure && (
                    // A real link to the PDF so it works without JavaScript and is
                    // crawlable; with JavaScript the lead form opens first.
                    <a
                      href={`/course-pdf/${encodeURIComponent(programme.brochure)}`}
                      onClick={(event) => {
                        event.preventDefault();
                        setBrochureLeadError(null);
                        setIsBrochureFormOpen(true);
                      }}
                      className="d-btn d-btn-outline"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Brochure</span>
                    </a>
                  )}
                </div>

                {programme.scholarshipAvailable && (
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#525252]">
                    <span className="h-2 w-2 rounded-full bg-[#A8FF24] ring-2 ring-black/80" />
                    {programme.scholarshipText}
                  </p>
                )}
              </div>

              {/* Media card */}
              <div className="rise-in [animation-delay:320ms] lg:col-span-5">
                <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-[#E8E8E6] sm:aspect-[16/11] sm:rounded-[2.5rem] lg:aspect-[4/5]">
                  <Image
                    src={programme.heroImage}
                    alt={programme.title}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="d-glass absolute inset-x-4 bottom-4 rounded-[1.5rem] p-4 sm:inset-x-6 sm:bottom-6 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[#A8FF24] px-2.5 py-1 text-[11px] font-semibold text-black">
                        Derivion curriculum
                      </span>
                      <span className="text-xs font-medium text-[#525252]">{programme.format}</span>
                    </div>
                    <p className="mt-3 text-sm text-[#525252]">
                      Programme snapshot: <span className="font-semibold text-black">{programme.title}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Section anchor nav ─── */}
        <div className="sticky top-[5.25rem] z-40 w-full sm:top-[5.5rem]">
          <div className="d-container">
            <nav
              aria-label="Programme sections"
              className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-full border border-white/80 bg-white/85 p-1.5 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.18)] backdrop-blur-xl"
            >
              {sectionLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-[#525252] transition-colors hover:bg-[#F5F5F3] hover:text-black"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-2 sm:mt-3">
          {/* ─── Overview ─── */}
          <Panel id="overview" labelledBy="overview-heading" className={anchorOffset}>
            <AnimateOnScroll animation="fade-up">
              <SectionHeading id="overview-heading" label="Curriculum foundation" title="Why choose this" muted="programme?" />
            </AnimateOnScroll>

            <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
              <AnimateOnScroll animation="fade-up" className="space-y-4 text-[0.9375rem] leading-relaxed text-[#404040] sm:text-base lg:col-span-5">
                {programme.overview.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}

                <div className="relative !mt-8 overflow-hidden rounded-[1.5rem] bg-black p-6 text-white">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#ED1654]/30 blur-3xl" />
                  <h3 className="relative text-xs font-semibold text-[#A8FF24]">Core aim &amp; reflex</h3>
                  <p className="type-heading relative mt-3 text-2xl">Reflex: {programme.coreReflex}</p>
                  <p className="relative mt-2 text-sm leading-relaxed text-white/75">{programme.tagline}</p>
                </div>
              </AnimateOnScroll>

              <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {programme.keyHighlights.map((highlight, hIdx) => (
                  <AnimateOnScroll
                    as="li"
                    key={hIdx}
                    animation="fade-up"
                    delay={(hIdx % 2) * 100}
                    className="group flex flex-col rounded-[1.5rem] border border-[#ECECEC] bg-white p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_40px_-28px_rgba(0,0,0,0.3)]"
                  >
                    <span className="type-display tabular text-3xl text-[#D9D9D9] transition-colors group-hover:text-[#ED1654]">
                      0{hIdx + 1}
                    </span>
                    <p className="mt-5 text-[0.9375rem] font-semibold leading-snug">{highlight}</p>
                    <p className="mt-auto flex items-center gap-1.5 pt-5 text-xs font-medium text-[#737373]">
                      <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-black" />
                      Derivion Standard
                    </p>
                  </AnimateOnScroll>
                ))}
              </ul>
            </div>
          </Panel>

          {/* ─── Curriculum ─── */}
          <Panel id="curriculum" labelledBy="curriculum-heading" className={anchorOffset}>
            <AnimateOnScroll animation="fade-up">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <span className="d-label">Comprehensive syllabus</span>
                  <h2 id="curriculum-heading" className="type-display mt-4 text-[2rem] sm:text-5xl">
                    Curriculum <span className="text-[#A3A3A3]">architecture</span>
                  </h2>
                </div>
                <p className="max-w-md text-[0.9375rem] leading-relaxed text-[#525252]">
                  Structured into progressive modules with hands-on scenario analysis, habit drills, and concrete reflection milestones.
                </p>
              </div>
            </AnimateOnScroll>

            {/* Module tabs */}
            <div className="mt-8 flex items-center gap-2">
              {programme.curriculum.length > 3 && (
                <button
                  type="button"
                  onClick={() => scrollModuleTabs(-1)}
                  aria-label="Scroll curriculum modules left"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5F5F3] text-black transition-colors hover:bg-black hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}
              <div
                ref={moduleTabsRef}
                role="group"
                aria-label="Curriculum modules"
                className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto scroll-smooth rounded-full bg-[#F5F5F3] p-1.5"
              >
                {programme.curriculum.map((mod, mIdx) => (
                  <button
                    key={mIdx}
                    type="button"
                    onClick={(event) => {
                      setActiveModuleIndex(mIdx);
                      event.currentTarget.scrollIntoView({
                        behavior: "smooth",
                        block: "nearest",
                        inline: "nearest",
                      });
                    }}
                    aria-pressed={activeModuleIndex === mIdx}
                    aria-controls={`module-panel-${mIdx}`}
                    className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${
                      activeModuleIndex === mIdx ? "bg-black text-white" : "text-[#525252] hover:bg-white hover:text-black"
                    }`}
                  >
                    <span>{mod.number}</span>
                    <span
                      className={`hidden text-xs font-normal sm:inline ${
                        activeModuleIndex === mIdx ? "text-white/70" : "text-[#737373]"
                      }`}
                    >
                      • {mod.duration}
                    </span>
                  </button>
                ))}
              </div>
              {programme.curriculum.length > 3 && (
                <button
                  type="button"
                  onClick={() => scrollModuleTabs(1)}
                  aria-label="Scroll curriculum modules right"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5F5F3] text-black transition-colors hover:bg-black hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Module panels: all rendered so every module is in the HTML; inactive ones are hidden */}
            <div className="mt-4">
              {programme.curriculum.map((mod, mIdx) => (
                <div
                  key={mIdx}
                  id={`module-panel-${mIdx}`}
                  hidden={activeModuleIndex !== mIdx}
                  className="rounded-[1.75rem] border border-[#ECECEC] p-5 animate-in fade-in duration-300 sm:p-8"
                >
                  <div className="border-b border-[#ECECEC] pb-6">
                    <span className="tabular text-sm font-medium text-[#C20F42]">
                      {mod.number} — {mod.duration}
                    </span>
                    <h3 className="type-heading mt-2 text-2xl sm:text-3xl">{mod.title}</h3>
                    <p className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-[#525252]">{mod.description}</p>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <h4 className="text-sm font-semibold">Topics &amp; episodes</h4>
                      <ul className="mt-4 space-y-3">
                        {mod.topics.map((t, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-[#404040]">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5F5F3]">
                              <Check aria-hidden="true" className="h-3 w-3" />
                            </span>
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="d-tile space-y-5 p-5 sm:p-6 lg:col-span-5">
                      <div>
                        <span className="text-xs font-semibold text-[#C20F42]">Milestone project / drill</span>
                        <p className="mt-2 text-[0.9375rem] font-medium leading-relaxed">{mod.project}</p>
                      </div>
                      <div className="border-t border-black/10 pt-5">
                        <span className="text-xs font-semibold text-[#525252]">Core competencies</span>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {mod.skills.map((skill, sIdx) => (
                            <span key={sIdx} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          {/* ─── Assessment (ISFT awards; from the course brochures) ─── */}
          {assessment && (
            <Panel id="assessment" labelledBy="assessment-heading" className={anchorOffset}>
              <AnimateOnScroll animation="fade-up">
                <SectionHeading id="assessment-heading" label="How you're assessed" title="Assessment" muted="format" />
              </AnimateOnScroll>
              <ul className="mt-10 grid gap-4 md:grid-cols-3">
                {[
                  { label: isSeries ? "Module quizzes" : "Unit tests", text: assessment.unitTest },
                  { label: isSeries ? "Projects & final case" : "Final written task", text: assessment.finalTask },
                  { label: "Marking", text: assessment.marking },
                ].map((item, i) => (
                  <AnimateOnScroll as="li" key={item.label} animation="fade-up" delay={i * 100} className="d-tile p-6">
                    <span className="type-display tabular text-3xl text-[#D9D9D9]">0{i + 1}</span>
                    <h3 className="type-heading mt-5 text-lg">{item.label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525252]">{item.text}</p>
                  </AnimateOnScroll>
                ))}
              </ul>
            </Panel>
          )}

          {/* ─── Case studies (when applicable) ─── */}
          {programme.caseStudies && programme.caseStudies.length > 0 && (
            <Panel id="case-studies" labelledBy="case-studies-heading" className={anchorOffset}>
              <AnimateOnScroll animation="fade-up">
                <SectionHeading
                  id="case-studies-heading"
                  label="Empirical risk analysis"
                  title="Reconstructed"
                  muted="case studies"
                  description="Historical autopsies of real-world market collapses, hidden risk, and impossible-yield schemes integrated into the curriculum to teach the anatomy of financial failure."
                />
              </AnimateOnScroll>

              <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {programme.caseStudies.map((cs, cIdx) => (
                  <AnimateOnScroll
                    as="li"
                    key={cIdx}
                    animation="fade-up"
                    delay={(cIdx % 3) * 100}
                    className="flex flex-col rounded-[1.75rem] border border-[#ECECEC] bg-white p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#F5F5F3] px-3 py-1 text-xs font-semibold">Case 0{cIdx + 1}</span>
                      <BookOpen aria-hidden="true" className="h-4 w-4 text-[#737373]" />
                    </div>
                    <h3 className="type-heading mt-5 text-xl leading-snug">{cs.title}</h3>
                    <p className="mt-1 text-sm font-medium text-[#C20F42]">{cs.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-[#525252]">{cs.description}</p>
                    <div className="d-tile mt-auto p-4 text-sm leading-relaxed">
                      <span className="mb-1 block text-xs font-semibold text-[#525252]">Core takeaway</span>
                      {cs.keyTakeaway}
                    </div>
                  </AnimateOnScroll>
                ))}
              </ul>
            </Panel>
          )}

          {/* ─── Learning tools ─── */}
          <Panel id="tools" labelledBy="tools-heading" className={anchorOffset}>
            <AnimateOnScroll animation="fade-up">
              <SectionHeading
                id="tools-heading"
                label="Learning ecosystem"
                title="Practical learning"
                muted="tools & worksheets"
                description="Derivion provides structured toolkits, calculators, and verification workflows so learners apply principles directly to their screens and accounts."
              />
            </AnimateOnScroll>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {programme.toolsAndPlatforms.map((tool, idx) => (
                <AnimateOnScroll
                  as="li"
                  key={idx}
                  animation="fade-up"
                  delay={(idx % 4) * 100}
                  className="d-tile flex items-center justify-between gap-3 p-5"
                >
                  <span className="text-sm font-semibold">{tool}</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
                    <Cpu aria-hidden="true" className="h-4 w-4" />
                  </span>
                </AnimateOnScroll>
              ))}
            </ul>
          </Panel>

          {/* ─── Competencies & reflex outcomes ─── */}
          <Panel id="outcomes" labelledBy="outcomes-heading" className={anchorOffset}>
            <AnimateOnScroll animation="fade-up">
              <SectionHeading id="outcomes-heading" label="Competency outcomes" title="Key reflexes &" muted="capability pillars" />
            </AnimateOnScroll>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {programme.careerPaths.map((career, idx) => (
                <AnimateOnScroll
                  as="li"
                  key={idx}
                  animation="fade-up"
                  delay={(idx % 3) * 100}
                  className="group flex flex-col rounded-[1.75rem] border border-[#ECECEC] bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_40px_-28px_rgba(0,0,0,0.3)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5F3] transition-colors group-hover:bg-[#ED1654] group-hover:text-white">
                      <ShieldCheck aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
                    </span>
                    <span className="rounded-full bg-[#A8FF24] px-3 py-1 text-xs font-semibold text-black">
                      {career.avgCtc}
                    </span>
                  </div>
                  <h3 className="type-heading mt-6 text-lg">{career.role}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252]">{career.description}</p>
                </AnimateOnScroll>
              ))}
            </ul>
          </Panel>

          {/* ─── Admissions roadmap ─── */}
          <Panel id="admissions" labelledBy="admissions-heading" className={anchorOffset}>
            <AnimateOnScroll animation="fade-up">
              <SectionHeading
                id="admissions-heading"
                label="Enrollment process"
                title="How to"
                muted="join"
                description="Cohorts are scheduled regularly with dedicated timings for individual learners, school batches, and professional groups."
              />
            </AnimateOnScroll>

            <ol className="mt-10 grid gap-4 sm:grid-cols-3">
              {programme.admissionSteps.map((step, idx) => (
                <AnimateOnScroll
                  as="li"
                  key={idx}
                  animation="fade-up"
                  delay={idx * 100}
                  className="d-tile relative flex flex-col p-6"
                >
                  <span className="tabular flex h-11 w-11 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                    {step.step}
                  </span>
                  <h3 className="type-heading mt-6 text-lg">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252]">{step.description}</p>
                  <span className="mt-auto pt-6 text-xs font-semibold text-[#C20F42]">Step {step.step}</span>
                </AnimateOnScroll>
              ))}
            </ol>
          </Panel>

          {/* ─── FAQs ─── */}
          <Panel id="faq" labelledBy="faq-heading" className={anchorOffset}>
            <div className="grid gap-10 lg:grid-cols-12">
              <AnimateOnScroll animation="fade-up" className="lg:col-span-4">
                <span className="d-label">Clear answers</span>
                <h2 id="faq-heading" className="type-display mt-4 text-[2rem] sm:text-5xl">
                  Programme <span className="text-[#A3A3A3]">FAQs</span>
                </h2>
                <p className="mt-5 text-[0.9375rem] leading-relaxed text-[#525252]">
                  Can&apos;t find what you need?{" "}
                  <Link href={contactHref} className="d-link font-semibold text-black">
                    Ask our admissions team
                  </Link>
                  .
                </p>
              </AnimateOnScroll>

              <div className="lg:col-span-8">
                <ul className="divide-y divide-[#ECECEC] border-y border-[#ECECEC]">
                  {programme.faqs.map((faq, fIdx) => {
                    const open = openFaqIndex === fIdx;
                    return (
                      <li key={fIdx}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(open ? null : fIdx)}
                          aria-expanded={open}
                          aria-controls={`faq-answer-${programme.slug}-${fIdx}`}
                          className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold sm:text-lg"
                        >
                          <span>{faq.question}</span>
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                              open ? "bg-black text-white" : "bg-[#F5F5F3] text-black"
                            }`}
                          >
                            <ChevronDown
                              aria-hidden="true"
                              className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                            />
                          </span>
                        </button>
                        <div
                          id={`faq-answer-${programme.slug}-${fIdx}`}
                          hidden={!open}
                          className="max-w-3xl pb-6 pr-12 text-[0.9375rem] leading-relaxed text-[#525252]"
                        >
                          {faq.answer}
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {programme.category === "ISFT Awards" && (
                  <aside
                    aria-label="Qualification notice"
                    className="d-tile mt-6 p-5 text-sm leading-relaxed text-[#525252]"
                  >
                    <p>
                      ISFT awards are bespoke qualifications accredited by OCN London. Bespoke qualifications are not
                      regulated by Ofqual.{" "}
                      <Link href="/about#qualifications" className="d-link font-medium text-black">
                        About our qualifications
                      </Link>
                    </p>
                  </aside>
                )}
              </div>
            </div>
          </Panel>

          {/* ─── Related programmes & guides ─── */}
          {(relatedProgrammes.length > 0 || relatedGuides.length > 0) && (
            <Panel id="related-programmes" labelledBy="related-heading" className={anchorOffset}>
              <SectionHeading id="related-heading" label="Continue exploring" title="Related" muted="programmes" />

              <ul className="mt-10 grid gap-4 md:grid-cols-3">
                {relatedProgrammes.map((related) => (
                  <li key={related.slug}>
                    <Link
                      href={`/programs/${related.slug}`}
                      className="group flex h-full flex-col rounded-[1.75rem] border border-[#ECECEC] bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgba(0,0,0,0.3)]"
                    >
                      <span className="text-xs font-medium text-[#737373]">
                        {related.category} • {related.targetAge}
                      </span>
                      <h3 className="type-heading mt-3 text-xl leading-snug">{related.title}</h3>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#737373]">{related.description}</p>
                      <span className="mt-auto flex items-center justify-between pt-6 text-sm font-semibold">
                        View programme
                        <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5F3] transition-colors group-hover:bg-[#ED1654] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              {relatedGuides.length > 0 && (
                <div className="mt-10 border-t border-[#ECECEC] pt-8">
                  <h3 className="text-sm font-semibold">Related guides</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {relatedGuides.map((guide) => (
                      <li key={guide.slug}>
                        <Link
                          href={`/learn/${guide.slug}`}
                          className="group inline-flex items-center gap-2 rounded-full bg-[#F5F5F3] px-4 py-2.5 text-sm font-medium transition-colors hover:bg-black hover:text-white"
                        >
                          {guide.title}
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Panel>
          )}

          {/* ─── Bottom CTA ─── */}
          <section aria-labelledby="programme-cta-heading" className="w-full py-2 sm:py-3">
            <div className="d-container">
              <AnimateOnScroll
                animation="fade-up"
                className="relative flex flex-col items-start gap-8 overflow-hidden rounded-[2rem] bg-[#D6124B] px-5 py-10 text-white sm:rounded-[2.5rem] sm:px-10 sm:py-14 md:flex-row md:items-center md:justify-between"
              >
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
                <div className="relative max-w-2xl">
                  <h2 id="programme-cta-heading" className="type-display text-[2rem] sm:text-5xl">
                    Ready to join <span className="text-white/60">{programme.title}</span>?
                  </h2>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/85">
                    {programme.comingSoon
                      ? "This programme is launching soon. Register your interest and we will let you know when enrolment opens."
                      : programme.enrollUrl
                        ? "Enrolment is open now on the Derivion Academy LMS. Start learning at your own pace."
                        : `Next cohort starts in ${programme.nextCohort}. Cohort sizes are intentionally limited.`}
                  </p>
                </div>

                <div className="relative w-full sm:w-auto">
                  {renderEnrollLink(
                    "Enroll in Cohort",
                    "d-btn w-full bg-white text-black hover:bg-[#F5F5F3] sm:w-auto"
                  )}
                </div>
              </AnimateOnScroll>
            </div>
          </section>
        </div>
      </main>

      {isBrochureFormOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-3 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget && !isSubmittingBrochureLead) {
              setIsBrochureFormOpen(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && !isSubmittingBrochureLead) {
              setIsBrochureFormOpen(false);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="brochure-lead-title"
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setIsBrochureFormOpen(false)}
              disabled={isSubmittingBrochureLead}
              aria-label="Close brochure form"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F5F3] text-black transition-colors hover:bg-black hover:text-white disabled:opacity-50"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mb-6 pr-12">
              <span className="d-label">Get the brochure</span>
              <h2 id="brochure-lead-title" className="type-heading mt-3 text-2xl">
                {programme.title}
              </h2>
              <p className="mt-2 text-sm text-[#525252]">
                Enter your contact details to download this programme brochure.
              </p>
            </div>

            <form onSubmit={submitBrochureLead} className="space-y-4">
              {brochureLeadError && (
                <p role="alert" className="rounded-2xl border border-[#ED1654]/30 bg-[#ED1654]/[0.06] px-4 py-3 text-sm text-[#C20F42]">
                  {brochureLeadError}
                </p>
              )}
              <div>
                <label htmlFor="brochure-full-name" className="d-field-label">
                  Name
                </label>
                <input
                  id="brochure-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  autoFocus
                  required
                  maxLength={120}
                  value={brochureLead.fullName}
                  onChange={(event) =>
                    setBrochureLead({ ...brochureLead, fullName: event.target.value })
                  }
                  className="d-field"
                />
              </div>
              <div>
                <label htmlFor="brochure-phone" className="d-field-label">
                  Phone
                </label>
                <input
                  id="brochure-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={30}
                  value={brochureLead.phone}
                  onChange={(event) =>
                    setBrochureLead({ ...brochureLead, phone: event.target.value })
                  }
                  className="d-field"
                />
              </div>
              <div>
                <label htmlFor="brochure-email" className="d-field-label">
                  Email
                </label>
                <input
                  id="brochure-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={brochureLead.email}
                  onChange={(event) =>
                    setBrochureLead({ ...brochureLead, email: event.target.value })
                  }
                  className="d-field"
                />
              </div>
              <AgeConsent
                idPrefix="brochure"
                value={brochureLead.consent}
                onChange={(consent) => setBrochureLead({ ...brochureLead, consent })}
              />
              <button
                type="submit"
                disabled={isSubmittingBrochureLead}
                className="d-btn d-btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmittingBrochureLead ? "Submitting..." : "Submit & Download"}
              </button>
            </form>
          </section>
        </div>
      )}

      <Footer />
    </div>
  );
}
