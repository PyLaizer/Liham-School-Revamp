import type { Metadata } from "next";
import {
  Award,
  BookOpenCheck,
  GraduationCap,
  Handshake,
  HeartHandshake,
  MessageSquare,
  Users,
} from "lucide-react";
import {
  GROWTH_PILLARS,
  STAFF_HIGHLIGHTS,
  STAFF_PHILOSOPHY,
  type GrowthPillar,
  type StaffHighlight,
} from "@/data/staff";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBanner } from "@/components/ui/CtaBanner";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { FacultyDirectory } from "@/components/staff/FacultyDirectory";

export const metadata: Metadata = {
  title: "Our Staff",
  description:
    "Meet the experienced, qualified, and dedicated educators and leadership guiding Nursery, Primary, and High School students at Liham Schools.",
};

const HIGHLIGHT_ICONS: Record<StaffHighlight["icon"], typeof Award> = {
  award: Award,
  "book-open-check": BookOpenCheck,
  users: Users,
  handshake: Handshake,
};

const GROWTH_ICONS: Record<GrowthPillar["icon"], typeof GraduationCap> = {
  "graduation-cap": GraduationCap,
  "heart-handshake": HeartHandshake,
  "message-square": MessageSquare,
};

export default function StaffPage() {
  return (
    <>
      <PageBanner
        eyebrow="Dedicated Educators"
        title="Our Faculty & Staff"
        subtitle="Experienced, qualified, and compassionate educators committed to nurturing every child's academic independence and moral character."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Staff" }]}
      />

      {/* 1. Teaching Philosophy & Commitment */}
      <section className="bg-background py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="flex flex-col items-start gap-5 lg:col-span-7">
              <span className="text-xs font-semibold tracking-wider text-crimson uppercase">
                {STAFF_PHILOSOPHY.eyebrow}
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl text-balance">
                {STAFF_PHILOSOPHY.title}
              </h2>
              {STAFF_PHILOSOPHY.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-foreground text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              {STAFF_HIGHLIGHTS.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.icon];
                return (
                  <StaggerItem key={item.id} className="h-full">
                    <div className="flex h-full flex-col gap-3 rounded-xl border border-border-subtle bg-surface-warm p-5 transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:shadow-sm">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-soft text-navy">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-navy">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </Container>
      </section>

      {/* 2. Interactive Leadership & Department Heads Directory */}
      <section className="bg-surface-warm py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Leadership & Faculty"
            title="Guiding Every Division"
            subtitle="Meet the academic leadership and department heads overseeing instruction, student welfare, and campus standards across Liham Schools."
          />
          <FacultyDirectory />
        </Container>
      </section>

      {/* 3. Continuous Growth & Care */}
      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="How We Work"
            title="Continuous Growth & Care"
          />

          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {GROWTH_PILLARS.map((pillar) => {
              const Icon = GROWTH_ICONS[pillar.icon];
              return (
                <StaggerItem key={pillar.id} className="h-full">
                  <article className="flex h-full flex-col gap-4 rounded-xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-soft text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted sm:text-base text-pretty">
                      {pillar.description}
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
        eyebrow="Visit Our Campus"
        title="Want to Meet Our Educators in Person?"
        subtitle="Schedule a campus visit at 2, Yovi Street, Iwaya, Yaba, Lagos to tour our classrooms and speak with our academic leadership."
        primaryAction={{ label: "Apply Online Now", href: "/admissions#apply" }}
        secondaryAction={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
