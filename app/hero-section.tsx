import { event } from "@/app/event-content";
import { RequestInvitationButton } from "@/app/request-invitation-button";
import { CalendarIcon, ChevronDownIcon, ClockIcon, PinIcon } from "@/app/ui-icons";

const logistics = [
  {
    label: "Date",
    value: event.date,
    meta: "Wednesday",
    icon: CalendarIcon,
  },
  {
    label: "Time",
    value: event.time,
    meta: event.duration,
    icon: ClockIcon,
  },
  {
    label: "Location",
    value: event.location,
    meta: event.format,
    icon: PinIcon,
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative -mt-[4.5rem] overflow-hidden bg-midnight pt-[4.5rem] text-paper"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0 opacity-70" />
        <div className="absolute -top-48 right-[-12%] size-[38rem] rounded-full bg-accent/25 blur-[130px]" />
        <div className="absolute -bottom-64 left-[-15%] size-[32rem] rounded-full bg-[#2b0b57] blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-midnight to-transparent" />
      </div>

      <div className="page-shell relative pt-16 pb-20 sm:pt-20 lg:pt-28 lg:pb-28">
        <div className="max-w-4xl">
          <span className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-paper/20 bg-paper/5 px-3.5 py-2 text-[0.58rem] leading-4 font-medium tracking-[0.16em] text-paper/75 uppercase sm:text-[0.62rem]">
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
            {event.eyebrow}
          </span>

          <h1
            id="hero-heading"
            className="mt-7 text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.98] font-extralight tracking-[-0.025em] text-paper"
          >
            Capital Governance Forum <span className="whitespace-nowrap">UAE</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed font-light text-paper/70 sm:text-xl">
            {event.tagline}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <RequestInvitationButton className="w-full sm:w-auto" />
            <a
              href="#agenda"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-paper/25 px-7 py-4 text-sm font-medium text-paper transition-colors hover:border-paper/60 hover:bg-paper/10 sm:w-auto"
            >
              View Agenda
              <ChevronDownIcon />
            </a>
          </div>
        </div>

        <dl className="mt-16 grid overflow-hidden rounded-xl border border-paper/12 bg-paper/10 sm:grid-cols-3">
          {logistics.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-3.5 border-b border-paper/10 bg-midnight/70 p-5 backdrop-blur-sm last:border-b-0 sm:border-r sm:border-b-0 sm:p-6 sm:last:border-r-0"
            >
              <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-paper/15 bg-paper/5 text-accent">
                <item.icon className="size-4" />
              </span>
              <div>
                <dt className="text-[0.58rem] font-medium tracking-[0.2em] text-paper/50 uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-[0.95rem] leading-snug font-normal text-paper">
                  {item.value}
                </dd>
                <dd className="mt-1 text-xs text-paper/50">{item.meta}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
