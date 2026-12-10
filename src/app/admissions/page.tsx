import type { Metadata } from "next";
import {
  ClipboardCheck,
  FileText,
  GraduationCap,
  MailCheck,
  ShieldCheck,
} from "lucide-react";
import {
  ADMISSIONS_STEPS,
  CURRENT_ACADEMIC_SESSION,
  type AdmissionStep,
} from "@/data/admissions";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { EntryRequirementsTabs } from "@/components/admissions/EntryRequirementsTabs";
import { AcademicCalendarTabs } from "@/components/admissions/AcademicCalendarTabs";
import { AdmissionsApplicationForm } from "@/components/admissions/AdmissionsApplicationForm";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Apply online to Liham Schools in Yaba, Lagos. Review our 4-step enrollment process, division entry requirements, and 2026/2027 academic calendar.",
};

const STEP_ICONS: Record<AdmissionStep["icon"], typeof FileText> = {
  "file-text": FileText,
  "clipboard-check": ClipboardCheck,
  "mail-check": MailCheck,
  "graduation-cap": GraduationCap,
};

export default function AdmissionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Admissions Open"
        title="Admissions & Enrollment"
        subtitle="Welcoming promising young learners into Crèche, Montessori Nursery, Primary, and High School (JSS & SSS) in Yaba, Lagos."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Admissions" }]}
      />

      {/* 1. Step-by-Step Admissions Process */}
      <section className="bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="How to Apply"
            title="Four Simple Steps to Enrollment"
            subtitle="A clear, family-friendly admissions process designed to place every learner in the right classroom."
          />

          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSIONS_STEPS.map((step) => {
              const Icon = STEP_ICONS[step.icon];
              return (
                <StaggerItem key={step.number} className="h-full">
                  <article className="flex h-full flex-col gap-4 rounded-xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold tracking-wider text-navy tabular-nums">
                        {step.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-warm text-navy">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-navy">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted sm:text-base text-pretty">
                      {step.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Non-Discrimination Policy Callout */}
          <FadeIn>
            <div className="flex flex-col items-start gap-4 rounded-xl border border-border-subtle bg-surface-warm p-6 sm:flex-row sm:items-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-navy">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-sm leading-relaxed text-foreground sm:text-base">
                <strong className="font-semibold text-navy">
                  Inclusive Merit-Based Admissions Policy:
                </strong>{" "}
                Liham Schools admits qualified students on merit without
                discrimination of background, ethnicity, or creed.
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* 2. Entry Overview & Required Documents */}
      <section className="bg-surface-warm py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Entry Requirements"
            title="Placement & Required Documents"
            subtitle="Select a division below to review age guidelines, placement assessments, and required enrollment documents."
          />
          <EntryRequirementsTabs />
        </Container>
      </section>

      {/* 3. Academic Calendar Overview */}
      <section className="bg-background py-16 md:py-24">
        <Container>
          <div className="mx-auto flex max-w-5xl flex-col gap-10">
            <SectionHeading
              eyebrow={`${CURRENT_ACADEMIC_SESSION} Session`}
              title="Academic Calendar Overview"
              subtitle="Dates below are provisional and confirmed termly by school administration."
            />
            <AcademicCalendarTabs />
          </div>
        </Container>
      </section>

      {/* 4. Online Admissions Inquiry & Application Form */}
      <section
        id="apply"
        className="scroll-mt-20 bg-surface-warm py-16 md:py-24"
      >
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col gap-10">
            <SectionHeading
              eyebrow="Apply Online"
              title="Admissions Inquiry & Application Form"
              subtitle="Complete the form below to begin your child's enrollment. Our Admissions Office will respond within 1–2 working days."
            />
            <AdmissionsApplicationForm />
          </div>
        </Container>
      </section>
    </>
  );
}
