"use client";

import { useEffect, useState } from "react";

import { Logo, PartnerLogo } from "@/app/brand-logo";
import { navLinks } from "@/app/event-content";
import { RequestInvitationButton } from "@/app/request-invitation-button";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/app/ui-icons";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Reset when Activity hides this route (Cache Components), so the menu
    // never reappears open on return.
    return () => setMenuOpen(false);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (keyEvent: KeyboardEvent) => {
      if (keyEvent.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-midnight/95 backdrop-blur-md">
      <div className="page-shell flex h-[4.5rem] items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-5">
          <a
            href="#top"
            className="rounded-sm"
            aria-label="Capital Governance Forum UAE — back to top"
          >
            <Logo priority />
          </a>
          <span aria-hidden="true" className="hidden h-9 w-px bg-paper/20 xl:block" />
          <PartnerLogo className="hidden xl:flex" />
        </div>

        <nav aria-label="Forum sections" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.8rem] font-medium whitespace-nowrap text-paper/70 transition-colors hover:text-paper"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <RequestInvitationButton
            variant="compact"
            showArrow={false}
            className="hidden sm:inline-flex"
          >
            Request Invitation
          </RequestInvitationButton>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex size-10 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:bg-paper/10 lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-navigation" className="border-t border-paper/10 bg-midnight lg:hidden">
          <nav aria-label="Forum sections" className="page-shell py-4">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-b border-paper/10 py-3.5 text-sm font-medium text-paper/80"
                  >
                    {link.label}
                    <ArrowRightIcon className="size-4 text-paper/40" />
                  </a>
                </li>
              ))}
            </ul>
            <div onClickCapture={() => setMenuOpen(false)}>
              <RequestInvitationButton className="mt-5 w-full">
                Request Invitation
              </RequestInvitationButton>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
