import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import { BrandGlow } from "@/app/components/PageHeader";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Derivion" },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F1F1EF] text-black">
      <Navbar />
      <main id="main-content" className="relative flex flex-1 flex-col overflow-hidden pb-6 sm:pb-8">
        <BrandGlow />
        <div className="d-container relative flex flex-1 pt-6 sm:pt-8">
          <div className="d-panel flex w-full flex-col items-center justify-center px-5 py-20 text-center sm:py-28">
            <p className="type-display tabular text-[6rem] leading-none text-[#ECECEC] sm:text-[10rem]">404</p>
            <h1 className="type-display mt-2 text-[2.25rem] sm:text-6xl">
              Page not found
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#525252] sm:text-lg">
              The page you requested may have moved or is no longer available.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/" className="d-btn d-btn-primary">Return to the homepage</Link>
              <Link href="/programs" className="d-btn d-btn-outline">Explore programmes</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
