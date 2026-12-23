import type { Metadata } from "next";
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import Hero from "./Pages/Home/hero";
import Placement  from "./Pages/Home/Placement";
import OurProgrammes from "./Pages/Home/OurProgrammes";
import OurAlumni from "./Pages/Home/OurAlumni";
import Masters from "./Pages/Home/Masters";
import WhyUs from "./Pages/Home/WhyUs";
import WhoWeAre from "./Pages/Home/WhoWeAre";
import {
  DEFAULT_DESCRIPTION,
  HOME_TITLE,
  SITE_URL,
} from "./lib/seo";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Derivion",
    locale: "en_IN",
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    // Image: app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    // Image: app/twitter-image.tsx
  },
};

export default function Page() {
  return(
    <div className="bg-[#F1F1EF]">
       <Navbar />
       <main id="main-content">
         <Hero />
         {/* StudentSuccess ("Where Our Graduates Work" employer logos) is hidden
             until each employer is backed by a named, consenting alumnus.
             See docs/seo/trust-audit.md. */}
         <WhoWeAre />
         <OurProgrammes />
         <OurAlumni />
         <Placement />
         <Masters />
         <WhyUs />
       </main>
       <Footer />
    </div>
  )
}