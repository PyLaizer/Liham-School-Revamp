import { Award, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

const PILLARS = [
  {
    icon: Award,
    title: "Academic Rigour & Mastery",
    meta: "Nursery, Primary & Secondary Curriculum",
    description:
      "Structured small-class instruction prepares students from early Montessori discovery through WAEC and NECO examinations with confidence.",
  },
  {
    icon: HeartHandshake,
    title: "Character & Community Service",
    meta: "Co-Educational Values Since 1988",
    description:
      "Guided by our founding motto, we cultivate empathy, discipline, and civic responsibility across every classroom and co-curricular club.",
  },
];

export default function Home() {
  return (
    <>
      <PageBanner
        eyebrow="Our Heritage"
        title="Welcome to Liham Schools"
        subtitle="Nurturing academic excellence, integrity, and purposeful leadership in Yaba, Lagos since 1988."
        breadcrumbs={[{ label: "Home" }]}
      />

      <section className="bg-surface-warm py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Founded 1988"
            title="Our Institutional Pillars"
            subtitle="Built on more than three decades of dedicated teaching in Yaba, Lagos, our programmes balance intellectual rigour with compassionate mentorship."
          />

          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title} className="h-full">
                  <article className="flex h-full flex-col gap-4 rounded-xl border border-border-subtle bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold-soft text-navy">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <header className="flex flex-col gap-1">
                      <h3 className="font-serif text-xl font-semibold text-navy">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-muted">{pillar.meta}</p>
                    </header>
                    <p className="text-base leading-relaxed text-foreground text-pretty">
                      {pillar.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </section>
    </>
  );
}
