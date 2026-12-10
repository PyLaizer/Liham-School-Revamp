import type { Metadata } from "next";
import { Blocks, BookOpen, Compass, Monitor, Sun } from "lucide-react";
import {
  NURSERY_PRIMARY_FACILITIES,
  NURSERY_PRIMARY_OVERVIEW,
  NURSERY_PRIMARY_STAGES,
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
  title: "Nursery & Primary School",
  description:
    "Explore Liham Schools' Montessori Nursery and Primary (Basic 1–6) curriculum, facilities, and learning outcomes in Yaba, Lagos.",
};

const FACILITY_ICONS: Record<
  Extract<CampusFacility["icon"], "blocks" | "monitor" | "sun" | "compass">,
  typeof Blocks
> = {
  blocks: Blocks,
  monitor: Monitor,
  sun: Sun,
  compass: Compass,
};

export default function NurseryPrimaryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Montessori & Primary"
        title="Nursery & Primary School"
        subtitle="Building joyful curiosity, strong literacy and numeracy, and sound moral habits from Crèche and Montessori Nursery through Basic 6."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academics" },
          { label: "Nursery & Primary" },
        ]}
      />

      {/* 1. Montessori & Early Foundation Overview */}
      <section className="bg-background py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="flex flex-col items-start gap-5 lg:col-span-7">
              <span className="text-xs font-semibold tracking-wider text-crimson uppercase">
                {NURSERY_PRIMARY_OVERVIEW.eyebrow}
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl text-balance">
                {NURSERY_PRIMARY_OVERVIEW.title}
              </h2>
              {NURSERY_PRIMARY_OVERVIEW.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-foreground text-pretty"
                >
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {NURSERY_PRIMARY_OVERVIEW.chips.map((chip, index) => (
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
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="max-w-xs text-sm text-white/85">
                  {NURSERY_PRIMARY_OVERVIEW.placeholderCaption}
                </span>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* 2. Interactive Learning Stages Explorer */}
      <section className="bg-surface-warm py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Curriculum Progression"
            title="Learning Stages & Core Focus"
            subtitle="Explore how our curriculum builds confidence, literacy, and independent thinking from early childhood to Primary 6."
          />

          <CurriculumExplorer
            tabs={NURSERY_PRIMARY_STAGES}
            ariaLabel="Primary Learning Stages"
            layoutIdPrefix="nursery-primary"
            sidebarVariant="warm"
          />
        </Container>
      </section>

      {/* 3. Key Facilities & Student Life */}
      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Campus Environment"
            title="Spaces Built for Discovery"
          />

          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {NURSERY_PRIMARY_FACILITIES.map((facility) => {
              const Icon =
                FACILITY_ICONS[
                  facility.icon as keyof typeof FACILITY_ICONS
                ] ?? Blocks;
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
        eyebrow="Enrollment Open"
        title="Give Your Child a Strong Start at Liham Schools"
        subtitle="Applications are open for Crèche, Montessori Nursery, and Primary 1–6 in Yaba, Lagos."
        primaryAction={{ label: "Apply Online Now", href: "/admissions#apply" }}
        secondaryAction={{
          label: "Explore High School",
          href: "/academics/high-school",
        }}
      />
    </>
  );
}
