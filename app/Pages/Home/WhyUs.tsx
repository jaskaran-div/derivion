"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check, ShieldAlert, Hand, SearchCheck, Scale, ChevronLeft, ChevronRight } from "lucide-react";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";

/* ─── Visuals: drawn in code so they stay on-brand and sharp ─── */

const PATH = [52, 48, 55, 50, 44, 47, 41, 46, 53, 51, 58, 62, 57, 66, 71, 84];

function CurriculaVisual() {
  const w = 440;
  const h = 220;
  const step = w / PATH.length;
  const y = (v: number) => h - ((v - 30) / 60) * h;
  return (
    <div className="flex h-full flex-col justify-between gap-4 lg:gap-6">
      <div className="rounded-[1.5rem] bg-white p-4 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.35)] lg:p-5">
        <div className="flex items-center justify-between text-xs font-medium text-[#737373]">
          <span>Market mechanics</span>
          <span className="rounded-full bg-[#A8FF24] px-2.5 py-1 font-semibold text-black">Live case</span>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 h-32 w-full lg:h-44" aria-hidden="true">
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="#EFEFEF" />
          ))}
          {PATH.map((c, i) => {
            const o = i === 0 ? c - 3 : PATH[i - 1];
            const up = c >= o;
            const cx = step * i + step / 2;
            const top = y(Math.max(o, c));
            const bottom = y(Math.min(o, c));
            const color = up ? "#7ED321" : "#ED1654";
            return (
              <g key={i} className="candle" style={{ animationDelay: `${i * 45}ms` }}>
                <line x1={cx} x2={cx} y1={top - 9} y2={bottom + 9} stroke={color} strokeWidth="1.5" />
                <rect x={cx - step * 0.25} y={top} width={step * 0.5} height={Math.max(bottom - top, 3)} rx="3" fill={up ? "#A8FF24" : color} stroke={color} strokeWidth="1" />
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex flex-wrap gap-2">
        {["Economic shifts", "Digital payment realities", "Modern cyber risk"].map((t) => (
          <span key={t} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium shadow-[0_8px_20px_-12px_rgba(0,0,0,0.25)] lg:px-4 lg:py-2 lg:text-sm">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function PillarsVisual() {
  const pillars = [
    { name: "Financial", h: "55%", tone: "bg-black text-white" },
    { name: "Digital", h: "68%", tone: "bg-white text-black" },
    { name: "AI", h: "80%", tone: "bg-[#ED1654] text-white" },
    { name: "Cyber", h: "68%", tone: "bg-white text-black" },
    { name: "Legal", h: "55%", tone: "bg-[#A8FF24] text-black" },
  ];
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 items-end gap-1.5 sm:gap-3">
        {pillars.map((p, i) => (
          <div
            key={p.name}
            className={`candle flex min-w-0 flex-1 flex-col items-center justify-end rounded-[1.25rem] p-2 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)] ${p.tone}`}
            style={{ height: p.h, transformOrigin: "bottom", animationDelay: `${i * 70}ms` }}
          >
            <span className="text-xs font-semibold max-sm:rotate-180 max-sm:[writing-mode:vertical-rl] sm:self-start sm:text-sm sm:p-1">{p.name}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-[1.25rem] bg-white px-5 py-4 text-center text-sm font-semibold shadow-[0_12px_28px_-18px_rgba(0,0,0,0.3)]">
        One unified capability
      </div>
    </div>
  );
}

function ReflexVisual() {
  const steps = [
    { icon: Hand, label: "Stop & Ask" },
    { icon: SearchCheck, label: "Verify Before You Act" },
    { icon: Scale, label: "Statutory Recourse" },
  ];
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-[0_8px_20px_-12px_rgba(0,0,0,0.25)]">
        <ShieldAlert aria-hidden="true" className="h-4 w-4 text-[#ED1654]" />
        Suspicious request received
      </div>
      <ol className="relative space-y-3">
        <span aria-hidden="true" className="absolute bottom-8 left-[2.15rem] top-8 w-px bg-black/15" />
        {steps.map(({ icon: Icon, label }, i) => (
          <li
            key={label}
            className="rise-in relative flex items-center gap-3 rounded-[1.25rem] bg-white p-3 pr-4 lg:gap-4 lg:pr-5 shadow-[0_16px_32px_-22px_rgba(0,0,0,0.35)]"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${i === 2 ? "bg-[#A8FF24]" : "bg-black text-white"}`}>
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <span className="font-semibold">{label}</span>
            <span className="tabular ml-auto hidden shrink-0 text-xs text-[#A3A3A3] lg:inline">Reflex {i + 1}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function CasesVisual() {
  const cases = ["Market collapses", "Rogue losses", "Synthetic voice scams", "Predatory debt traps"];
  return (
    <div className="relative flex h-full items-center justify-center">
      <div className="relative h-[17rem] w-full max-w-sm">
        {cases.map((c, i) => (
          <div
            key={c}
            className="rise-in absolute inset-x-0 rounded-[1.25rem] bg-white p-5 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.4)]"
            style={{
              top: `${i * 3.6}rem`,
              transform: `rotate(${[-3, 2, -1.5, 1][i]}deg)`,
              animationDelay: `${i * 110}ms`,
              zIndex: i,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#737373]">Case file {String(i + 1).padStart(2, "0")}</span>
              <span className={`h-2.5 w-2.5 rounded-full ${i % 2 ? "bg-[#A8FF24]" : "bg-[#ED1654]"}`} />
            </div>
            <p className="mt-1 font-semibold">{c}</p>
            {i === cases.length - 1 && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F3] px-3 py-1 text-xs font-medium">
                <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#ED1654]" />
                Deconstructed before risk arrives
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const ITEMS = [
  {
    tag: "Grounded in real realities",
    title: "Practitioner-crafted curricula",
    text: "Designed around actual economic shifts, digital payment realities, and modern cyber risk vectors.",
    visual: CurriculaVisual,
    bg: "bg-[#F1F1EF]",
  },
  {
    tag: "Comprehensive ecosystem",
    title: "Integrated 5-pillar protection",
    text: "Combining Financial, Digital, AI, Cyber, and Legal literacy into a single unified capability built for modern life.",
    visual: PillarsVisual,
    bg: "bg-[#FCE4EC]",
  },
  {
    tag: "Actionable defence",
    title: "Reflex-driven pedagogy",
    text: "Instilling automated behavioural reflexes: Stop & Ask, Verify Before You Act, and Statutory Recourse.",
    visual: ReflexVisual,
    bg: "bg-[#EEFCD9]",
  },
  {
    tag: "Empirical risk autopsies",
    title: "Reconstructed case studies",
    text: "Deconstructing market collapses, rogue losses, synthetic voice scams, and predatory debt traps to inoculate capital before risk arrives.",
    visual: CasesVisual,
    bg: "bg-[#F1F1EF]",
  },
];

const AUTO_MS = 2000;

// Auto-advance only on large screens, where the stage sits beside the list.
// On phones the items are an accordion and switching by itself would shift the page.
function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(min-width: 1024px)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );
}

export default function WhyUs() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const Visual = ITEMS[active].visual;
  const running = isDesktop && inView && !paused;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % ITEMS.length), AUTO_MS);
    return () => clearTimeout(timer);
  }, [running, active]);

  return (
    <section ref={sectionRef} id="why-us" aria-labelledby="why-heading" className="w-full pb-12 pt-6 text-black sm:pb-16 sm:pt-8">
      <div className="d-container">
        <div className="d-panel px-4 py-10 sm:px-8 sm:py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <AnimateOnScroll animation="fade-up">
              <span className="d-label">The Derivion advantage</span>
              <h2 id="why-heading" className="type-display mt-4 text-[2.25rem] sm:text-5xl">Why choose Derivion?</h2>
            </AnimateOnScroll>
            <AnimateOnScroll animation="fade-up" delay={100}>
              <Link href="/about" className="d-btn d-btn-outline">See all details</Link>
            </AnimateOnScroll>
          </div>

          <div
            className="mt-10 hidden gap-8 lg:grid lg:grid-cols-12"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
            }}
          >
            {/* Selector */}
            <ul className="space-y-2 lg:col-span-5">
              {ITEMS.map((item, i) => {
                const isActive = active === i;
                return (
                  <AnimateOnScroll as="li" key={item.title} animation="fade-up" delay={i * 100}>
                    <div className={`rounded-[1.5rem] transition-colors duration-300 ${isActive ? "bg-[#F5F5F3]" : "hover:bg-[#FAFAF9]"}`}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-expanded={isActive}
                        aria-controls={`why-panel-${i}`}
                        className="flex w-full items-start gap-4 rounded-[1.5rem] p-5 text-left"
                      >
                        <span aria-hidden="true" className="relative mt-1 h-10 w-1 shrink-0 overflow-hidden rounded-full bg-[#E5E5E5]">
                          {isActive && (
                            <span
                              key={`${active}-${isDesktop && inView}`}
                              className={`absolute inset-0 rounded-full bg-[#ED1654] ${isDesktop && inView ? "why-progress" : ""}`}
                              style={{ animationDuration: `${AUTO_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                            />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-medium text-[#737373]">{item.tag}</span>
                          <span className={`type-heading mt-1 block text-xl sm:text-2xl ${isActive ? "text-black" : "text-[#737373]"}`}>
                            {item.title}
                          </span>
                        </span>
                      </button>
                      <div id={`why-panel-${i}`} hidden={!isActive} className="px-5 pb-5 pl-[2.75rem]">
                        <p className="text-[0.9375rem] leading-relaxed text-[#525252]">{item.text}</p>
                      </div>
                    </div>
                  </AnimateOnScroll>
                );
              })}
            </ul>

            {/* Stage */}
            <AnimateOnScroll animation="fade-up" delay={150} className="lg:col-span-7">
              <div key={active} className={`h-full min-h-[30rem] rounded-[2rem] p-10 transition-colors duration-500 ${ITEMS[active].bg}`}>
                <Visual />
              </div>
            </AnimateOnScroll>
          </div>

          <MobileCarousel />
        </div>
      </div>
    </section>
  );
}

/* Phones and tablets: a swipeable row of cards, one reason per card. */
function MobileCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  const cardAt = (i: number) => trackRef.current?.children[i] as HTMLElement | undefined;

  const goTo = (i: number) => {
    const track = trackRef.current;
    const card = cardAt(i);
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: "smooth" });
  };

  const onScroll = () => {
    const track = trackRef.current;
    const first = cardAt(0);
    const second = cardAt(1);
    if (!track || !first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    const i = Math.round(track.scrollLeft / step);
    setCurrent(Math.max(0, Math.min(ITEMS.length - 1, i)));
  };

  return (
    <div className="mt-8 lg:hidden" role="region" aria-roledescription="carousel" aria-label="Why choose Derivion">
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 sm:-mx-8 sm:scroll-px-8 sm:px-8"
      >
        {ITEMS.map((item, i) => {
          const ItemVisual = item.visual;
          return (
            <li
              key={item.title}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${ITEMS.length}: ${item.title}`}
              className="flex w-[86%] max-w-[26rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] bg-[#F5F5F3]"
            >
              <div className={`h-[22rem] overflow-hidden p-5 ${item.bg}`}>
                <ItemVisual />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-medium text-[#737373]">
                  <span className="tabular mr-2 text-[#ED1654]">0{i + 1}</span>
                  {item.tag}
                </span>
                <h3 className="type-heading mt-2 text-xl">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#525252]">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" aria-hidden="true">
          {ITEMS.map((item, i) => (
            <span
              key={item.title}
              className={`h-1.5 rounded-full transition-all duration-300 ${current === i ? "w-6 bg-black" : "w-1.5 bg-[#D9D9D9]"}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            aria-label="Previous reason"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F5F3] text-black transition-colors hover:bg-black hover:text-white disabled:opacity-40 disabled:hover:bg-[#F5F5F3] disabled:hover:text-black"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === ITEMS.length - 1}
            aria-label="Next reason"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-[#ED1654] disabled:opacity-40 disabled:hover:bg-black"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {current + 1} of {ITEMS.length}: {ITEMS[current].title}
      </p>
    </div>
  );
}
