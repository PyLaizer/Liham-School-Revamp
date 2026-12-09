import { Award, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { HIGHLIGHT_STATS, type HighlightStat } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

const ICON_MAP: Record<HighlightStat["icon"], typeof Award> = {
  award: Award,
  "graduation-cap": GraduationCap,
  users: Users,
  "shield-check": ShieldCheck,
};

export function HighlightsStrip() {
  return (
    <section
      aria-label="Key School Highlights"
      className="relative z-20 -mt-10 sm:-mt-12"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-10 bottom-0 -z-10 bg-surface-warm sm:top-12"
      />
      <Container>
        <StaggerContainer className="grid grid-cols-2 gap-4 rounded-xl border border-border-subtle bg-background p-5 shadow-md sm:gap-6 sm:p-6 lg:grid-cols-4 lg:p-7">
          {HIGHLIGHT_STATS.map((stat) => {
            const Icon = ICON_MAP[stat.icon];
            return (
              <StaggerItem
                key={stat.id}
                className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-start sm:gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-navy">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-lg font-bold text-navy sm:text-xl lg:text-[22px]">
                    {stat.numericTarget !== undefined ? (
                      <AnimatedCounter
                        target={stat.numericTarget}
                        suffix={stat.suffix}
                      />
                    ) : (
                      stat.staticValue
                    )}
                  </span>
                  <span className="text-xs leading-snug text-muted sm:text-sm">
                    {stat.sublabel}
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
