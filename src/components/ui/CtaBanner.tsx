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
}

export function CtaBanner({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
      />

      <Container className="relative z-10">
        <FadeIn className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <span className="inline-flex items-center rounded-full bg-gold-soft px-4 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
            {eyebrow}
          </span>

          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            {title}
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-white/85 text-pretty">
            {subtitle}
          </p>

          <div className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Link
              href={primaryAction.href}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto"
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
                className="inline-flex w-full items-center justify-center rounded-lg border border-white/40 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto"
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
