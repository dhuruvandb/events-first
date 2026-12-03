import Image from "next/image";

import { partner } from "@/app/event-content";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

/**
 * The lockup is purple artwork, so it always sits on a white plate — both
 * placements (header and footer) are midnight.
 */
export function Logo({ className = "", priority = false }: LogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-md bg-white px-2.5 py-1.5 ${className}`}
    >
      <Image
        src="/ifs-copper-leaf.png"
        alt="IFS Copperleaf"
        width={600}
        height={136}
        priority={priority}
        className="h-5 w-auto sm:h-6"
      />
    </span>
  );
}

type PartnerLogoProps = {
  className?: string;
};

/**
 * Placeholder slot for the co-host lockup (Accenture, approval pending).
 * Toggle visibility from `partner.enabled` in app/event-content.ts.
 */
export function PartnerLogo({ className = "" }: PartnerLogoProps) {
  if (!partner.enabled) return null;

  return (
    <span className={`inline-flex flex-col gap-1 leading-none text-paper/80 ${className}`}>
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
