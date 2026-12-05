"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { EXCELLENCE_PROGRAMMES } from "@/app/data/excellence-programmes";
import { SERIES_PROGRAMMES } from "@/app/data/series-programmes";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Nested structure for Programmes -> Categories -> Sub-Programmes
  const programmesData: {
    category: string;
    subItems: { name: string; href: string; comingSoon?: boolean }[];
  }[] = [
    {
      category: "Young Learners",
      subItems: [
        { name: "Sprout Literacy (Young Learners 9–11)", href: "/programs/sprout-literacy" },
        { name: "Bloom Literacy (Young Learners 11–14)", href: "/programs/bloom-literacy" },
      ],
    },
    {
      category: "Adult Learners",
      subItems: [
        { name: "Harvest Literacy (Adult Learners 18+)", href: "/programs/harvest-literacy" },
      ],
    },
    {
      category: "ISFT Awards",
      subItems: [
        {
          name: "ISFT Award in Introduction to Financial Trading",
          href: "/programs/isft-award-in-introduction-to-financial-trading",
        },
        // Coming soon: listed below the live awards and not linked yet.
        {
          name: "ISFT Award in Applied Financial Markets Trading",
          href: "/programs/isft-award-in-applied-financial-markets-trading",
          comingSoon: true,
        },
        {
          name: "ISFT Award in Introduction to Financial Markets",
          href: "/programs/isft-award-in-introduction-to-financial-markets",
          comingSoon: true,
        },
        // Hidden for now: these ISFT awards are not on sale yet. Uncomment to restore.
        // {
        //   name: "ISFT Award in Introduction to Futures Trading",
        //   href: "/programs/isft-award-in-introduction-to-futures-trading",
        // },
        // {
        //   name: "ISFT Award in Introduction to Risk Management",
        //   href: "/programs/isft-award-in-introduction-to-risk-management",
        // },
        // {
        //   name: "ISFT Award in Introduction to Trading Government Bonds",
        //   href: "/programs/isft-award-in-introduction-to-trading-government-bonds",
        // },
        // {
        //   name: "ISFT Certificate in Introduction to Technical Analysis in Trading",
        //   href: "/programs/isft-certificate-in-introduction-to-technical-analysis-in-trading",
        // },
        // {
        //   name: "ISFT Award in Introduction to Behavioural Psychology in Trading",
        //   href: "/programs/isft-award-in-introduction-to-behavioural-psychology-in-trading",
        // },
      ],
    },
    {
      category: "ISFT Series",
      subItems: SERIES_PROGRAMMES.map((programme) => ({
        name: programme.title,
        href: `/programs/${programme.slug}`,
      })),
    },
    {
      category: "ISFT Excellence",
      // Excellence programmes link straight to their isftglobal.com page.
      subItems: EXCELLENCE_PROGRAMMES.map((programme) => ({
        name: programme.title,
        href: programme.enrollUrl ?? "/programs",
      })),
    },
  ];


  const isProgrammesActive = pathname.startsWith("/programs");

  const links = [
    { name: "Home", href: "/", active: pathname === "/" },
    { name: "About", href: "/about", active: pathname === "/about" },
    { name: "Partners", href: "/partners", active: pathname === "/partners" },
  ];
  const isContactActive = pathname === "/contact";

  // Close menus when the route changes (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setPanelOpen(false);
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    if (!panelOpen && !mobileMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPanelOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panelOpen, mobileMenuOpen]);

  const openPanel = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setPanelOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setPanelOpen(false), 120);
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors ${
      active ? "bg-[#F2F2F0] text-black" : "text-[#525252] hover:text-black"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full pt-3 sm:pt-4">
      <div className="d-container">
      <nav aria-label="Primary" className="relative flex h-16 items-center justify-between gap-6 rounded-full border border-white/80 bg-white/85 pl-6 pr-2.5 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.18)] backdrop-blur-xl">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Derivion home">
          <Image
            src="/Home/derivion-logo.png"
            alt="Derivion"
            width={160}
            height={39}
            className="h-6 w-auto sm:h-7"
            priority
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          <li>
            <Link href="/" aria-current={links[0].active ? "page" : undefined} className={navLinkClass(links[0].active)}>
              Home
            </Link>
          </li>
          <li onMouseEnter={openPanel} onMouseLeave={scheduleClose}>
            <button
              type="button"
              aria-expanded={panelOpen}
              aria-controls="programmes-panel"
              onClick={() => setPanelOpen((open) => !open)}
              className={`${navLinkClass(isProgrammesActive || panelOpen)} gap-1.5`}
            >
              Programmes
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-200 ${panelOpen ? "rotate-180" : ""}`}
              />
            </button>
          </li>
          {links.slice(1).map((link) => (
            <li key={link.href}>
              <Link href={link.href} aria-current={link.active ? "page" : undefined} className={navLinkClass(link.active)}>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            aria-current={isContactActive ? "page" : undefined}
            className="d-btn d-btn-primary hidden !min-h-11 !px-6 !text-sm sm:inline-flex"
          >
            Contact us
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-black hover:bg-[#F4F4F4] md:hidden"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      </div>

      {/* Desktop programmes panel: every category visible at once */}
      <div
        id="programmes-panel"
        ref={panelRef}
        hidden={!panelOpen}
        onMouseEnter={openPanel}
        onMouseLeave={scheduleClose}
        className="absolute inset-x-0 top-full hidden pt-3 md:block"
      >
        <div className="d-container">
        <div className="grid grid-cols-12 gap-8 rounded-[2rem] border border-[#ECECEC] bg-white p-10 shadow-[0_32px_64px_-32px_rgba(0,0,0,0.3)]">
          <div className="col-span-3 border-r border-[#D9D9D9] pr-8">
            <p className="type-heading text-3xl text-black">Programmes</p>
            <p className="mt-3 text-sm leading-relaxed text-[#737373]">
              Practitioner-led learning for young learners, adults and aspiring traders.
            </p>
            <Link href="/programs" className="d-link mt-6 inline-block text-sm font-semibold text-[#C20F42]">
              Browse all programmes
            </Link>
          </div>
          <div className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-8">
            {programmesData.map((cat) => (
              <div key={cat.category}>
                <p className="text-xs font-semibold text-[#737373]">{cat.category}</p>
                <ul className="mt-3 space-y-1">
                  {cat.subItems.map((sub) => (
                    <li key={sub.href}>
                      {sub.comingSoon ? (
                        <span aria-disabled="true" className="block py-1.5 text-sm leading-snug text-[#A3A3A3]">
                          {sub.name}
                          <ComingSoonTag />
                        </span>
                      ) : (
                        <Link
                          href={sub.href}
                          {...(sub.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="group flex items-start gap-1 py-1.5 text-sm leading-snug text-black hover:text-[#C20F42]"
                        >
                          <span>{sub.name}</span>
                          {sub.href.startsWith("http") && (
                            <ArrowUpRight aria-label="(opens in a new tab)" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#737373] group-hover:text-[#C20F42]" />
                          )}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile primary"
          className="d-container mt-2 md:hidden"
        >
          <ul className="max-h-[calc(100dvh-6rem)] divide-y divide-[#ECECEC] overflow-y-auto overscroll-contain rounded-[1.75rem] border border-[#ECECEC] bg-white px-5 py-2 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.3)]">
            <li>
              <Link href="/" aria-current={links[0].active ? "page" : undefined} className="flex h-14 items-center text-lg font-medium">
                Home
              </Link>
            </li>
            <li className="py-2">
              <Link href="/programs" className="flex h-12 items-center text-lg font-medium">
                Programmes
              </Link>
              {programmesData.map((cat, idx) => (
                <div key={cat.category}>
                  <button
                    type="button"
                    onClick={() => setMobileCategoryOpen(mobileCategoryOpen === cat.category ? null : cat.category)}
                    aria-expanded={mobileCategoryOpen === cat.category}
                    aria-controls={`mobile-programmes-${idx}`}
                    className="flex h-11 w-full items-center justify-between pl-4 text-left text-[0.9375rem] text-[#525252]"
                  >
                    <span>{cat.category}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform ${mobileCategoryOpen === cat.category ? "rotate-180" : ""}`}
                    />
                  </button>
                  <ul
                    id={`mobile-programmes-${idx}`}
                    hidden={mobileCategoryOpen !== cat.category}
                    className="mb-2 ml-4 border-l border-[#D9D9D9] pl-4"
                  >
                    {cat.subItems.map((sub) => (
                      <li key={sub.href}>
                        {sub.comingSoon ? (
                          <span aria-disabled="true" className="block py-2.5 text-sm text-[#A3A3A3]">
                            {sub.name}
                            <ComingSoonTag />
                          </span>
                        ) : (
                          <Link
                            href={sub.href}
                            {...(sub.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2.5 text-sm text-black"
                          >
                            {sub.name}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </li>
            {links.slice(1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={link.active ? "page" : undefined}
                  className="flex h-14 items-center text-lg font-medium"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="py-4">
              <Link href="/contact" className="d-btn d-btn-primary w-full">
                Contact us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

function ComingSoonTag() {
  return (
    <span className="ml-2 inline-block rounded-full border border-[#D9D9D9] px-2 py-0.5 align-middle text-[11px] font-medium text-[#737373]">
      Coming soon
    </span>
  );
}
