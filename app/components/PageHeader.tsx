import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type Crumb = { name: string; href?: string };

/**
 * Inner-page hero in the v2 homepage style: breadcrumb pill, square-bullet
 * label, display headline with a grey second line, and soft brand light.
 */
export default function PageHeader({
  crumbs,
  label,
  title,
  muted,
  description,
  children,
  align = "left",
}: {
  crumbs: Crumb[];
  label?: string;
  title: ReactNode;
  /** Optional second line of the headline, rendered in grey. */
  muted?: ReactNode;
  description?: ReactNode;
  /** Actions or extra content under the description. */
  children?: ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";

  return (
    <section className="relative w-full overflow-hidden text-black">
      <BrandGlow />
      <div className={`d-container relative pb-8 pt-8 sm:pb-12 sm:pt-12 ${centered ? "text-center" : ""}`}>
        <Breadcrumbs crumbs={crumbs} centered={centered} />

        <div className={`${centered ? "mx-auto" : ""} max-w-5xl`}>
          {label && (
            <p className="rise-in mt-8 [animation-delay:60ms] sm:mt-10">
              <span className="d-label">{label}</span>
            </p>
          )}
          <h1 className={`type-display rise-in text-[2.5rem] [animation-delay:100ms] sm:text-6xl lg:text-7xl ${label ? "mt-4" : "mt-8 sm:mt-10"}`}>
            {title}
            {/* Real space so the heading text reads "modern markets", not
                "modernmarkets"; the block span still starts a new line. */}
            {muted && <>{" "}<span className="block text-[#A3A3A3]">{muted}</span></>}
          </h1>
          {description && (
            <div className={`rise-in mt-6 max-w-2xl text-base leading-relaxed text-[#525252] [animation-delay:160ms] sm:text-lg ${centered ? "mx-auto" : ""}`}>
              {description}
            </div>
          )}
          {children && <div className="rise-in mt-8 [animation-delay:220ms]">{children}</div>}
        </div>
      </div>
    </section>
  );
}

/** A section wrapped in the homepage's white rounded panel. */
export function Panel({
  id,
  labelledBy,
  className = "",
  innerClassName = "",
  children,
}: {
  id?: string;
  labelledBy?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`w-full py-2 text-black sm:py-3 ${className}`}>
      <div className="d-container">
        <div className={`d-panel px-4 py-10 sm:px-8 sm:py-12 ${innerClassName}`}>{children}</div>
      </div>
    </section>
  );
}

/** Label + heading block used at the top of a panel. */
export function SectionHeading({
  id,
  label,
  title,
  muted,
  description,
  action,
}: {
  id?: string;
  label: string;
  title: ReactNode;
  muted?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <span className="d-label">{label}</span>
        <h2 id={id} className="type-display mt-4 text-[2rem] sm:text-5xl">
          {title}
          {muted && <span className="text-[#A3A3A3]"> {muted}</span>}
        </h2>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252]">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Glass breadcrumb pill shown at the top of inner pages. */
export function Breadcrumbs({ crumbs, centered = false }: { crumbs: Crumb[]; centered?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`rise-in flex ${centered ? "justify-center" : ""}`}>
      <ol className="no-scrollbar inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-white/80 bg-white/70 px-3.5 py-1.5 text-xs text-[#737373] backdrop-blur">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={`${crumb.name}-${i}`} className="flex min-w-0 shrink-0 items-center gap-1.5 last:shrink">
              {crumb.href && !last ? (
                <Link href={crumb.href} className="whitespace-nowrap transition-colors hover:text-black">
                  {crumb.name}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className="truncate font-medium text-black">
                  {crumb.name}
                </span>
              )}
              {!last && <ChevronRight aria-hidden="true" className="h-3 w-3 shrink-0" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Soft pink and lime light placed behind a page's headline. */
export function BrandGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-40 h-[560px]"
      style={{
        background:
          "radial-gradient(ellipse 50% 60% at 25% 30%, rgba(237,22,84,0.09), transparent 70%), radial-gradient(ellipse 45% 55% at 75% 20%, rgba(168,255,36,0.16), transparent 70%)",
      }}
    />
  );
}
