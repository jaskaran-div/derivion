import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PROGRAMMES } from "@/app/data/programmes";

// Clean inline SVGs for Social Logos
function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export default function Footer() {
  const programmeLinks = [
    { name: "Sprout Literacy (Young Learners 9–11)", href: "/programs/sprout-literacy" },
    { name: "Bloom Literacy (Young Learners 11–14)", href: "/programs/bloom-literacy" },
    { name: "Harvest Literacy (Adult Learners 18+)", href: "/programs/harvest-literacy" },
    { name: "All Programmes Catalogue", href: "/programs" },
  ];

  const quickLinks = [
    { name: "All Programmes", href: "/programs" },
    { name: "About Derivion", href: "/about" },
    // { name: "Our Gallery", href: "/gallery" },
    { name: "Contact & Admissions", href: "/contact" },
    { name: "Core Learning Pillars", href: "/about#pillars" },
    { name: "Curricular Disciplines", href: "/about#disciplines" },
    { name: "Why Derivion", href: "/#why-us" },
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: LinkedinIcon, href: "https://www.linkedin.com/company/derivion-international/" },
    { name: "Instagram", icon: InstagramIcon, href: "https://www.instagram.com/isftglobal/" },
    { name: "YouTube", icon: YoutubeIcon, href: "https://www.youtube.com/@DerivionInternational" },
  ];

  const offices = [
    {
      city: "Gurugram, India",
      address: "Plot No 42, Phase IV, Sector 18, Gurugram, Sarhol, Haryana 122015",
      phone: { label: "+91 70560 57913", href: "tel:+917056057913" },
    },
    {
      city: "Croydon, United Kingdom",
      address: "Office 3A:1, Rathbone House, Dexter House, Croydon CR0 1BT, United Kingdom",
      phone: { label: "+44 7990 064079", href: "tel:+447990064079" },
    },
  ];

  return (
    <footer className="w-full border-t border-[#D9D9D9] bg-[#F4F4F4] pb-28 pt-16 text-black sm:pb-10 sm:pt-20">
      <div className="d-container">
        {/* Closing statement + primary contact */}
        <div className="grid gap-10 border-b border-[#D9D9D9] pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link href="/" aria-label="Derivion home" className="inline-block">
              <Image
                src="/Home/derivion-logo.png"
                alt="Derivion"
                width={160}
                height={39}
                className="h-9 w-auto sm:h-10"
              />
            </Link>
            <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-[#525252]">
              Derivion is a forward-looking educational institute empowering learners across financial literacy, digital systems, AI awareness, and risk intelligence.
            </p>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-5 lg:items-end">
            <a href="mailto:info@derivion.in" className="type-heading text-2xl text-black transition-colors hover:text-[#C20F42] sm:text-3xl">
              info@derivion.in
            </a>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="d-btn d-btn-primary">Contact & Admissions</Link>
              <Link href="/programs" className="d-btn d-btn-outline">All Programmes</Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-black">Navigation</h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#525252] transition-colors hover:text-black">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-black">Programmes</h2>
            <ul className="mt-5 space-y-3">
              {programmeLinks.map((prog) => (
                <li key={prog.href}>
                  <Link href={prog.href} className="text-sm text-[#525252] transition-colors hover:text-black">
                    {prog.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="tabular mt-6 text-sm text-[#737373]">
              {PROGRAMMES.length} programmes, 8 core literacies
            </p>
          </div>

          {offices.map((office) => (
            <div key={office.city} className="col-span-2 sm:col-span-1 md:col-span-3">
              <h2 className="text-sm font-semibold text-black">{office.city}</h2>
              <address className="mt-5 text-sm not-italic leading-relaxed text-[#525252]">
                {office.address}
              </address>
              <a href={office.phone.href} className="tabular mt-3 inline-block text-sm text-black transition-colors hover:text-[#C20F42]">
                {office.phone.label}
              </a>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-6 border-t border-[#D9D9D9] pt-8 text-sm text-[#737373] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p>&copy; {new Date().getFullYear()} Derivion. All rights reserved.</p>
            <p>Mon–Fri: 10:30am–6:30pm</p>
            <Link href="/privacy-policy" className="transition-colors hover:text-black">Privacy Policy</Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-black">Terms of Service</Link>
          </div>
          <div className="flex items-center gap-2">
            {socialLinks.map((item) => {
              const IconComponent = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} (opens in a new tab)`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9D9D9] bg-white text-black transition-colors hover:border-[#ED1654] hover:bg-[#ED1654] hover:text-white"
                >
                  <IconComponent className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <a
        href="https://blog.derivionacademy.in/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit the Derivion Academy blog"
        title="Visit the Derivion Academy blog"
        className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-[#D9D9D9] bg-white shadow-lg transition-transform hover:scale-105 sm:bottom-6 sm:right-6 sm:h-20 sm:w-20"
      >
        <Image
          src="/Home/blog-button.png"
          alt="Derivion Academy blog"
          width={256}
          height={256}
          sizes="80px"
          className="h-[76%] w-[76%] object-contain"
        />
      </a>
    </footer>
  );
}
