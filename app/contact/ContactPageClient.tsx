"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import AnimateOnScroll from "@/app/components/AnimateOnScroll";
import AgeConsent from "@/app/components/AgeConsent";
import PageHeader, { Panel } from "@/app/components/PageHeader";
import type { ConsentRole } from "@/app/lib/consent";
import { trackEvent } from "@/app/lib/analytics";
import { PROGRAMMES } from "@/app/data/programmes";

const PROGRAMME_CATEGORIES = ["Young Learners", "Adult Learners", "ISFT Awards", "ISFT Series", "ISFT Excellence"] as const;

function ContactFormInner() {
  const searchParams = useSearchParams();
  const requestedProgramme = searchParams.get("programme");
  const preselectedSlug = PROGRAMMES.some(
    (programme) => programme.slug === requestedProgramme,
  )
    ? requestedProgramme
    : "";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    programme: preselectedSlug || "sprout-literacy",
    background: "Parent of Learner (Ages 9–11)",
    counselingMode: "1-on-1 Virtual Consultation",
    message: "",
    consent: "" as ConsentRole | "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result?.error || "Unable to send your inquiry right now.");
      }

      trackEvent("generate_lead", { form_name: "contact", programme: formData.programme });
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to send your inquiry right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="d-panel h-full px-4 py-8 sm:px-8 sm:py-10">
      <div>
        <span className="d-label">Admissions &amp; inquiries</span>
        <h2 className="type-display mt-4 text-[1.875rem] sm:text-[2.5rem]">
          Book a programme <span className="text-[#A3A3A3]">orientation</span>
        </h2>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#525252]">
          Connect with a Derivion curriculum advisor to discuss learning outcomes, cohorts, and schedules.
        </p>
      </div>

      {isSubmitted ? (
        <div className="d-tile mt-8 space-y-5 p-8 text-center animate-in fade-in zoom-in-95 duration-300">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#A8FF24] text-black">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <div className="space-y-2">
            <h3 className="type-heading text-2xl">Inquiry received!</h3>
            <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#525252]">
              Thank you, <span className="font-semibold text-black">{formData.fullName}</span>. A Derivion advisor will reach out to you via email and phone within 24 hours.
            </p>
          </div>
          <button
            onClick={() => setIsSubmitted(false)}
            className="d-btn d-btn-dark"
          >
            Submit another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {submitError ? (
            <div
              id="contact-submit-error"
              role="alert"
              className="rounded-2xl border border-[#ED1654]/30 bg-[#ED1654]/[0.06] px-4 py-3 text-sm text-[#C20F42]"
            >
              {submitError}
            </div>
          ) : null}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div>
              <label htmlFor="contact-full-name" className="d-field-label">
                Full name <span aria-hidden="true" className="text-[#C20F42]">*</span>
              </label>
              <input
                id="contact-full-name"
                name="fullName"
                required
                type="text"
                autoComplete="name"
                aria-describedby={submitError ? "contact-submit-error" : undefined}
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                placeholder="e.g. Aryan Sharma"
                className="d-field"
              />
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="contact-email" className="d-field-label">
                Email address <span aria-hidden="true" className="text-[#C20F42]">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                required
                type="email"
                autoComplete="email"
                aria-describedby={submitError ? "contact-submit-error" : undefined}
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="aryan@example.com"
                className="d-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Phone Number */}
            <div>
              <label htmlFor="contact-phone" className="d-field-label">
                Phone number <span aria-hidden="true" className="text-[#C20F42]">*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                required
                type="tel"
                autoComplete="tel"
                aria-describedby={submitError ? "contact-submit-error" : undefined}
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+91 98765 43210"
                className="d-field"
              />
            </div>

            {/* Programme of Interest */}
            <div>
              <label htmlFor="contact-programme" className="d-field-label">
                Programme of interest <span aria-hidden="true" className="text-[#C20F42]">*</span>
              </label>
              <select
                id="contact-programme"
                name="programme"
                required
                value={formData.programme}
                onChange={(e) =>
                  setFormData({ ...formData, programme: e.target.value })
                }
                className="d-field"
              >
                {PROGRAMME_CATEGORIES.map((category) => (
                  <optgroup key={category} label={category}>
                    {PROGRAMMES.filter((prog) => prog.category === category).map((prog) => (
                      <option key={prog.slug} value={prog.slug} className="bg-white text-black">
                        {prog.title} ({prog.targetAge})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Current Background */}
            <div>
              <label htmlFor="contact-background" className="d-field-label">
                Applicant / inquirer background
              </label>
              <select
                id="contact-background"
                name="background"
                value={formData.background}
                onChange={(e) =>
                  setFormData({ ...formData, background: e.target.value })
                }
                className="d-field"
              >
                <option value="Parent of Learner (Ages 9–11)">Parent of Learner (Ages 9–11)</option>
                <option value="Parent of Learner (Ages 11–14)">Parent of Learner (Ages 11–14)</option>
                <option value="Adult Learner / University Student (18+)">Adult Learner / University Student (18+)</option>
                <option value="Working Professional / Executive">Working Professional / Executive</option>
                <option value="Aspiring Trader / Finance Professional">Aspiring Trader / Finance Professional</option>
                <option value="School / Institutional Representative">School / Institutional Representative</option>
                <option value="General Inquirer">General Inquirer</option>
              </select>
            </div>

            {/* Preferred Consultation Mode */}
            <div>
              <label htmlFor="contact-consultation-mode" className="d-field-label">
                Preferred orientation mode
              </label>
              <select
                id="contact-consultation-mode"
                name="counselingMode"
                value={formData.counselingMode}
                onChange={(e) =>
                  setFormData({ ...formData, counselingMode: e.target.value })
                }
                className="d-field"
              >
                <option value="1-on-1 Virtual Consultation">1-on-1 Virtual Consultation</option>
                <option value="Direct Telephone Discussion">Direct Telephone Discussion</option>
                <option value="School / Group Batch Briefing">School / Group Batch Briefing</option>
              </select>
            </div>
          </div>

          {/* Message / Questions */}
          <div>
            <label htmlFor="contact-message" className="d-field-label">
              Questions or specific interests (optional)
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Tell us about your learning goals, cohort preferences, or specific inquiries..."
              className="d-field resize-none"
            />
          </div>

          <AgeConsent
            idPrefix="contact"
            value={formData.consent}
            onChange={(consent) => setFormData({ ...formData, consent })}
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="d-btn d-btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <span>Scheduling consultation...</span>
            ) : (
              <>
                <span>Submit &amp; schedule orientation</span>
                <Send className="h-4 w-4" />
              </>
            )}
          </button>

          <p className="text-center text-xs text-[#737373]">
            We respect your privacy. All consultations are completely confidential.
          </p>
        </form>
      )}
    </div>
  );
}

export default function ContactPageClient() {
  const contactCards = [
    {
      icon: MapPin,
      title: "Our Location",
      subtitle: "Derivion India Office",
      detail: "Plot No 42, Phase IV, Sector 18, Gurugram, Sarhol, Haryana 122015",
      actionText: "View Map Location",
      actionHref:
        "https://www.google.com/maps/search/?api=1&query=Plot+No+42%2C+Phase+IV%2C+Sector+18%2C+Gurugram%2C+Sarhol%2C+Haryana+122015",
    },
    {
      icon: Phone,
      title: "Phone",
      subtitle: "Call Our Desk",
      detail: "+91 70560 57913",
      actionText: "Call Now",
      actionHref: "tel:+917056057913",
    },
    {
      icon: Mail,
      title: "Email",
      subtitle: "Official Correspondence",
      detail: "admissions@derivion.in",
      actionText: "Send Email",
      actionHref: "mailto:admissions@derivion.in",
    },
    {
      icon: Clock,
      title: "Operating Hours",
      subtitle: "Mon-Fri",
      detail: "10:30am-6:30pm",
      actionText: "By Appointment",
      actionHref: null,
    },
  ];

  const desks = [
    {
      label: "School partnerships",
      title: "Youth cohorts & schools",
      text: "Connect with our academic team to introduce Sprout (9–11) or Bloom (11–14) literacy programmes to your student community.",
    },
    {
      label: "Corporate & group",
      title: "Harvest adult workshops",
      text: "Organise dedicated Harvest Literacy masterclasses for employees, alumni groups, or professional associations.",
    },
    {
      label: "General correspondence",
      title: "Institutional desk",
      text: "For research queries, curriculum documentation, and official administrative communication with Derivion.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F1EF] text-black">
      <Navbar />

      <main id="main-content" className="flex-1 pb-6 sm:pb-8">
        <PageHeader
          crumbs={[{ name: "Home", href: "/" }, { name: "Contact Us" }]}
          label="Get in touch"
          title="Connect with the"
          muted="Derivion team"
          description="Have questions about our curriculum, cohort timings, or institutional batches? Connect directly with our admissions advisors."
        />

        <section className="w-full text-black">
          <div className="d-container grid gap-4 lg:grid-cols-12">
            {/* Left column: direct info */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {contactCards.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <AnimateOnScroll
                      as="li"
                      key={card.title}
                      animation="fade-up"
                      delay={idx * 100}
                      className="flex min-w-0 flex-col rounded-[1.75rem] bg-white p-5 sm:p-6"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F5F3] text-black">
                          <Icon aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
                        </span>
                        <span className="text-xs font-medium text-[#737373]">{card.title}</span>
                      </div>
                      <p className="mt-6 text-sm font-semibold">{card.subtitle}</p>
                      <p className="mt-1.5 break-words text-sm leading-relaxed text-[#525252]">{card.detail}</p>
                      <div className="mt-auto pt-5">
                        {card.actionHref ? (
                          <a
                            href={card.actionHref}
                            className="group inline-flex items-center gap-2 text-sm font-semibold"
                          >
                            <span className="d-link">{card.actionText}</span>
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        ) : (
                          <span className="inline-flex rounded-full bg-[#F5F5F3] px-3 py-1 text-xs font-medium text-[#525252]">
                            {card.actionText}
                          </span>
                        )}
                      </div>
                    </AnimateOnScroll>
                  );
                })}
              </ul>

              {/* Curriculum orientation box */}
              <AnimateOnScroll animation="fade-up" className="relative overflow-hidden rounded-[1.75rem] bg-black p-6 text-white sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ED1654]/30 blur-3xl" />
                <p className="relative inline-flex items-center gap-2 text-sm font-semibold text-[#A8FF24]">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4" />
                  Curriculum orientation
                </p>
                <h2 className="type-heading relative mt-4 text-2xl">
                  Personalised guidance for learners &amp; parents
                </h2>
                <p className="relative mt-3 text-sm leading-relaxed text-white/75">
                  Prospective learners and parents are encouraged to connect with our admissions desk to review course modules, workbook exercises, and interactive simulation schedules.
                </p>
              </AnimateOnScroll>
            </div>

            {/* Right column: form */}
            <AnimateOnScroll animation="fade-up" delay={150} className="order-first lg:order-none lg:col-span-7">
              <Suspense
                fallback={
                  <div className="d-panel p-10 text-center text-[#525252]">
                    Loading form...
                  </div>
                }
              >
                <ContactFormInner />
              </Suspense>
            </AnimateOnScroll>
          </div>
        </section>

        {/* ─── Institutional alliances & group inquiries ─── */}
        <Panel className="mt-2 sm:mt-3" labelledBy="desks-heading">
          <AnimateOnScroll animation="fade-up">
            <span className="d-label">Group &amp; institutional inquiries</span>
            <h2 id="desks-heading" className="type-display mt-4 text-[2rem] sm:text-5xl">
              Bring Derivion <span className="text-[#A3A3A3]">to your community</span>
            </h2>
          </AnimateOnScroll>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {desks.map((desk, i) => (
              <AnimateOnScroll as="li" key={desk.title} animation="fade-up" delay={i * 100} className="d-tile flex flex-col p-6 sm:p-7">
                <span className="text-xs font-semibold text-[#C20F42]">{desk.label}</span>
                <h3 className="type-heading mt-3 text-xl">{desk.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#525252]">{desk.text}</p>
                <a
                  href="mailto:admissions@derivion.in"
                  className="group mt-auto inline-flex items-center gap-3 pt-6 text-sm font-semibold"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-colors group-hover:bg-[#ED1654]">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                  admissions@derivion.in
                </a>
              </AnimateOnScroll>
            ))}
          </ul>
        </Panel>
      </main>

      <Footer />
    </div>
  );
}
