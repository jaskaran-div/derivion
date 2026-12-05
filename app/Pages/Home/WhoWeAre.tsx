import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";
import { CORE_PROGRAMME_COUNT, PROGRAMMES } from "@/app/data/programmes";

export default function WhoWeAre() {
  const stats = [
    {
      value: String(CORE_PROGRAMME_COUNT),
      label: "Core programmes",
      text: "Practitioner-crafted education calibrated for young minds, teenagers, and adult decision-makers.",
    },
    {
      value: String(PROGRAMMES.length),
      label: "Programmes in the catalogue",
      text: "Young learners, adult learners, ISFT Awards, Series and Excellence.",
    },
    {
      value: "5",
      label: "Key literacies",
      text: "Financial, Digital, AI, Cyber, and Legal literacy in a single unified capability.",
    },
    {
      value: "5★",
      label: "Programme satisfaction",
      text: "Rated by the first Indian cohort of the ZISHI & ISFT by Derivion Trading Diploma.",
    },
  ];

  return (
    <section id="who-we-are" aria-labelledby="who-heading" className="w-full py-6 sm:py-8">
      <div className="d-container">
        <div className="d-panel px-4 py-10 sm:px-8 sm:py-12">
          <AnimateOnScroll animation="fade-up"><span className="d-label">Who we are</span></AnimateOnScroll>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <AnimateOnScroll animation="fade-up" delay={100} className="lg:col-span-9"><h2 id="who-heading" className="type-heading text-[1.75rem] leading-[1.18] sm:text-[2.5rem]">
              Derivion is a forward-looking educational institute{" "}
              <span className="text-[#A3A3A3]">
                empowering learners across financial literacy, digital systems, AI awareness, and risk intelligence.
              </span>
            </h2></AnimateOnScroll>
            <AnimateOnScroll animation="fade-up" delay={200} className="lg:col-span-3 lg:text-right">
              <Link href="/about" className="group inline-flex items-center gap-3 text-sm font-semibold">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-colors group-hover:bg-[#ED1654]">
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </span>
                About Derivion
              </Link>
            </AnimateOnScroll>
          </div>

          <div className="mt-10 grid gap-y-8 border-t border-[#ECECEC] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <AnimateOnScroll key={s.label} animation="fade-up" delay={i * 100} className={`sm:pr-8 ${i > 0 ? "lg:border-l lg:border-[#ECECEC] lg:pl-8" : ""} ${i % 2 === 1 ? "sm:border-l sm:border-[#ECECEC] sm:pl-8 lg:pl-8" : ""}`}>
                <p className="type-display tabular text-5xl">{s.value}</p>
                <p className="mt-4 text-sm font-semibold">{s.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#737373]">{s.text}</p>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
