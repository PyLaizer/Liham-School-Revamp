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
      className="scroll-mt-20 bg-background pt-14 pb-16 sm:pt-16 md:pt-20 md:pb-24"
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
            const isGold = division.surfaceVariant === "gold";

            return (
              <StaggerItem key={division.id} className="h-full">
                <Link
                  href={division.href}
                  className={`group flex h-full flex-col overflow-hidden rounded-xl border border-border-warm bg-background shadow-sm transition-all duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 motion-safe:hover:-translate-y-1 ${
                    isGold
                      ? "hover:border-sunlit-gold"
                      : "hover:border-royal-sky"
                  }`}
                >
                  {/* 16:10 Editorial Placeholder Media Frame */}
                  <div
                    className={`flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 border-b p-6 text-center transition-colors duration-200 ${
                      isGold
                        ? "border-sunlit-gold/30 bg-gradient-to-br from-sunlit-gold-card to-sunlit-gold-card-end text-navy"
                        : "border-royal-sky/20 bg-gradient-to-br from-royal-sky-soft to-royal-sky-mid text-navy"
                    }`}
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full border-2 bg-white shadow-sm transition-transform duration-200 motion-safe:group-hover:scale-105 ${
                        isGold
                          ? "border-sunlit-gold text-heritage-red"
                          : "border-royal-sky/30 text-royal-sky"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-medium text-navy">
                      {division.placeholderLabel}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div className="flex flex-col gap-3">
                      <span
                        className={`self-start rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wider uppercase ${
                          isGold
                            ? "border-sunlit-gold/40 bg-sunlit-gold-soft text-navy"
                            : "border-royal-sky/25 bg-royal-sky-soft text-royal-sky"
                        }`}
                      >
                        {division.badge}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-navy">
                        {division.title}
                      </h3>
                      <p className="text-base leading-relaxed text-foreground text-pretty">
                        {division.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-heritage-red">
                      <span>{division.ctaLabel}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:translate-x-1"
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
