import Image from "next/image";

import { partner } from "@/app/event-content";

type LogoProps = {
  className?: string;
  /** Use "light" on dark backgrounds; the mark is purple, so it sits on a white plate. */
  tone?: "dark" | "light";
};

export function Logo({ className = "", tone = "dark" }: LogoProps) {
  const plate = tone === "light" ? "bg-white px-2.5 py-1.5" : "bg-transparent";

  return (
    <span className={`inline-flex shrink-0 items-center rounded-md ${plate} ${className}`}>
      <Image
        src="/ifs-copper-leaf.png"
        alt="IFS Copperleaf"
        width={600}
        height={136}
        priority
        className="h-5 w-auto sm:h-6"
      />
    </span>
  );
}

type PartnerLogoProps = {
  className?: string;
  tone?: "dark" | "light";
};

/**
 * Placeholder slot for the co-host lockup (Accenture, approval pending).
 * Toggle visibility from `partner.enabled` in app/event-content.ts.
 */
export function PartnerLogo({ className = "", tone = "dark" }: PartnerLogoProps) {
  if (!partner.enabled) return null;

  const ink = tone === "light" ? "text-paper/80" : "text-muted";

  return (
    <span className={`inline-flex flex-col gap-1 leading-none ${ink} ${className}`}>
      <span className="text-[0.55rem] font-medium tracking-[0.2em] uppercase opacity-70">
        {partner.label}
      </span>
      <span className="flex items-center gap-1.5">
        <span className="text-[0.8rem] font-medium">{partner.name}</span>
        <span className="rounded-full border border-current px-1.5 py-[0.1rem] text-[0.5rem] font-medium tracking-[0.12em] uppercase opacity-60">
          {partner.status}
        </span>
      </span>
    </span>
  );
}
