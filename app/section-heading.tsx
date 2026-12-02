type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow ? (
        <p className="text-[0.62rem] font-medium tracking-[0.22em] text-accent uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={`mt-3 text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.08] font-extralight tracking-[-0.015em] ${
          tone === "dark" ? "text-paper" : "text-midnight"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-4 text-[1.02rem] leading-relaxed ${
            tone === "dark" ? "text-paper/70" : "text-muted"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
