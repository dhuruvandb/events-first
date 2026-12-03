import Image from "next/image";

import { speakers } from "@/app/event-content";
import { SectionHeading } from "@/app/section-heading";
import { ChevronDownIcon, PersonIcon } from "@/app/ui-icons";

/**
 * Speaker portraits are headshots framed with headroom at the top, so an
 * `object-cover` square crop anchored to the top edge keeps the full head and
 * trims the shoulders — the correct framing for an avatar.
 *
 * Bump this whenever a file in /public is replaced in place: the optimiser and
 * the browser both cache by URL, so the query string is what invalidates them.
 */
const PORTRAIT_VERSION = 2;

function SpeakerAvatar({ speaker }: { speaker: (typeof speakers)[number] }) {
  return (
    <div className="rounded-full bg-linear-to-br from-midnight via-midnight to-accent p-[1.5px]">
      {speaker.image ? (
        <div className="relative size-14 overflow-hidden rounded-full bg-midnight">
          <Image
            src={`${speaker.image}?v=${PORTRAIT_VERSION}`}
            alt=""
            fill
            sizes="56px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <span className="flex size-14 items-center justify-center rounded-full bg-midnight text-[0.8rem] font-medium tracking-[0.12em] text-paper">
          {speaker.initials}
        </span>
      )}
    </div>
  );
}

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
                <SpeakerAvatar speaker={speaker} />
                <span className="rounded-full border border-accent/15 bg-accent-soft px-2.5 py-1 text-[0.52rem] font-medium tracking-[0.16em] text-accent uppercase">
                  {speaker.role}
                </span>
              </div>

              <h3 className="mt-5 text-[1.05rem] leading-snug font-normal text-midnight">
                {speaker.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{speaker.title}</p>

              <div className="mt-auto pt-5">
                <details className="group border-t border-mist pt-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-[0.8rem] font-medium text-midnight [&::-webkit-details-marker]:hidden">
                    Read bio
                    <ChevronDownIcon className="size-4 text-muted transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">{speaker.bio}</p>
                </details>
              </div>
            </article>
          ))}

          <article className="flex flex-col rounded-2xl border border-dashed border-muted/35 bg-paper p-6">
            <div className="flex items-start justify-between gap-3">
              <span
                aria-hidden="true"
                className="flex size-14 items-end justify-center overflow-hidden rounded-full border border-dashed border-muted/40 bg-midnight text-paper/90"
              >
                <PersonIcon className="size-[4.5rem] shrink-0 translate-y-4" />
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
