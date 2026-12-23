import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Quote, X } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";
import PageHeader, { Panel, SectionHeading } from "@/app/components/PageHeader";
import { BreadcrumbJsonLd } from "@/app/components/JsonLd";
import { createPageMetadata } from "@/app/lib/seo";
import { CORE_PROGRAMME_COUNT, PROGRAMMES } from "@/app/data/programmes";

export const metadata = createPageMetadata(
  "About Us — Financial Literacy & Trading Education",
  "Learn how Derivion teaches financial literacy, digital payment safety, AI and deepfake awareness, financial markets and risk management to children, teenagers and adults.",
  "/about",
  null,
);

export default function AboutUsPage() {
  const programmeCount = CORE_PROGRAMME_COUNT;
  const programmeCategoryCount = new Set(
    PROGRAMMES.map((programme) => programme.category),
  ).size;

  const pillars = [
    {
      title: "Practitioner-crafted curricula",
      subtitle: "Grounded in real realities",
      description:
        "Every curriculum at Derivion is designed around actual market mechanics, payment infrastructure shifts, and contemporary risk vectors rather than abstract, decades-old theory.",
    },
    {
      title: "Developmental calibration",
      subtitle: "Aligned to life stages",
      description:
        "We calibrate cognitive complexity to learner maturity: concrete, visible money concepts for young children; independent wallet hygiene for teenagers; and capital defense and legal recourse for adults.",
    },
    {
      title: "Reflex-first pedagogy",
      subtitle: "Automated defensive habits",
      description:
        "Information alone does not protect capital under emotional pressure. Derivion conditions automated reflexes—Stop & Ask, Verify Before You Act, and Statutory Recourse—that deploy instinctively.",
    },
    {
      title: "Reconstructed case studies",
      subtitle: "Empirical risk autopsies",
      description:
        "By dissecting real market failures, rogue trading collapses, dark patterns, and synthetic voice scams, learners understand the mechanics of deception before experiencing risk firsthand.",
    },
  ];

  const disciplines = [
    {
      name: "Financial Economics & Markets",
      role: "Curriculum Stream",
      bio: "Focusing on cashflow fundamentals, saving psychology, credit mathematics, asset classes, and macroeconomic liquidity.",
      image: "/Home/about-1.png",
    },
    {
      name: "Digital Payment Systems & Hygiene",
      role: "Curriculum Stream",
      bio: "Unpacking the money that leaves through screens: UPI AutoPay, dark patterns, Buy Now Pay Later (BNPL), and app subscription creep.",
      image: "/Home/about-2.png",
    },
    {
      name: "AI & Synthetic Media Verification",
      role: "Curriculum Stream",
      bio: "Tackling cloned audio, deepfakes, AI-generated fraud schemes, and independent multi-channel verification protocols.",
      image: "/Home/about-3.png",
    },
    {
      name: "Cyber Defence & Statutory Recourse",
      role: "Curriculum Stream",
      bio: "Equipping learners with credential protection, emergency response protocols, and statutory dispute escalation via Ombudsman channels.",
      image: "/Home/about-4.png",
    },
  ];

  const leaders = [
    { name: "Ratender Dhull", role: "Founder", image: "/isft/ratender.jpg" },
    { name: "Tapojit Chakraborty", role: "Chief Advisor", image: "/isft/tapojit.jpg" },
    { name: "Dr. Tushar K. Nath", role: "Chief Academic Advisor", image: "/isft/tushar.jpg" },
    { name: "Neil Crammond", role: "Mentor", image: "/isft/neil.jpg" },
    { name: "Dr. Jayant Sonwalkar", role: "Academic & University Engagement Advisor", image: "/isft/jayant.jpg" },
    { name: "Prof. KK Dash", role: "Academia-Industry-Administration Engagement", image: "/isft/kkdash.jpg" },
  ];

  const conventional = [
    "Focuses on theoretical formulas while ignoring modern screen-based spending.",
    "Overlooks AI-generated deepfakes, synthetic voice clones, and algorithmic scams.",
    "Treats financial literacy in isolation from cybersecurity and legal rights.",
    "Relies on passive memorisation with zero instinctive habit reinforcement.",
  ];

  const framework = [
    "Tackles UPI AutoPay, dark patterns, and Buy Now Pay Later mechanics directly.",
    "Teaches multi-channel verification against synthetic voice, video, and social lures.",
    "Integrates financial prudence with cybersecurity hygiene and statutory legal recourse.",
    "Conditions automatic behavioural reflexes: Stop & Ask, Verify, and Recourse.",
  ];

  const highlights = [
    { label: "Structured programmes", value: `${programmeCount} Programmes` },
    { label: "Key literacies", value: "5 Core Pillars" },
    { label: "Programme categories", value: String(programmeCategoryCount) },
    { label: "Target age spectrum", value: "9 to 18+ Years" },
  ];

  const [founder, ...panel] = leaders;

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F1EF] text-black">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", pathname: "/" },
          { name: "About Derivion", pathname: "/about" },
        ]}
      />
      <Navbar />

      <main id="main-content" className="flex-1 pb-6 sm:pb-8">
        <PageHeader
          crumbs={[{ name: "Home", href: "/" }, { name: "About Us" }]}
          label="About Derivion"
          title="Empowering minds for modern"
          muted="markets & digital systems"
          description="Derivion is an educational institution dedicated to building practical capability across financial literacy, digital payment systems, AI awareness, and risk management. We believe that true financial resilience is rooted in instincts developed before vulnerability arrives."
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/programs" className="d-btn d-btn-primary">Explore our programmes</Link>
            <Link href="/contact" className="d-btn d-btn-outline">Get in touch</Link>
          </div>
        </PageHeader>

        {/* ─── Media banner with floating stats ─── */}
        <div className="d-container">
          <AnimateOnScroll animation="fade-up" duration={700}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-[#E8E8E6] sm:aspect-[16/9] sm:rounded-[2.5rem] lg:aspect-[16/7]">
              <Image
                src="/Home/about-us-pic.png"
                alt="Derivion Learning Environment"
                fill
                sizes="(max-width: 1440px) 100vw, 1392px"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

              <ul className="d-glass absolute left-4 right-4 top-4 grid grid-cols-3 divide-x divide-black/10 rounded-[1.5rem] p-3 sm:left-auto sm:right-8 sm:top-8 sm:w-[24rem] sm:p-4">
                {[
                  { value: String(programmeCount), label: "Core programmes" },
                  { value: "5", label: "Key literacies" },
                  { value: "100%", label: "Practitioner focus" },
                ].map((stat) => (
                  <li key={stat.label} className="px-2 text-center sm:px-3">
                    <span className="type-heading tabular block text-2xl sm:text-3xl">{stat.value}</span>
                    <span className="mt-1 block text-[11px] font-medium leading-tight text-[#525252] sm:text-xs">{stat.label}</span>
                  </li>
                ))}
              </ul>

              <div className="absolute inset-x-4 bottom-4 flex flex-col items-start gap-4 text-white sm:inset-x-8 sm:bottom-8 md:flex-row md:items-end md:justify-between">
                <div className="max-w-xl">
                  <span className="inline-flex rounded-full bg-[#A8FF24] px-3 py-1 text-xs font-semibold text-black">
                    The Derivion environment
                  </span>
                  <h2 className="type-heading mt-3 text-xl leading-snug sm:text-[1.75rem]">
                    Designed for active inquiry, real-world case deconstruction, and structured habit formation.
                  </h2>
                </div>
                <span className="d-glass shrink-0 rounded-full px-4 py-2 text-xs font-semibold text-black">
                  Hybrid learning • Case-based
                </span>
              </div>
            </div>
          </AnimateOnScroll>
        </div>

        <div className="mt-4 sm:mt-6">
          {/* ─── The Derivion Thesis ─── */}
          <Panel labelledBy="thesis-heading">
            <AnimateOnScroll animation="fade-up">
              <SectionHeading
                id="thesis-heading"
                label="The foundational imperative"
                title="Why conventional education leaves learners"
                muted="vulnerable"
                description="Traditional curricula teach arithmetic and theoretical banking while ignoring the realities of instant digital payments, synthetic screens, and aggressive behavioural manipulation."
              />
            </AnimateOnScroll>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <AnimateOnScroll animation="fade-up" className="d-tile p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-5">
                  <h3 className="type-heading text-xl">Conventional model</h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#525252]">Theoretical only</span>
                </div>
                <ul className="mt-6 space-y-4">
                  {conventional.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-[#525252]">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#737373]">
                        <X aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-up" delay={150} className="relative overflow-hidden rounded-[1.5rem] bg-black p-6 text-white sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#ED1654]/30 blur-3xl" />
                <div className="relative flex items-center justify-between gap-4 border-b border-white/15 pb-5">
                  <h3 className="type-heading text-xl">The Derivion framework</h3>
                  <span className="rounded-full bg-[#A8FF24] px-3 py-1 text-xs font-semibold text-black">Practical standard</span>
                </div>
                <ul className="relative mt-6 space-y-4">
                  {framework.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-white/90">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A8FF24] text-black">
                        <Check aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AnimateOnScroll>
            </div>
          </Panel>

          {/* ─── Four pillars ─── */}
          <Panel id="pillars" labelledBy="pillars-heading">
            <AnimateOnScroll animation="fade-up">
              <SectionHeading id="pillars-heading" label="Foundational DNA" title="Our four" muted="pillars" />
            </AnimateOnScroll>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((pillar, idx) => (
                <AnimateOnScroll
                  as="li"
                  key={pillar.title}
                  animation="fade-up"
                  delay={idx * 100}
                  className="group flex flex-col rounded-[1.75rem] border border-[#ECECEC] bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgba(0,0,0,0.3)]"
                >
                  <span className="type-display tabular text-5xl text-[#D9D9D9] transition-colors group-hover:text-[#ED1654]">
                    0{idx + 1}
                  </span>
                  <h3 className="type-heading mt-8 text-xl">{pillar.title}</h3>
                  <p className="mt-1 text-sm font-medium text-[#C20F42]">{pillar.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#737373]">{pillar.description}</p>
                </AnimateOnScroll>
              ))}
            </ul>
          </Panel>

          {/* ─── Leadership panel ─── */}
          <Panel id="leadership" labelledBy="leadership-heading">
            <AnimateOnScroll animation="fade-up">
              <SectionHeading
                id="leadership-heading"
                label="The people behind Derivion"
                title="Leadership"
                muted="panel"
                description="Guided by founders, academics and market professionals with real-world experience."
              />
            </AnimateOnScroll>

            <div className="mt-10 grid gap-4 lg:grid-cols-12">
              <AnimateOnScroll animation="fade-up" className="lg:col-span-5">
                <figure className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[#D6124B] p-6 text-white sm:p-8">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
                  <div className="relative aspect-square w-full max-w-[16rem] overflow-hidden rounded-[1.5rem] bg-white/20">
                    <Image src={founder.image} alt={founder.name} fill sizes="256px" quality={100} className="object-cover object-top" />
                  </div>
                  <figcaption className="relative mt-auto pt-8">
                    <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{founder.role}</span>
                    <h3 className="type-heading mt-3 text-3xl">{founder.name}</h3>
                    <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-white/85">
                      Leading the vision and direction of the institution, alongside an advisory panel of academics and market professionals.
                    </p>
                  </figcaption>
                </figure>
              </AnimateOnScroll>

              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-3">
                {panel.map((p, i) => (
                  <AnimateOnScroll
                    as="li"
                    key={p.name}
                    animation="fade-up"
                    delay={(i % 3) * 100}
                    className="flex flex-col rounded-[1.5rem] border border-[#ECECEC] bg-white p-2.5"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-[1.1rem] bg-[#F5F5F3]">
                      <Image src={p.image} alt={p.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px" quality={100} className="object-cover object-top" />
                    </div>
                    <div className="px-2 pb-2 pt-4">
                      <h3 className="text-[0.9375rem] font-semibold leading-tight">{p.name}</h3>
                      <p className="mt-1 text-xs leading-snug text-[#737373]">{p.role}</p>
                    </div>
                  </AnimateOnScroll>
                ))}
              </ul>
            </div>
          </Panel>

          {/* ─── Disciplines ─── */}
          <Panel id="disciplines" labelledBy="disciplines-heading">
            <AnimateOnScroll animation="fade-up">
              <SectionHeading
                id="disciplines-heading"
                label="Curricular disciplines"
                title="Integrated areas of"
                muted="expertise"
                description="Derivion synthesises economics, technology, and consumer law into an actionable learning continuum."
              />
            </AnimateOnScroll>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {disciplines.map((item, i) => (
                <AnimateOnScroll
                  as="li"
                  key={item.name}
                  animation="fade-up"
                  delay={(i % 4) * 100}
                  className="group flex flex-col rounded-[1.75rem] border border-[#ECECEC] bg-white p-2.5"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.25rem] bg-[#F5F5F3]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="d-glass absolute left-3 top-3 rounded-full px-3 py-1.5 text-xs font-semibold text-black">
                      {item.role}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                    <h3 className="type-heading text-lg leading-snug">{item.name}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#737373]">{item.bio}</p>
                    <p className="mt-auto pt-5 text-xs font-medium text-[#525252]">Derivion Academic Council</p>
                  </div>
                </AnimateOnScroll>
              ))}
            </ul>
          </Panel>

          {/* ─── Educational statement ─── */}
          <section aria-labelledby="mission-heading" className="w-full py-2 sm:py-3">
            <div className="d-container">
              <AnimateOnScroll animation="fade-up" className="relative grid gap-10 overflow-hidden rounded-[2rem] bg-black px-5 py-10 text-white sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:grid-cols-12 lg:items-center">
                <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#ED1654]/25 blur-3xl" />
                <div className="relative lg:col-span-8">
                  <Quote aria-hidden="true" className="h-10 w-10 text-[#A8FF24]" />
                  <h2 id="mission-heading" className="type-heading mt-6 text-[1.5rem] leading-[1.3] sm:text-[2.25rem]">
                    &ldquo;Modern financial education must not be confined to theoretical textbooks. In an era of instant digital payments, synthetic algorithms, and complex debt structures, learning must instill clear, actionable instincts.&rdquo;
                  </h2>
                  <p className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/70">
                    <span className="rounded-full bg-[#ED1654] px-3 py-1 text-xs font-semibold text-white">Derivion</span>
                    Educational mission &amp; purpose
                  </p>
                </div>

                <div className="relative rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6 lg:col-span-4">
                  <p className="text-sm font-semibold text-[#A8FF24]">Programme highlights</p>
                  <dl className="mt-4 divide-y divide-white/10">
                    {highlights.map((h) => (
                      <div key={h.label} className="flex items-center justify-between gap-4 py-3 text-sm">
                        <dt className="text-white/70">{h.label}</dt>
                        <dd className="tabular font-semibold">{h.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </AnimateOnScroll>
            </div>
          </section>

          {/* ─── Bottom CTA ─── */}
          <Panel labelledBy="about-cta-heading">
            <AnimateOnScroll animation="fade-up" className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="d-label">Next step</span>
                <h2 id="about-cta-heading" className="type-display mt-4 text-[2rem] sm:text-5xl">
                  Experience the <span className="text-[#A3A3A3]">Derivion difference</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525252]">
                  Connect with our team to learn more about upcoming cohorts and workshops.
                </p>
              </div>
              <Link href="/contact" className="group inline-flex items-center gap-3 self-start text-sm font-semibold lg:self-auto">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition-colors group-hover:bg-[#ED1654]">
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                </span>
                Get in touch
              </Link>
            </AnimateOnScroll>
          </Panel>
        </div>
      </main>

      <Footer />
    </div>
  );
}
