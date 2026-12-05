import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";

export default function OurAlumni() {
  const alumniData = [
    {
      name: "Sudhanshu Dhankar",
      role: "Analyst",
      company: "HSBC",
      companyLogo: "/Home/sudhanshu%20(2).png",
      batch: "Batch of 2025",
      photo: "/Home/sudhanshu%20(2).png",
      quote:
        '“I already had a strong academic base, but Derivion changed the difference between knowing theory and acting with discipline. The programme helped me connect market logic, risk awareness, and practical decision-making in a way that became immediately valuable in interviews and my finance role.”',
    },
    {
      name: "Nishant Dagar",
      role: "Funded Trader",
      company: "",
      companyLogo: "/Home/nishant%20(2).png",
      photo: "/Home/nishant%20(2).png",
      quote:
        '“The real shift was in my thinking. I stopped treating markets like theory and started approaching them with structure, risk control, and verification. That mindset sharpened my portfolio decisions and gave me a stronger story in front of hiring managers.”',
    },
    {
      name: "Aaryan Chakraborty",
      role: "Finance Analyst",
      company: "ZWC",
      companyLogo: "/Home/aaryan.png",
      photo: "/Home/aaryan.png",
      quote:
        '“Derivion gave me the clarity and practical framework I needed to move from curiosity to confidence. The combination of structured learning, market context, and mentor guidance helped me build a much sharper foundation for my career path.”',
    },
    {
      name: "Sonia Poria",
      role: "Financial Analyst",
      company: "ZWC",
      companyLogo: "/Home/sonia.png",
      photo: "/Home/sonia.png",
      quote:
        '“ISFT’s ACFT provided me with the necessary knowledge, skills and mentorship to begin my journey as a professional trader.”',
    },
  ];

  return (
    <section id="alumni" aria-labelledby="alumni-heading" className="w-full py-6 sm:py-8">
      <div className="d-container">
        <div className="d-panel px-4 py-10 sm:px-8 sm:py-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <AnimateOnScroll animation="fade-up" className="lg:col-span-6">
              <span className="d-label">Proven network</span>
              <h2 id="alumni-heading" className="type-display mt-4 text-[2.25rem] sm:text-5xl">Strong alumni base</h2>
            </AnimateOnScroll>
            <AnimateOnScroll animation="fade-up" delay={100} className="lg:col-span-6">
              <p className="text-[0.9375rem] leading-relaxed text-[#525252]">
                Derivion is building a growing network of market professionals, analysts, and traders who have taken their learning into real-world environments. From financial institutions to funded trading firms, our alumni carry forward the discipline, market insight, and practical thinking developed throughout their Derivion journey.
              </p>
            </AnimateOnScroll>
          </div>

          <ul className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {alumniData.map((alumnus, i) => (
              <AnimateOnScroll
                as="li"
                key={alumnus.name}
                animation="fade-up"
                delay={i * 100}
                className="w-[85%] shrink-0 snap-start sm:w-auto"
              >
                <figure className="flex h-full flex-col rounded-[1.5rem] bg-[#F5F5F3] p-6 transition-colors duration-300 hover:bg-[#FCE7EE]">
                  <span className="flex items-center justify-between">
                    <Quote aria-hidden="true" className="h-6 w-6 fill-[#ED1654] text-[#ED1654]" />
                    {alumnus.batch ? <span className="text-xs font-medium text-[#737373]">{alumnus.batch}</span> : null}
                  </span>
                  <blockquote className="mt-5 text-[0.9375rem] leading-relaxed text-[#262626]">
                    {alumnus.quote}
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 pt-8">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#E4E4E2] ring-2 ring-white">
                      <Image src={alumnus.photo} alt="" fill sizes="48px" className="object-cover object-top" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold leading-tight">{alumnus.name}</span>
                      <span className="mt-0.5 block text-sm text-[#737373]">
                        {alumnus.role}
                        {alumnus.company ? `, ${alumnus.company}` : ""}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </AnimateOnScroll>
            ))}
          </ul>

          <AnimateOnScroll animation="fade-up" delay={200} className="mt-8 flex justify-center">
            <Link href="/about" className="group inline-flex items-center gap-3 text-sm font-semibold">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-colors group-hover:bg-[#ED1654]">
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </span>
              Explore network
            </Link>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
