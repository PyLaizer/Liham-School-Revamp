import type { Metadata } from "next";
import { Eye, Landmark, Target, User } from "lucide-react";
import {
  ABOUT_STORY,
  CORE_VALUES,
  PROPRIETRESS_PROFILE,
  VISION_MISSION,
} from "@/data/about";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { InteractiveMilestonesTimeline } from "@/components/about/InteractiveMilestonesTimeline";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the heritage, Vision, Mission, Nine Core Values, and leadership of Liham Schools in Yaba, Lagos, founded on January 11, 1988.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Heritage"
        title="About Liham Schools"
        subtitle="Providing academic excellence, sound moral character, and purposeful leadership in Yaba, Lagos since January 11, 1988."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* 1. Our Founding Story */}
      <section className="bg-background py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="flex flex-col items-start gap-5 lg:col-span-7">
              <span className="text-xs font-semibold tracking-wider text-crimson uppercase">
                {ABOUT_STORY.eyebrow}
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl text-balance">
                {ABOUT_STORY.title}
              </h2>
              {ABOUT_STORY.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-foreground text-pretty"
                >
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <span className="rounded-full border border-gold/30 bg-gold-soft px-4 py-1.5 text-sm font-semibold text-navy tabular-nums">
                  1988 Founded
                </span>
                <span className="rounded-full border border-border-subtle bg-surface-warm px-4 py-1.5 text-sm font-semibold text-navy">
                  <AnimatedCounter target={16} suffix=" Pioneer Pupils" />
                </span>
                <span className="rounded-full border border-border-subtle bg-surface-warm px-4 py-1.5 text-sm font-semibold text-navy">
                  <AnimatedCounter target={38} suffix="+ Years of Impact" />
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-5">
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 rounded-2xl border border-navy-light bg-navy p-8 text-center text-white shadow-md">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-navy-light text-gold">
                  <Landmark className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="max-w-xs text-sm text-white/85">
                  {ABOUT_STORY.placeholderCaption}
                </span>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* 2. Proprietress Full Profile & Welcome */}
      <section className="bg-surface-warm py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="relative lg:col-span-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-2.5 h-12 w-12 rounded-tl-xl border-t-4 border-l-4 border-gold"
              />
              <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 rounded-2xl border border-navy/20 bg-background p-8 text-center shadow-md">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold-soft text-navy">
                  <User className="h-7 w-7" aria-hidden="true" />
                </div>
                <span className="max-w-xs text-sm font-medium text-foreground">
                  {PROPRIETRESS_PROFILE.portraitPlaceholder}
                </span>
              </div>
            </FadeIn>

            <FadeIn
              delay={0.08}
              className="flex flex-col items-start gap-5 lg:col-span-8"
            >
              <span className="text-xs font-semibold tracking-wider text-crimson uppercase">
                {PROPRIETRESS_PROFILE.eyebrow}
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl text-balance">
                {PROPRIETRESS_PROFILE.title}
              </h2>
              <blockquote className="border-l-4 border-crimson py-1 pl-5 font-serif text-lg italic leading-relaxed text-navy sm:text-xl text-pretty">
                &ldquo;{PROPRIETRESS_PROFILE.quote}&rdquo;
              </blockquote>
              <p className="text-base leading-relaxed text-foreground text-pretty">
                {PROPRIETRESS_PROFILE.bio}
              </p>
              <div className="flex flex-col pt-1">
                <span className="font-serif text-xl font-semibold text-navy">
                  {PROPRIETRESS_PROFILE.name}
                </span>
                <span className="text-sm text-foreground/80">
                  {PROPRIETRESS_PROFILE.role}
                </span>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* 3. Vision & Mission */}
      <section className="bg-background py-16 md:py-24">
        <Container>
          <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <StaggerItem className="h-full">
              <article className="flex h-full flex-col gap-4 rounded-2xl bg-navy p-8 text-white shadow-md transition-transform duration-200 motion-safe:hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-gold/40 bg-navy-light text-gold">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-white">
                  {VISION_MISSION.vision.title}
                </h2>
                <p className="text-base leading-relaxed text-white/90 text-pretty">
                  {VISION_MISSION.vision.statement}
                </p>
              </article>
            </StaggerItem>

            <StaggerItem className="h-full">
              <article className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-surface-warm p-8 shadow-sm transition-transform duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-gold/40 bg-gold-soft text-crimson">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-navy">
                  {VISION_MISSION.mission.title}
                </h2>
                <p className="text-base leading-relaxed text-foreground text-pretty">
                  {VISION_MISSION.mission.statement}
                </p>
              </article>
            </StaggerItem>
          </StaggerContainer>
        </Container>
      </section>

      {/* 4. Our Nine Core Values */}
      <section className="bg-surface-warm py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Our Nine Core Values"
            subtitle="Nine enduring principles shape every lesson, school policy, and student relationship at Liham Schools."
          />

          <StaggerContainer
            staggerDelay={0.05}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {CORE_VALUES.map((value) => (
              <StaggerItem key={value.number} className="h-full">
                <article className="flex h-full flex-col gap-3 rounded-xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-1 hover:border-gold/60 hover:shadow-md">
                  <span className="self-start rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold tracking-wider text-navy tabular-nums">
                    {value.number}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted sm:text-base text-pretty">
                    {value.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 5. Heritage & Milestones Timeline */}
      <section className="bg-background py-16 md:py-24">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col gap-12">
            <SectionHeading
              eyebrow="Track Record"
              title="Milestones Across the Decades"
              subtitle="Select any milestone below to explore Liham Schools' academic honours, awards, and community impact."
            />
            <InteractiveMilestonesTimeline />
          </div>
        </Container>
      </section>

      {/* 6. CTA Banner */}
      <CtaBanner
        eyebrow="Admissions in Progress"
        title="Begin Your Child's Journey at Liham Schools"
        subtitle="Applications are open for Nursery, Primary, and High School. Apply online today or meet the dedicated educators guiding our classrooms."
        primaryAction={{ label: "Apply Online Now", href: "/admissions#apply" }}
        secondaryAction={{ label: "Meet Our Staff", href: "/staff" }}
      />
    </>
  );
}
