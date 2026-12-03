type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ id, eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="text-[0.62rem] font-medium tracking-[0.22em] text-accent uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="mt-3 text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.08] font-extralight tracking-[-0.015em] text-midnight"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">{intro}</p>
      ) : null}
    </div>
  );
}
