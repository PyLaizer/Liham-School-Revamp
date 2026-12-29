import Link from "next/link";
import { ArrowRight, User } from "lucide-react";
import { PROPRIETRESS_CONTENT } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function ProprietressSection() {
  return (
    <section className="border-y border-border-warm bg-sunlit-ivory py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Placeholder Frame (5 cols) */}
          <FadeIn className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 -left-2.5 h-12 w-12 rounded-tl-xl border-t-4 border-l-4 border-heritage-red"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-12 w-12 rounded-br-xl border-r-4 border-b-4 border-sunlit-gold"
            />
            <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 rounded-2xl border border-border-warm bg-background p-8 text-center shadow-md">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-sunlit-gold bg-sunlit-gold-soft text-heritage-red">
                <User className="h-7 w-7" aria-hidden="true" />
              </div>
              <span className="max-w-xs text-sm font-medium text-foreground">
                {PROPRIETRESS_CONTENT.portraitPlaceholder}
              </span>
            </div>
          </FadeIn>

          {/* Editorial Welcome Message (7 cols) */}
          <FadeIn
            delay={0.08}
            className="flex flex-col items-start gap-5 lg:col-span-7"
          >
            <span className="text-xs font-semibold tracking-wider text-heritage-red uppercase">
              {PROPRIETRESS_CONTENT.eyebrow}
            </span>

            <h2 className="font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl text-balance">
              {PROPRIETRESS_CONTENT.title}
            </h2>

            <blockquote className="rounded-r-lg border-l-4 border-sunlit-gold bg-sunlit-gold-soft/70 px-5 py-3 font-serif text-lg italic leading-relaxed text-navy sm:text-xl text-pretty">
              &ldquo;{PROPRIETRESS_CONTENT.quote}&rdquo;
            </blockquote>

            <p className="text-base leading-relaxed text-foreground text-pretty">
              {PROPRIETRESS_CONTENT.body}
            </p>

            <div className="flex flex-col pt-1">
              <span className="font-serif text-xl font-semibold text-navy">
                {PROPRIETRESS_CONTENT.name}
              </span>
              <span className="text-sm text-foreground">
                {PROPRIETRESS_CONTENT.role}
              </span>
            </div>

            <Link
              href="/about"
              className="group mt-1 inline-flex items-center justify-center gap-2 rounded-lg border-2 border-heritage-red bg-background px-6 py-2.5 text-sm font-semibold text-heritage-red transition-colors duration-150 hover:bg-heritage-red-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
            >
              <span>Read Our Full Story</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
