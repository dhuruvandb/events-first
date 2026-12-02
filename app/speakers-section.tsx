import Image from "next/image";

import { speakers } from "@/app/event-content";
import { SectionHeading } from "@/app/section-heading";
import { ChevronDownIcon, UsersIcon } from "@/app/ui-icons";

export function SpeakersSection() {
  return (
    <section id="speakers" aria-labelledby="speakers-heading" className="section bg-paper">
      <div className="page-shell">
        <SectionHeading
          id="speakers-heading"
          eyebrow="The room"
          title="Forum Leaders & Speakers"
          intro="Practitioners who work with asset-intensive organisations across the region, leading the discussion and the interactive maturity workshop."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {speakers.map((speaker) => (
            <article
              key={speaker.id}
              className="flex flex-col rounded-2xl border border-mist bg-paper p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-full bg-linear-to-br from-midnight via-midnight to-accent p-[1.5px]">
                  {speaker.image ? (
                    <Image
                      src={speaker.image}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex size-14 items-center justify-center rounded-full bg-midnight text-[0.8rem] font-medium tracking-[0.12em] text-paper">
                      {speaker.initials}
                    </span>
                  )}
                </div>
                <span className="rounded-full border border-accent/15 bg-accent-soft px-2.5 py-1 text-[0.52rem] font-medium tracking-[0.16em] text-accent uppercase">
                  {speaker.role}
                </span>
              </div>

              <h3 className="mt-5 text-[1.05rem] leading-snug font-normal text-midnight">
                {speaker.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{speaker.title}</p>

              <details className="group mt-5 border-t border-mist pt-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[0.8rem] font-medium text-midnight [&::-webkit-details-marker]:hidden">
                  Read bio
                  <ChevronDownIcon className="size-4 text-muted transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">{speaker.bio}</p>
              </details>
            </article>
          ))}

          <article className="flex flex-col rounded-2xl border border-dashed border-muted/35 bg-paper p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="flex size-14 items-center justify-center rounded-full border border-dashed border-muted/40 text-muted">
                <UsersIcon className="size-5" />
              </span>
              <span className="rounded-full border border-mist bg-mist/50 px-2.5 py-1 text-[0.52rem] font-medium tracking-[0.16em] text-muted uppercase">
                Guest speaker
              </span>
            </div>

            <h3 className="mt-5 text-[1.05rem] leading-snug font-normal text-midnight/80">
              Guest Industry Speaker
            </h3>
            <p className="mt-1 text-[0.8rem] font-medium tracking-[0.02em] text-accent">
              To Be Announced
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              UAE investment landscape · 09:40 – 10:00
            </p>
            <p className="mt-5 border-t border-mist pt-4 text-[0.82rem] leading-relaxed text-muted">
              A senior industry voice from the UAE&rsquo;s capital-intensive sectors will be
              confirmed shortly.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
