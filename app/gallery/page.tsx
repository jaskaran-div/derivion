import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { BreadcrumbJsonLd } from "@/app/components/JsonLd";
import { createPageMetadata } from "@/app/lib/seo";
import { GALLERY_ITEMS } from "@/app/data/gallery";
import GalleryGrid from "./GalleryGrid";
import PageHeader from "@/app/components/PageHeader";

export const metadata = createPageMetadata(
  "Our Gallery — Moments from Derivion Programmes",
  "Photos and videos from Derivion's financial literacy sessions, ISFT trading programmes, workshops and events.",
  "/gallery",
);

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", pathname: "/" },
          { name: "Our Gallery", pathname: "/gallery" },
        ]}
      />
      <div className="flex min-h-screen flex-col bg-[#F1F1EF] text-black">
        <Navbar />
        <main id="main-content" className="flex-1 pb-6 sm:pb-8">
          <PageHeader
            crumbs={[{ name: "Home", href: "/" }, { name: "Our Gallery" }]}
            label="Inside Derivion"
            title="Our gallery"
            description="Moments from our classrooms, workshops and events."
          />
          <div className="d-container">
            <div className="d-panel px-3 py-6 sm:px-6 sm:py-8">
              <GalleryGrid items={GALLERY_ITEMS} />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
