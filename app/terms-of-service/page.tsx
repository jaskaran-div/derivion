import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";
import PageHeader from "@/app/components/PageHeader";
import { BreadcrumbJsonLd } from "@/app/components/JsonLd";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Terms of Service",
  "Review the terms that govern access to the Derivion website, educational content, programme services, and related communications.",
  "/terms-of-service",
);

const sections = [
  {
    title: "1. Agreement to Terms",
    text:
      "These Terms of Service govern your access to and use of the Derivion website, learning content, programme services, and associated communications. By using our services, you confirm that you have read, understood, and agree to be bound by these terms.",
  },
  {
    title: "2. About Derivion",
    text:
      "Derivion International Private Limited operates as a learning and education brand focused on financial literacy, digital awareness, risk intelligence, and practical decision-making. We may also work with academic or institutional partners in support of regulated learning programmes and certification pathways.",
  },
  {
    title: "3. Eligibility and Account Responsibility",
    text:
      "You must provide accurate information when enrolling in a programme or submitting a form. We reserve the right to refuse service or suspend access where information is inaccurate, misleading, or where the use of our content is not aligned with the intended educational purpose. If a learner is under 18, a parent or lawful guardian must submit the enquiry or enrolment, accept these terms on the learner's behalf, and give consent for their personal data to be processed as described in our Privacy Policy.",
  },
  {
    title: "4. Use of Educational Content",
    text:
      "All programmes, materials, recordings, documents, and design assets provided by Derivion are intended for educational and personal learning purposes. You may not reproduce, resell, redistribute, or exploit the intellectual property of Derivion without prior written permission.",
  },
  {
    title: "5. Payments and Fees",
    text:
      "Any available programme fees, payment plans, and related terms will be communicated to you before enrolment. By making a payment, you accept the applicable fee, schedule, and any relevant refund or cancellation conditions communicated by Derivion.",
  },
  {
    title: "6. Programme Disclaimer",
    text:
      "Derivion educational programmes help learners build practical knowledge, decision frameworks, and risk awareness. They are not a substitute for regulated financial advice, investment recommendations, or professional trading services. Trading and financial decisions carry inherent risk and should be approached with caution and independent judgement.",
  },
  {
    title: "7. Privacy and Data Protection",
    text:
      "Your privacy matters to us. We process personal information in accordance with our Privacy Policy and applicable law. By using our websites and services, you agree that we may process your data as described in that policy.",
  },
  {
    title: "8. Limitation of Liability",
    text:
      "Derivion shall not be liable for indirect, incidental, or consequential losses arising from the use of our website or participation in our programmes, including loss of opportunity, reputational harm, or financial loss not directly caused by our misconduct. Our total liability, where applicable, shall not exceed the fees paid for the relevant service or programme.",
  },
  {
    title: "9. Governing Law and Jurisdiction",
    text:
      "These Terms of Service are governed by and construed in accordance with the laws of the Republic of India. Any dispute arising out of or in connection with these terms, our website, or our programmes shall be subject to the exclusive jurisdiction of the competent courts in Delhi, India.",
  },
  {
    title: "10. Changes to Terms",
    text:
      "We may update these Terms of Service from time to time to reflect changes in our services, legal requirements, or operational practices. Continued use of our website and services after such updates indicates your acceptance of the revised terms.",
  },
  {
    title: "11. Contact",
    text:
      "If you have questions about these Terms of Service, please contact us at info@derivion.in. You may also reach our office at Plot No 42, Phase IV, Sector 18, Gurugram, Sarhol, Haryana 122015, or Office 3A:1, Rathbone House, Dexter House, Croydon CR0 1BT, United Kingdom.",
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F1F1EF] text-black">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", pathname: "/" },
          { name: "Terms of Service", pathname: "/terms-of-service" },
        ]}
      />
      <Navbar />

      <main id="main-content" className="flex-1 pb-6 sm:pb-8">
        <PageHeader
          crumbs={[{ name: "Home", href: "/" }, { name: "Terms of Service" }]}
          label="Legal"
          title="Terms of Service"
          description={<p className="text-sm text-[#737373]">Last updated: November 2026</p>}
        />

        <div className="d-container">
          <div className="d-panel grid gap-10 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-12">
            <nav aria-label="On this page" className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28">
                <p className="d-label">On this page</p>
                <ol className="mt-4 space-y-1 border-l border-[#ECECEC]">
                  {sections.map((section) => (
                    <li key={section.title}>
                      <a
                        href={`#${slugify(section.title)}`}
                        className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-[#737373] transition-colors hover:border-black hover:text-black"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <AnimateOnScroll animation="fade-up" className="space-y-10 lg:col-span-8">
              <p className="text-base leading-relaxed text-black sm:text-lg">
                These Terms of Service describe the responsibilities and expectations for using Derivion programmes, materials, and website services. Please read them carefully before engaging with our platform or enrolling in any programme.
              </p>

              {sections.map((section) => (
                <section key={section.title} id={slugify(section.title)} className="scroll-mt-28 border-t border-[#ECECEC] pt-8">
                  <h2 className="type-heading text-xl sm:text-2xl">{section.title}</h2>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-[#404040]">{section.text}</p>
                </section>
              ))}

              <div className="d-tile p-5 text-sm leading-relaxed text-[#525252]">
                For questions regarding these terms, please contact{" "}
                <a href="mailto:info@derivion.in" className="d-link font-semibold text-black">
                  info@derivion.in
                </a>
                .
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
