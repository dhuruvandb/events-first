import { SectionHeading } from "@/app/section-heading";
import { ArrowRightIcon, ShieldIcon, UsersIcon } from "@/app/ui-icons";

export function OverviewSection() {
  return (
    <section id="overview" aria-labelledby="overview-heading" className="section bg-paper">
      <div className="page-shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              id="overview-heading"
              eyebrow="Event overview"
              title="Navigating Capital Complexity in the UAE"
            />

            <div className="mt-7 space-y-5 text-[1.02rem] leading-[1.8] text-graphite">
              <p>
                Across the UAE, organisations are balancing ambitious infrastructure plans,
                financial constraints and rising expectations for long-term value. This
                invitation-only forum brings senior executives from energy, water, transport,
                ports and oil and gas together to exchange perspectives on capital governance
                and investment decisions.
              </p>
              <p>
                Participants will explore how organisations connect strategy, risk and value to
                their capital plans. In an interactive capital planning maturity assessment,
                attendees will reflect on their current practices across eight planning areas
                and discuss practical opportunities to strengthen decision-making.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-mist pt-7">
              <p className="text-sm font-medium text-midnight">Eight planning areas</p>
              <p className="text-sm text-muted">Interactive maturity assessment</p>
              <p className="text-sm text-muted">Facilitated peer exchange</p>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-2xl border border-mist bg-mist/40 p-6 sm:p-7">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-paper text-accent">
                <ShieldIcon className="size-5" />
              </span>
              <p className="mt-4 text-[0.6rem] font-medium tracking-[0.2em] text-muted uppercase">
                The problem it solves
              </p>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-graphite">
                Capital-intensive organisations face competing investment priorities, limited
                resources and increasing expectations for transparent, defensible capital plans.
                It can be difficult to understand where existing planning processes are strong
                and where improvements would make the biggest difference. The forum combines
                peer exchange with a structured self-assessment to help participants identify
                gaps in their capital planning practices and explore what more mature approaches
                look like.
              </p>
            </div>

            <div className="rounded-2xl border border-accent bg-midnight p-6 text-paper sm:p-7">
              <span className="inline-flex size-10 items-center justify-center rounded-full border border-paper/15 bg-paper/5 text-accent">
                <UsersIcon className="size-5" />
              </span>
              <p className="mt-4 text-[0.6rem] font-medium tracking-[0.2em] text-accent uppercase">
                Why you should attend
              </p>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-paper/80">
                Exchange perspectives with senior peers and assess how your organisation
                approaches capital planning across eight key areas. Leave with an individual
                maturity profile, practical improvement ideas and a clearer view of what
                organisations at the next maturity stage do differently.
              </p>
              <a
                href="#register"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-paper underline-offset-4 hover:underline"
              >
                Register your interest
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
