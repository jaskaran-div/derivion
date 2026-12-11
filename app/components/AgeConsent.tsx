"use client";

import Link from "next/link";
import { CONSENT_OPTIONS, type ConsentRole } from "@/app/lib/consent";

type Props = {
  idPrefix: string;
  value: ConsentRole | "";
  onChange: (role: ConsentRole) => void;
};

/** Required "who is submitting" step; see app/lib/consent.ts. */
export default function AgeConsent({ idPrefix, value, onChange }: Props) {
  return (
    <fieldset className="space-y-3 rounded-2xl bg-[#F5F5F3] p-4 sm:p-5">
      <legend className="float-left mb-1 w-full text-[0.8125rem] font-semibold text-[#262626]">
        Who is submitting this form? <span aria-hidden="true" className="text-[#C20F42]">*</span>
      </legend>
      {(Object.keys(CONSENT_OPTIONS) as ConsentRole[]).map((role) => (
        <label
          key={role}
          htmlFor={`${idPrefix}-consent-${role}`}
          className="flex cursor-pointer items-start gap-3 rounded-xl bg-white px-3.5 py-3 text-sm leading-relaxed text-[#404040] ring-1 ring-transparent transition has-[:checked]:ring-black"
        >
          <input
            id={`${idPrefix}-consent-${role}`}
            type="radio"
            name={`${idPrefix}-consent`}
            value={role}
            required
            checked={value === role}
            onChange={() => onChange(role)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#D6124B]"
          />
          <span>{CONSENT_OPTIONS[role]}</span>
        </label>
      ))}
      <p className="clear-both pt-1 text-xs leading-relaxed text-[#737373]">
        If you are under 18, please ask a parent or guardian to complete this form. Read our{" "}
        <Link href="/privacy-policy" className="d-link font-medium text-black">
          Privacy Policy
        </Link>
        .
      </p>
    </fieldset>
  );
}
