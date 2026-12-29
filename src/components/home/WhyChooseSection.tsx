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

const PILLAR_ACCENTS: Record<
  AdvantagePillar["accent"],
  { borderTop: string; iconBg: string }
> = {
  red: {
    borderTop: "border-t-heritage-red",
    iconBg: "bg-heritage-red-soft text-heritage-red",
  },
  gold: {
    borderTop: "border-t-sunlit-gold",
    iconBg: "bg-sunlit-gold-soft text-sunlit-gold-rich",
  },
  sky: {
    borderTop: "border-t-royal-sky",
    iconBg: "bg-royal-sky-soft text-royal-sky",
  },
};

export function WhyChooseSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="The Liham Advantage"
          title="Why Families Trust Liham Schools"
        />

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            const accent = PILLAR_ACCENTS[pillar.accent];

            return (
              <StaggerItem key={pillar.id} className="h-full">
                <article
                  className={`flex h-full flex-col gap-4 rounded-xl border border-border-warm border-t-4 bg-background p-6 shadow-sm transition-all duration-200 hover:shadow-md motion-safe:hover:-translate-y-1 ${accent.borderTop}`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg ${accent.iconBg}`}
                  >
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
