import { Logo, PartnerLogo } from "@/app/brand-logo";
import { event, navLinks } from "@/app/event-content";
import { ArrowUpRightIcon, LinkedInIcon } from "@/app/ui-icons";

export function SiteFooter() {
  const year = event.copyrightYear;

  return (
    <footer className="bg-midnight text-paper">
      <div className="page-shell py-14 lg:py-16">
        <div className="flex flex-col gap-10 border-b border-paper/10 pb-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-5 text-sm leading-relaxed text-paper/60">
              {event.name} · {event.date}
              <br />
              {event.location} · {event.format}
            </p>
            <p className="mt-1.5 text-sm text-paper/40">Hosted by {event.host}</p>
            <PartnerLogo tone="light" className="mt-6" />
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-14">
            <nav aria-label="Footer">
              <p className="text-[0.58rem] font-medium tracking-[0.2em] text-paper/40 uppercase">
                Forum
              </p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-paper/70 transition-colors hover:text-paper"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#register"
                    className="text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    Request invitation
                  </a>
                </li>
              </ul>
            </nav>

            <div>
              <p className="text-[0.58rem] font-medium tracking-[0.2em] text-paper/40 uppercase">
                Connect
              </p>
              <a
                href={event.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm text-paper/70 transition-colors hover:text-paper"
              >
                <LinkedInIcon className="size-4" />
                IFS Copperleaf on LinkedIn
                <ArrowUpRightIcon className="size-3.5" />
              </a>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {event.hashtags.map((hashtag) => (
                  <li key={hashtag.slug}>
                    <a
                      href={`https://www.linkedin.com/feed/hashtag/${hashtag.slug}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[0.8rem] text-accent-soft/70 transition-colors hover:text-accent-soft"
                    >
                      {hashtag.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-xs text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} IFS. All rights reserved.</p>
          <p>Capital Governance Forum UAE · Invitation only</p>
        </div>
      </div>
    </footer>
  );
}
