"use client";

import { useEffect, useRef, useState, useTransition, type RefObject } from "react";

import { generateMaturityNarrative } from "@/app/maturity-actions";
import {
  AREAS,
  STAGE_LABELS,
  buildNarrative,
  scoreAnswers,
  type Answers,
  type MaturityProfile,
} from "@/app/maturity-model";
import { RequestInvitationButton } from "@/app/request-invitation-button";
import { ArrowRightIcon, CheckIcon, GaugeIcon, ShieldIcon, TrendIcon } from "@/app/ui-icons";

type Phase = "intro" | "quiz" | "result";

/** Whether the model narrative is pending, done, or unavailable (no key / failed). */
type AiStatus = "idle" | "loading" | "ready" | "unavailable";

const letters = ["A", "B", "C", "D"];

/** Wait before revealing the skeleton, so a fast response never flashes one. */
const SKELETON_DELAY_MS = 180;

export function MaturitySection({ aiEnabled }: { aiEnabled: boolean }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [profile, setProfile] = useState<MaturityProfile | null>(null);
  const [aiStatus, setAiStatus] = useState<AiStatus>("idle");
  const [aiNarrative, setAiNarrative] = useState<string | null>(null);
  const [aiActions, setAiActions] = useState<string[] | null>(null);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [, startTransition] = useTransition();

  const questionRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  const area = AREAS[index];

  useEffect(() => {
    if (phase === "quiz") questionRef.current?.focus();
    if (phase === "result") resultRef.current?.focus();
  }, [phase, index]);

  useEffect(() => {
    if (aiStatus !== "loading") {
      setShowSkeleton(false);
      return;
    }

    const timer = setTimeout(() => setShowSkeleton(true), SKELETON_DELAY_MS);
    return () => clearTimeout(timer);
  }, [aiStatus]);

  const reset = (nextPhase: Phase) => {
    setAnswers({});
    setIndex(0);
    setProfile(null);
    setAiStatus("idle");
    setAiNarrative(null);
    setAiActions(null);
    setPhase(nextPhase);
  };

  const choose = (value: number) => {
    const next: Answers = { ...answers, [area.id]: value };
    setAnswers(next);

    if (index < AREAS.length - 1) {
      setIndex(index + 1);
      return;
    }

    setProfile(scoreAnswers(next));
    setPhase("result");

    if (!aiEnabled) return;

    setAiStatus("loading");
    startTransition(async () => {
      const result = await generateMaturityNarrative(next);

      if (!result) {
        setAiStatus("unavailable");
        return;
      }

      setAiNarrative(result.narrative);
      setAiActions(result.actions);
      setAiStatus("ready");
    });
  };

  const goBack = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <section
      id="maturity"
      aria-labelledby="maturity-heading"
      className="relative overflow-hidden bg-midnight py-20 text-paper lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-[-10%] size-[30rem] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute right-[-12%] bottom-[-18rem] size-[34rem] rounded-full bg-[#2b0b57] blur-[120px]" />
      </div>

      <div className="page-shell relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[0.62rem] font-medium tracking-[0.22em] text-accent uppercase">
            Pre-event diagnostic · 90 seconds
          </p>
          <h2
            id="maturity-heading"
            className="mt-3 text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.08] font-extralight tracking-[-0.015em] text-paper"
          >
            How mature is your capital planning?
          </h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-paper/70">
            Answer eight questions on the areas we will explore together. You will see an
            indicative maturity stage, the gaps worth prioritising, and which sessions speak most
            directly to your situation.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {AREAS.map((item) => (
              <li
                key={item.id}
                className="rounded-full border border-paper/15 px-3 py-1.5 text-[0.72rem] text-paper/65"
              >
                {item.short}
              </li>
            ))}
          </ul>

          <p className="mt-8 flex gap-3 text-[0.82rem] leading-relaxed text-paper/45">
            <ShieldIcon className="mt-0.5 size-4 shrink-0 text-accent" />
            Your answers generate this profile once and are not stored. This is an indicative
            self-assessment, not a formal audit.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-white/10 bg-paper p-6 text-graphite shadow-[0_40px_120px_-60px_rgba(0,0,0,0.8)] sm:p-8">
            {phase === "intro" ? (
              <IntroPanel onStart={() => reset("quiz")} />
            ) : phase === "quiz" ? (
              <QuizPanel
                area={area}
                index={index}
                total={AREAS.length}
                selected={answers[area.id]}
                onSelect={choose}
                onBack={goBack}
                questionRef={questionRef}
              />
            ) : profile ? (
              <ResultPanel
                profile={profile}
                narrative={aiNarrative ?? buildNarrative(profile)}
                aiStatus={aiStatus}
                aiActions={aiActions}
                showSkeleton={showSkeleton}
                onRestart={() => reset("intro")}
                resultRef={resultRef}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function IntroPanel({ onStart }: { onStart: () => void }) {
  return (
    <div>
      <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent">
        <GaugeIcon className="size-5" />
      </span>
      <h3 className="mt-4 text-xl leading-snug font-normal text-midnight">
        A structured view of where you stand
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Eight single-choice questions, each mapped to a planning area we will discuss in Abu
        Dhabi. Answer as you would describe today&rsquo;s practice, not the ambition.
      </p>

      <ul className="mt-6 space-y-2.5">
        {[
          "An indicative maturity stage out of four",
          "A profile across all eight planning areas",
          "Which sessions match your weakest areas",
        ].map((line) => (
          <li key={line} className="flex items-start gap-2.5 text-[0.9rem] text-graphite">
            <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
              <CheckIcon className="size-3" />
            </span>
            {line}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onStart}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-medium text-paper transition-colors hover:bg-accent-strong"
      >
        Start the maturity check
        <ArrowRightIcon />
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        No sign-up required. Indicative, not an audit.
      </p>
    </div>
  );
}

type QuizPanelProps = {
  area: (typeof AREAS)[number];
  index: number;
  total: number;
  selected: number | undefined;
  onSelect: (value: number) => void;
  onBack: () => void;
  questionRef: RefObject<HTMLHeadingElement | null>;
};

function QuizPanel({
  area,
  index,
  total,
  selected,
  onSelect,
  onBack,
  questionRef,
}: QuizPanelProps) {
  const questionId = `maturity-question-${area.id}`;
  const progress = Math.round(((index + 1) / total) * 100);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[0.58rem] font-medium tracking-[0.18em] text-accent uppercase">
          {area.name}
        </p>
        <p className="text-[0.72rem] text-muted" aria-live="polite">
          {index + 1} of {total}
        </p>
      </div>

      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Assessment progress"
        className="mt-3 h-1 w-full overflow-hidden rounded-full bg-mist"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h3
        id={questionId}
        ref={questionRef}
        tabIndex={-1}
        className="mt-6 text-lg leading-snug font-normal text-midnight focus:outline-none sm:text-xl"
      >
        {area.question}
      </h3>

      <div role="group" aria-labelledby={questionId} className="mt-5 space-y-2.5">
        {area.options.map((option, optionIndex) => {
          const value = optionIndex + 1;
          const isSelected = selected === value;

          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(value)}
              className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                isSelected
                  ? "border-accent bg-accent-soft"
                  : "border-mist bg-paper hover:border-accent/50 hover:bg-mist/40"
              }`}
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full border text-[0.62rem] font-medium ${
                  isSelected
                    ? "border-accent bg-accent text-paper"
                    : "border-muted/35 text-muted"
                }`}
              >
                {isSelected ? <CheckIcon className="size-3" /> : letters[optionIndex]}
              </span>
              <span className="text-[0.9rem] leading-relaxed text-graphite">{option}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-mist pt-4">
        <button
          type="button"
          onClick={onBack}
          disabled={index === 0}
          className="text-sm font-medium text-muted transition-colors hover:text-midnight disabled:cursor-not-allowed disabled:opacity-40"
        >
          Back
        </button>
        <p className="text-xs text-muted">
          {index === total - 1 ? "Selecting shows your profile" : "Select one to continue"}
        </p>
      </div>
    </div>
  );
}

type ResultPanelProps = {
  profile: MaturityProfile;
  /** Deterministic text, or the model narrative once it arrives. */
  narrative: string;
  aiStatus: AiStatus;
  /** Null until the model responds; the deterministic fallback needs no action list. */
  aiActions: string[] | null;
  /** Drives the shimmer only; the placeholder itself shows while loading. */
  showSkeleton: boolean;
  onRestart: () => void;
  resultRef: RefObject<HTMLHeadingElement | null>;
};

function ResultPanel({
  profile,
  narrative,
  aiStatus,
  aiActions,
  showSkeleton,
  onRestart,
  resultRef,
}: ResultPanelProps) {
  const isLoading = aiStatus === "loading";
  const isAiNarrative = aiStatus === "ready";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.58rem] font-medium tracking-[0.18em] text-accent uppercase">
          Your indicative profile
        </p>
        <span className="rounded-full border border-mist px-2.5 py-1 text-[0.58rem] font-medium tracking-[0.12em] text-muted uppercase">
          {profile.score} / 4 · {profile.stageLabel}
        </span>
      </div>

      <h3
        ref={resultRef}
        tabIndex={-1}
        className="mt-3 text-xl leading-snug font-normal text-midnight focus:outline-none sm:text-2xl"
      >
        Stage {profile.stage} of 4 — {profile.stageLabel}
      </h3>

      <ol className="mt-4 grid grid-cols-4 gap-1.5" aria-label="Maturity stages">
        {STAGE_LABELS.map((label, stageIndex) => {
          const value = stageIndex + 1;
          const isCurrent = value === profile.stage;
          const isPassed = value < profile.stage;

          return (
            <li
              key={label}
              className={`rounded-md border px-2 py-2 text-center text-[0.6rem] font-medium tracking-[0.06em] uppercase ${
                isCurrent
                  ? "border-accent bg-accent text-paper"
                  : isPassed
                    ? "border-accent/30 bg-accent-soft text-accent"
                    : "border-mist text-muted"
              }`}
              aria-current={isCurrent ? "step" : undefined}
            >
              {label}
            </li>
          );
        })}
      </ol>

      <div
        className="mt-6 rounded-xl border border-mist bg-mist/30 p-4"
        aria-busy={isLoading || undefined}
        aria-live="polite"
      >
        <p className="text-[0.55rem] font-medium tracking-[0.16em] text-muted uppercase">
          {isLoading ? "Analysing your responses" : isAiNarrative ? "AI-written summary" : "Summary"}
        </p>
        {isLoading ? (
          <div aria-hidden="true" className="mt-2.5 space-y-2">
            <SkeletonLine width="w-full" pulse={showSkeleton} />
            <SkeletonLine width="w-11/12" pulse={showSkeleton} />
            <SkeletonLine width="w-4/5" pulse={showSkeleton} />
          </div>
        ) : (
          <p className="mt-2 text-[0.9rem] leading-relaxed text-graphite">{narrative}</p>
        )}
      </div>

      <div className="mt-6">
        <p className="text-[0.55rem] font-medium tracking-[0.16em] text-muted uppercase">
          Across eight planning areas
        </p>
        <ul className="mt-3 space-y-2">
          {profile.areas.map((item) => {
            const isGap = profile.gaps.some((gap) => gap.id === item.id);

            return (
              <li key={item.id} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 sm:grid-cols-[7rem_1fr]">
                <span className="text-[0.72rem] text-muted">{item.short}</span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist">
                    <span
                      className={`block h-full rounded-full ${isGap ? "bg-accent" : "bg-midnight/60"}`}
                      style={{ width: `${(item.score / 4) * 100}%` }}
                    />
                  </span>
                  <span className="w-3 text-right text-[0.68rem] tabular-nums text-muted">
                    {item.score}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-6">
        <p className="flex items-center gap-1.5 text-[0.55rem] font-medium tracking-[0.16em] text-muted uppercase">
          <TrendIcon className="size-3.5 text-accent" />
          Where to focus first
        </p>
        <ol className="mt-3 space-y-2.5">
          {profile.gaps.map((gap, gapIndex) => (
            <li key={gap.id} className="rounded-xl border border-mist p-3.5">
              <p className="text-[0.82rem] font-medium text-midnight">
                {gapIndex + 1}. {gap.name}
              </p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">{gap.ahead}</p>
            </li>
          ))}
        </ol>
      </div>

      {isLoading ? (
        <div className="mt-6" aria-hidden="true">
          <p className="text-[0.55rem] font-medium tracking-[0.16em] text-muted uppercase">
            Suggested next steps
          </p>
          <div className="mt-2 space-y-2">
            <SkeletonLine width="w-10/12" pulse={showSkeleton} />
            <SkeletonLine width="w-9/12" pulse={showSkeleton} />
            <SkeletonLine width="w-11/12" pulse={showSkeleton} />
          </div>
        </div>
      ) : aiActions ? (
        <div className="mt-6">
          <p className="text-[0.55rem] font-medium tracking-[0.16em] text-muted uppercase">
            Suggested next steps
          </p>
          <ul className="mt-2 space-y-2">
            {aiActions.map((action) => (
              <li key={action} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-graphite">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {action}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-6 rounded-xl border border-accent/25 bg-accent-soft/60 p-4">
        <p className="text-[0.55rem] font-medium tracking-[0.16em] text-accent uppercase">
          Your agenda fit
        </p>
        <ul className="mt-2 space-y-2.5">
          {profile.agendaFit.map((entry) => (
            <li key={entry.session}>
              <p className="text-[0.82rem] font-medium text-midnight">{entry.title}</p>
              <p className="mt-0.5 text-[0.76rem] leading-relaxed text-muted">{entry.reason}</p>
            </li>
          ))}
        </ul>
        <a
          href="#agenda"
          className="mt-3 inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-accent underline-offset-4 hover:underline"
        >
          See the full run-of-show
          <ArrowRightIcon className="size-3.5" />
        </a>
      </div>

      <div className="mt-6 border-t border-mist pt-5">
        <RequestInvitationButton className="w-full" showArrow={false}>
          Request your invitation
        </RequestInvitationButton>
        <button
          type="button"
          onClick={onRestart}
          className="mt-3 w-full text-center text-sm font-medium text-muted underline-offset-4 hover:text-midnight hover:underline"
        >
          Retake the check
        </button>
      </div>
    </div>
  );
}

function SkeletonLine({ width, pulse }: { width: string; pulse: boolean }) {
  return (
    <div
      className={`h-3 rounded bg-muted/20 ${width} ${pulse ? "animate-pulse" : ""}`}
    />
  );
}
