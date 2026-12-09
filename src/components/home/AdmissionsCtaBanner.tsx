import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function AdmissionsCtaBanner() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white md:py-24">
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
      />

      <Container className="relative z-10">
        <FadeIn className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <span className="inline-flex items-center rounded-full bg-gold-soft px-4 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
            Admissions in Progress
          </span>

          <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Begin Your Child&apos;s Journey at Liham Schools
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-white/85 text-pretty">
            Applications are open for Nursery, Primary, and High School. Apply
            online today or visit our Yaba, Lagos campus to meet our educators.
          </p>

          <div className="flex w-full flex-col justify-center gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/admissions#apply"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto"
            >
              <span>Apply Online Now</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-lg border border-white/40 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto"
            >
              Contact &amp; Book a Visit
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
