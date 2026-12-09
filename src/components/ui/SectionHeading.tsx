import { FadeIn } from "./MotionPrimitives";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <FadeIn
      className={`flex flex-col gap-2 ${
        isCentered ? "mx-auto max-w-2xl items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {eyebrow && (
        <span
          className={`text-xs font-semibold tracking-wider uppercase ${
            isDark ? "text-gold" : "text-crimson"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl font-bold tracking-tight sm:text-4xl text-balance ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-1 text-base leading-relaxed text-pretty ${
            isDark ? "text-white/80" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}
