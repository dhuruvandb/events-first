"use client";

import { useEffect, useState } from "react";

import { Logo, PartnerLogo } from "@/app/brand-logo";
import { navLinks } from "@/app/event-content";
import { RequestInvitationButton } from "@/app/request-invitation-button";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/app/ui-icons";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let frame = 0;

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 16);
        frame = 0;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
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

  const tone = scrolled ? "dark" : "light";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-mist bg-paper/95 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="page-shell flex h-[4.5rem] items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-5">
          <a
            href="#top"
            className="rounded-sm"
            aria-label="Capital Governance Forum UAE — back to top"
          >
            <Logo tone={tone} />
          </a>
          <span
            aria-hidden="true"
            className={`hidden h-9 w-px lg:block ${scrolled ? "bg-mist" : "bg-paper/20"}`}
          />
          <PartnerLogo tone={tone} className="hidden lg:flex" />
        </div>

        <nav aria-label="Forum sections" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-[0.82rem] font-medium transition-colors ${
                    scrolled
                      ? "text-graphite hover:text-accent"
                      : "text-paper/75 hover:text-paper"
                  }`}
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
            className={`inline-flex size-10 items-center justify-center rounded-full border transition-colors md:hidden ${
              scrolled
                ? "border-mist text-graphite hover:bg-mist"
                : "border-paper/25 text-paper hover:bg-paper/10"
            }`}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-navigation" className="border-t border-mist bg-paper md:hidden">
          <nav aria-label="Forum sections" className="page-shell py-4">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-b border-mist py-3.5 text-sm font-medium text-graphite"
                  >
                    {link.label}
                    <ArrowRightIcon className="size-4 text-muted" />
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
