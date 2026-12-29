import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/MotionPrimitives";

interface CtaAction {
  label: string;
  href: string;
}

interface CtaBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryAction: CtaAction;
  secondaryAction?: CtaAction;
  variant?: "navy" | "crimson";
}

export function CtaBanner({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  variant = "navy",
}: CtaBannerProps) {
  const isCrimson = variant === "crimson";

  return (
    <section
      className={`relative overflow-hidden py-16 text-white md:py-24 ${
        isCrimson
          ? "bg-gradient-to-br from-heritage-red to-heritage-red-deep"
          : "bg-navy"
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl ${
          isCrimson ? "bg-sunlit-gold/20" : "bg-gold/10"
        }`}
      />

      <Container className="relative z-10">
        <FadeIn className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <span
            className={`inline-flex items-center rounded-full px-4 py-1 text-xs font-semibold tracking-wider text-navy uppercase shadow-sm ${
              isCrimson ? "bg-sunlit-gold" : "bg-gold-soft"
            }`}
          >
            {eyebrow}
          </span>

          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            {title}
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-white/90 text-pretty">
            {subtitle}
          </p>

          <div className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Link
              href={primaryAction.href}
              className={`group inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold shadow-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:w-auto ${
                isCrimson
                  ? "bg-sunlit-gold text-navy hover:bg-sunlit-gold-rich focus-visible:ring-white focus-visible:ring-offset-heritage-red-deep"
                  : "bg-crimson text-white hover:bg-crimson-hover focus-visible:ring-gold focus-visible:ring-offset-navy"
              }`}
            >
              <span>{primaryAction.label}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
              />
            </Link>

            {secondaryAction && (
              <Link
                href={secondaryAction.href}
                className={`inline-flex w-full items-center justify-center rounded-lg border bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:w-auto ${
                  isCrimson
                    ? "border-white/60 focus-visible:ring-sunlit-gold focus-visible:ring-offset-heritage-red-deep"
                    : "border-white/40 focus-visible:ring-gold focus-visible:ring-offset-navy"
                }`}
              >
                {secondaryAction.label}
              </Link>
            )}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
