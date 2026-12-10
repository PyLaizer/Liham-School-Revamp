import type { Metadata } from "next";
import { FlaskConical, Monitor, Trophy, Utensils } from "lucide-react";
import {
  HIGH_SCHOOL_FACILITIES,
  HIGH_SCHOOL_OVERVIEW,
  HIGH_SCHOOL_TRACKS,
  type CampusFacility,
} from "@/data/academics";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { CurriculumExplorer } from "@/components/academics/CurriculumExplorer";

export const metadata: Metadata = {
  title: "Liham High School",
  description:
    "Discover Liham High School's JSS 1–SSS 3 Ministry of Education curriculum across Science, Arts, and Commercial tracks with BECE, WAEC, and NECO preparation.",
};

const FACILITY_ICONS: Record<
  Extract<
    CampusFacility["icon"],
    "flask-conical" | "monitor" | "utensils" | "trophy"
  >,
  typeof FlaskConical
> = {
  "flask-conical": FlaskConical,
  monitor: Monitor,
  utensils: Utensils,
  trophy: Trophy,
};

export default function HighSchoolPage() {
  return (
    <>
      <PageBanner
        eyebrow="JSS 1 – SSS 3"
        title="Liham High School"
        subtitle="A broad-based Ministry of Education secondary curriculum combining academic rigour, practical laboratories, and principled student leadership."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academics" },
          { label: "High School" },
        ]}
      />

      {/* 1. Secondary Education Overview */}
      <section className="bg-background py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="flex flex-col items-start gap-5 lg:col-span-7">
              <span className="text-xs font-semibold tracking-wider text-crimson uppercase">
                {HIGH_SCHOOL_OVERVIEW.eyebrow}
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl text-balance">
                {HIGH_SCHOOL_OVERVIEW.title}
              </h2>
              {HIGH_SCHOOL_OVERVIEW.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-foreground text-pretty"
                >
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {HIGH_SCHOOL_OVERVIEW.chips.map((chip, index) => (
                  <span
                    key={chip}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold text-navy ${
                      index === 0
                        ? "border border-gold/30 bg-gold-soft"
                        : "border border-border-subtle bg-surface-warm"
                    }`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-5">
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 rounded-2xl border border-navy-light bg-navy p-8 text-center text-white shadow-md">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-navy-light text-gold">
                  <FlaskConical className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="max-w-xs text-sm text-white/85">
                  {HIGH_SCHOOL_OVERVIEW.placeholderCaption}
                </span>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* 2. Interactive Academic Tracks Explorer */}
      <section className="bg-surface-warm py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Academic Pathways"
            title="JSS & SSS Curriculum Tracks"
            subtitle="Explore our Junior Secondary foundation and Senior Secondary specialization pathways across Science, Arts, and Commercial studies."
          />

          <CurriculumExplorer
            tabs={HIGH_SCHOOL_TRACKS}
            ariaLabel="High School Curriculum Tracks"
            layoutIdPrefix="high-school"
            sidebarVariant="navy"
          />
        </Container>
      </section>

      {/* 3. Laboratories, Practicals & Co-Curriculars */}
      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Beyond the Textbook"
            title="Practical Learning & Student Life"
          />

          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HIGH_SCHOOL_FACILITIES.map((facility) => {
              const Icon =
                FACILITY_ICONS[
                  facility.icon as keyof typeof FACILITY_ICONS
                ] ?? FlaskConical;
              return (
                <StaggerItem key={facility.id} className="h-full">
                  <article className="flex h-full flex-col gap-4 rounded-xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-soft text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-navy">
                      {facility.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted sm:text-base text-pretty">
                      {facility.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </section>

      {/* 4. CTA Banner */}
      <CtaBanner
        eyebrow="Admissions in Progress"
        title="Take the Next Step Toward High School Distinction"
        subtitle="Applications are open for JSS 1–3 and SSS 1–2. Apply online today or review our merit-based admissions process."
        primaryAction={{ label: "Apply Online Now", href: "/admissions#apply" }}
        secondaryAction={{
          label: "View Admissions Process",
          href: "/admissions",
        }}
      />
    </>
  );
}
