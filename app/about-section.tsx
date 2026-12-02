import { event } from "@/app/event-content";
import { RequestInvitationButton } from "@/app/request-invitation-button";
import { SectionHeading } from "@/app/section-heading";
import { ArrowUpRightIcon, CheckIcon, GlobeIcon, MailIcon, PhoneIcon } from "@/app/ui-icons";

export function AboutSection() {
  const { contact } = event;

  return (
    <section aria-labelledby="about-heading" className="section bg-paper">
      <div className="page-shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading
            id="about-heading"
            eyebrow="The host"
            title="About IFS Copperleaf"
          />

          <p className="mt-6 text-[1.02rem] leading-[1.8] text-graphite">
            IFS Copperleaf helps asset-intensive organisations make better capital investment
            decisions. Part of IFS, its asset investment planning solutions connect strategy,
            value, risk and investment priorities to support transparent, defensible capital
            plans. IFS Copperleaf works with organisations across electricity, water, transport
            and other infrastructure-intensive sectors worldwide.
          </p>

          <div className="mt-8 flex gap-4 rounded-2xl border border-mist bg-mist/30 p-5 sm:p-6">
            <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-paper text-accent">
              <CheckIcon className="size-4" />
            </span>
            <div>
              <p className="text-[0.58rem] font-medium tracking-[0.2em] text-muted uppercase">
                Post-event value
              </p>
              <p className="mt-1.5 text-[0.92rem] leading-relaxed text-graphite">
                {event.postEventNote}
              </p>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-mist bg-paper p-6 shadow-[0_24px_60px_-48px_rgba(23,4,48,0.5)] sm:p-7">
            <p className="text-[0.58rem] font-medium tracking-[0.2em] text-accent uppercase">
              Direct enquiries
            </p>
            <p className="mt-3 text-xl font-extralight text-midnight">{contact.name}</p>
            <p className="mt-1 text-sm text-muted">
              For invitation questions, attendance or accessibility requirements.
            </p>

            <ul className="mt-6 space-y-2.5">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-mist/60"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-mist text-accent">
                    <MailIcon className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.56rem] font-medium tracking-[0.18em] text-muted uppercase">
                      Email
                    </span>
                    <span className="block truncate text-[0.88rem] font-medium text-graphite group-hover:text-accent">
                      {contact.email}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-mist/60"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-mist text-accent">
                    <PhoneIcon className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.56rem] font-medium tracking-[0.18em] text-muted uppercase">
                      Phone
                    </span>
                    <span className="block text-[0.88rem] font-medium text-graphite group-hover:text-accent">
                      {contact.phone}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-mist/60"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-mist text-accent">
                    <GlobeIcon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.56rem] font-medium tracking-[0.18em] text-muted uppercase">
                      Website
                    </span>
                    <span className="block text-[0.88rem] font-medium text-graphite group-hover:text-accent">
                      {contact.website}
                    </span>
                  </span>
                  <ArrowUpRightIcon className="size-4 shrink-0 text-muted" />
                </a>
              </li>
            </ul>

            <RequestInvitationButton
              variant="outline"
              showArrow={false}
              className="mt-6 w-full"
            >
              Request your invitation
            </RequestInvitationButton>
          </div>
        </aside>
      </div>
    </section>
  );
}
