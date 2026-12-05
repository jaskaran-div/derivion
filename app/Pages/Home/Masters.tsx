import Image from "next/image";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";

function LinkedinGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M19 0h-14C2.239 0 0 2.239 0 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5zM7.12 20H3.56V9h3.56v11zM5.34 7.5a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM20 20h-3.56v-5.36c0-1.28-.02-2.93-1.79-2.93-1.79 0-2.06 1.4-2.06 2.84V20H9.03V9h3.42v1.5h.05c.48-.86 1.64-1.77 3.37-1.77 3.6 0 4.27 2.37 4.27 5.45V20z" />
    </svg>
  );
}

export default function Masters() {
  const cards = [
    {
      id: 1,
      name: "Neil Crammond",
      title: "Programme Curator - Head Trainer",
      image: "https://isftglobal.com/wp-content/uploads/2026/11/neil.png",
      link: "https://www.linkedin.com/in/neil-crammond-54b98116/",
    },
    {
      id: 2,
      name: "Peter Glancy",
      title: "Tutor",
      image: "https://isftglobal.com/wp-content/uploads/2026/11/peter-transparent.png",
      link: "https://www.linkedin.com/in/peterglancy/",
    },
    {
      id: 3,
      name: "Tony Andrews",
      title: "Tutor",
      image: "https://isftglobal.com/wp-content/uploads/2026/11/tony.png",
      link: "https://www.linkedin.com/in/tony-andrews-299020228/",
    },
    {
      id: 4,
      name: "Ratender Dhull",
      title: "Tutor",
      image: "https://isftglobal.com/wp-content/uploads/2026/03/Ratender-Dull-150x150-1.webp",
      link: "https://www.linkedin.com/in/ratender-dhull/",
    },
    {
      id: 5,
      name: "Varun Kumar Patel",
      title: "Tutor",
      image: "https://isftglobal.com/wp-content/uploads/2026/11/Varunkumar-Patel.png",
      link: "https://www.linkedin.com/in/vaarunkumar-patel-2b729859/",
    },
  ];

  return (
    <section id="disciplines" aria-labelledby="mentors-heading" className="w-full py-6 text-black sm:py-8">
      <div className="d-container"><div className="d-panel px-4 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <AnimateOnScroll animation="fade-up" className="lg:col-span-6">
            <span className="d-label">The people behind the learning</span>
            <h2 id="mentors-heading" className="type-display mt-4 text-[2.25rem] sm:text-5xl">Meet our mentors</h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={100} className="lg:col-span-5 lg:col-start-8"><p className="max-w-[60ch] text-[0.9375rem] leading-relaxed text-[#525252]">
            Our mentors bring together practical experience in finance,
            digital systems, AI literacy and cyber awareness, helping
            learners build confidence, critical thinking and responsible
            decision-making.
          </p></AnimateOnScroll>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {cards.map((card, i) => (
            <AnimateOnScroll as="li" key={card.id} animation="fade-up" delay={i * 100}>
              <a
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[1.75rem] bg-[#F5F5F3] p-2 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgba(0,0,0,0.3)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-[#F2F2F0] to-[#E4E4E2]">
                  <Image
                    src={card.image}
                    alt={`${card.name}, ${card.title}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="d-glass absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full text-black transition-colors group-hover:bg-[#ED1654] group-hover:text-white">
                    <LinkedinGlyph />
                    <span className="sr-only">{card.name} on LinkedIn (opens in a new tab)</span>
                  </span>
                </div>
                <div className="px-2.5 pb-2 pt-4">
                  <span className="block font-semibold leading-tight">{card.name}</span>
                  <span className="mt-1 block text-sm leading-snug text-[#737373]">{card.title}</span>
                </div>
              </a>
            </AnimateOnScroll>
          ))}
        </ul>
      </div></div>
    </section>
  );
}
