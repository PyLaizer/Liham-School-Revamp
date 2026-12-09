import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import { SCHOOL_DIVISIONS, type SchoolDivision } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

const DIVISION_ICONS: Record<SchoolDivision["icon"], typeof BookOpen> = {
  "book-open": BookOpen,
  "graduation-cap": GraduationCap,
};

export function SchoolsSection() {
  return (
    <section
      id="schools"
      className="scroll-mt-20 bg-surface-warm pt-14 pb-16 sm:pt-16 md:pt-20 md:pb-24"
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Academic Divisions"
          title="Tailored Education for Every Stage"
          subtitle="Two seamlessly connected divisions in Yaba, Lagos, guiding every learner from early childhood curiosity to senior secondary distinction."
        />

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {SCHOOL_DIVISIONS.map((division) => {
            const Icon = DIVISION_ICONS[division.icon];
            const isNavyPlaceholder = division.surfaceVariant === "navy";

            return (
              <StaggerItem key={division.id} className="h-full">
                <Link
                  href={division.href}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border-subtle bg-background shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-navy hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                >
                  {/* 16:10 Editorial Placeholder Media Frame */}
                  <div
                    className={`flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 p-6 text-center transition-colors duration-200 ${
                      isNavyPlaceholder
                        ? "bg-navy text-white"
                        : "border-b border-border-subtle bg-surface-warm text-navy"
                    }`}
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-105 ${
                        isNavyPlaceholder
                          ? "border-gold/40 bg-navy-light text-gold"
                          : "border-gold/40 bg-gold-soft text-navy"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      className={`text-sm ${
                        isNavyPlaceholder ? "text-white/85" : "text-foreground"
                      }`}
                    >
                      {division.placeholderLabel}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div className="flex flex-col gap-3">
                      <span className="self-start rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
                        {division.badge}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-navy">
                        {division.title}
                      </h3>
                      <p className="text-base leading-relaxed text-foreground text-pretty">
                        {division.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson">
                      <span>{division.ctaLabel}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
