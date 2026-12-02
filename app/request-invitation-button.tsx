"use client";

import type { ReactNode } from "react";

import { useInvitation } from "@/app/invitation-provider";
import { ArrowRightIcon } from "@/app/ui-icons";

type Variant = "solid" | "compact" | "outline" | "light";

const variantClasses: Record<Variant, string> = {
  solid: "bg-accent px-7 py-4 text-sm text-paper hover:bg-[#7220c4]",
  compact: "bg-accent px-4 py-2.5 text-[0.8rem] text-paper hover:bg-[#7220c4]",
  outline:
    "border border-midnight/15 bg-paper px-7 py-4 text-sm text-midnight hover:border-midnight hover:bg-mist/40",
  light:
    "border border-paper/25 px-7 py-4 text-sm text-paper hover:border-paper/60 hover:bg-paper/10",
};

type RequestInvitationButtonProps = {
  children?: ReactNode;
  variant?: Variant;
  className?: string;
  showArrow?: boolean;
};

export function RequestInvitationButton({
  children = "Request Invitation",
  variant = "solid",
  className = "",
  showArrow = true,
}: RequestInvitationButtonProps) {
  const { open } = useInvitation();

  return (
    <button
      type="button"
      onClick={open}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors ${variantClasses[variant]} ${className}`}
    >
      {children}
      {showArrow ? <ArrowRightIcon /> : null}
    </button>
  );
}
