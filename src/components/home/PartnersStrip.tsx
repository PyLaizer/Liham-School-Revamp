import { SCHOOL_PARTNERS } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function PartnersStrip() {
  return (
    <section
      aria-label="In Partnership With"
      className="border-y border-border-warm bg-background py-10 sm:py-12"
    >
      <Container>
        <FadeIn className="flex flex-col items-center gap-6">
          <span className="text-xs font-semibold tracking-wider text-heritage-red uppercase">
            In Partnership With
          </span>
          <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {SCHOOL_PARTNERS.map((partner) => (
              <li
                key={partner.name}
                title={partner.name}
                className="rounded-full border border-border-warm bg-sunlit-ivory px-5 py-2 text-sm font-semibold text-navy shadow-sm transition-colors duration-150 hover:border-sunlit-gold"
              >
                {partner.shortName}
              </li>
            ))}
          </ul>
        </FadeIn>
      </Container>
    </section>
  );
}
