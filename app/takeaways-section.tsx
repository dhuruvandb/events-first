import { takeaways } from "@/app/event-content";
import { SectionHeading } from "@/app/section-heading";

export function TakeawaysSection() {
  return (
    <section id="takeaways" aria-labelledby="takeaways-heading" className="section bg-mist">
      <div className="page-shell">
        <SectionHeading
          id="takeaways-heading"
          eyebrow="Executive outcomes"
          title="What You Will Walk Away With"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {takeaways.map((item) => (
            <li
              key={item.number}
              className="group flex flex-col rounded-2xl border border-white bg-paper p-6 shadow-[0_18px_40px_-38px_rgba(23,4,48,0.45)] transition duration-300 hover:-translate-y-1 hover:border-accent/30 sm:p-7"
            >
              <span className="text-[0.7rem] font-medium tracking-[0.22em] text-accent">
                {item.number}
              </span>
              <span aria-hidden="true" className="mt-4 h-px w-9 bg-accent/40" />
              <h3 className="mt-5 text-[1.05rem] leading-snug font-normal text-midnight">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
