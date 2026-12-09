import {
  BookOpenCheck,
  Compass,
  FlaskConical,
  Handshake,
} from "lucide-react";
import { ADVANTAGE_PILLARS, type AdvantagePillar } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

const PILLAR_ICONS: Record<AdvantagePillar["icon"], typeof BookOpenCheck> = {
  "book-open-check": BookOpenCheck,
  compass: Compass,
  "flask-conical": FlaskConical,
  handshake: Handshake,
};

export function WhyChooseSection() {
  return (
    <section className="bg-surface-warm py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="The Liham Advantage"
          title="Why Families Trust Liham Schools"
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <StaggerItem key={pillar.id} className="h-full">
                <article className="flex h-full flex-col gap-4 rounded-xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-soft text-navy">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground sm:text-base text-pretty">
                    {pillar.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
