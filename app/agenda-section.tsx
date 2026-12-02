import { agenda, event } from "@/app/event-content";
import { SectionHeading } from "@/app/section-heading";
import { ClockIcon } from "@/app/ui-icons";

const dateTime = (time: string) => `${event.dateISO}T${time}:00+04:00`;

export function AgendaSection() {
  return (
    <section id="agenda" aria-labelledby="agenda-heading" className="section bg-mist">
      <div className="page-shell">
        <SectionHeading
          id="agenda-heading"
          eyebrow="Run-of-show"
          title="Roundtable Run-of-Show"
          intro="09:00 – 12:30 GST (180-minute executive session). Final timings subject to confirmation."
        />

        <ol className="mt-12 space-y-3">
          {agenda.map((item) => (
            <li
              key={item.id}
              className={`grid gap-3 rounded-xl border p-5 sm:grid-cols-[8.5rem_6.5rem_1fr] sm:items-start sm:gap-6 sm:p-6 ${
                item.highlight
                  ? "border-accent/35 bg-accent-soft"
                  : "border-white bg-paper"
              }`}
            >
              <p className="flex items-center gap-2 text-[0.85rem] font-medium whitespace-nowrap text-midnight">
                <ClockIcon className="size-4 text-accent" />
                <time dateTime={dateTime(item.start)}>{item.start}</time>
                <span aria-hidden="true" className="text-muted">
                  –
                </span>
                <time dateTime={dateTime(item.end)}>{item.end}</time>
              </p>

              <span className="w-fit rounded-full border border-mist bg-mist/50 px-2.5 py-1 text-[0.58rem] font-medium tracking-[0.14em] whitespace-nowrap text-muted uppercase">
                {item.duration}
              </span>

              <div>
                {item.highlight ? (
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[0.55rem] font-medium tracking-[0.16em] text-paper uppercase">
                    Interactive workshop
                  </span>
                ) : null}
                <h3 className="text-[0.98rem] leading-snug font-normal text-midnight">
                  {item.title}
                </h3>
                {item.detail ? (
                  <p className="mt-1.5 text-[0.82rem] text-muted">{item.detail}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-4 flex flex-col gap-1 rounded-xl border border-dashed border-muted/30 px-5 py-4 text-[0.82rem] text-muted sm:flex-row sm:items-center sm:gap-4">
          <span className="font-medium text-graphite">12:00 – 12:30 GST</span>
          <span>Networking, refreshments and informal discussion to close the session.</span>
        </p>
      </div>
    </section>
  );
}
