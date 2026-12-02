import { partner } from "@/app/event-content";

type LogoProps = {
  className?: string;
  tone?: "dark" | "light";
};

/**
 * Code-drawn IFS Copperleaf wordmark.
 * Swap point: when the official lockup arrives, replace the inner spans with a
 * single <Image src="/ifs-copperleaf.svg" alt="" /> and keep the aria-label.
 */
export function Logo({ className = "", tone = "dark" }: LogoProps) {
  const ink = tone === "light" ? "text-paper" : "text-midnight";

  return (
    <span
      role="img"
      aria-label="IFS Copperleaf"
      className={`inline-flex shrink-0 items-baseline gap-2.5 ${ink} ${className}`}
    >
      <span
        aria-hidden="true"
        className="text-[1.3rem] leading-none font-medium tracking-[0.24em]"
      >
        IFS
      </span>
      <span aria-hidden="true" className="h-[1.15rem] w-px self-center bg-current opacity-30" />
      <span aria-hidden="true" className="text-[1rem] leading-none font-light tracking-[0.04em]">
        Copperleaf
      </span>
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
