import { event } from "@/app/event-content";
import { InvitationForm } from "@/app/invitation-form";
import { SectionHeading } from "@/app/section-heading";
import { CalendarIcon, CheckIcon, ClockIcon, PinIcon } from "@/app/ui-icons";

const assurances = [
  "Invitation-only: every request is reviewed personally by the event team.",
  "Designed for C-suite and VP-level leaders in asset-intensive industries.",
  "Your details are used only to review this request.",
];

const summary = [
  { label: event.date, icon: CalendarIcon },
  { label: event.time, icon: ClockIcon },
  { label: "Abu Dhabi, UAE · In person", icon: PinIcon },
];

export function RegisterSection() {
  return (
    <section id="register" aria-labelledby="register-heading" className="section bg-mist">
      <div className="page-shell grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="register-heading"
            eyebrow="Request an invitation"
            title="Join the Forum"
            intro="Places are limited to senior leaders from asset-intensive organisations. Share your details and the event team will review your request."
          />

          <ul className="mt-8 space-y-3">
            {assurances.map((assurance) => (
              <li key={assurance} className="flex gap-3 text-[0.9rem] leading-relaxed text-graphite">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <CheckIcon className="size-3" />
                </span>
                {assurance}
              </li>
            ))}
          </ul>

          <ul className="mt-8 grid gap-3 border-t border-muted/20 pt-6">
            {summary.map((item) => (
              <li key={item.label} className="flex items-center gap-3 text-sm text-graphite">
                <item.icon className="size-4 shrink-0 text-accent" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-muted">
            Prefer to speak to someone?{" "}
            <a
              href={`mailto:${event.contact.email}`}
              className="font-medium text-graphite underline-offset-4 hover:text-accent hover:underline"
            >
              {event.contact.email}
            </a>{" "}
            ·{" "}
            <a
              href={`tel:${event.contact.phoneHref}`}
              className="font-medium text-graphite underline-offset-4 hover:text-accent hover:underline"
            >
              {event.contact.phone}
            </a>
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-white bg-paper p-6 shadow-[0_28px_70px_-52px_rgba(23,4,48,0.55)] sm:p-8">
            <InvitationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
