import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { InteractiveGallery } from "@/components/gallery/InteractiveGallery";

export const metadata: Metadata = {
  title: "Event Gallery",
  description:
    "Explore campus life, science laboratory practicals, cultural celebrations, inter-house sports, and excursions at Liham Schools in Yaba, Lagos.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Campus Life"
        title="Event & Campus Gallery"
        subtitle="Explore moments from our classrooms, science labs, cultural showcases, sports days, and educational excursions across our Yaba campus."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />

      <section className="bg-surface-warm py-16 md:py-24">
        <Container>
          <InteractiveGallery />
        </Container>
      </section>

      <CtaBanner
        eyebrow="Experience Liham in Person"
        title="See Our Campus & Classrooms Firsthand"
        subtitle="Schedule a guided visit to our Iwaya, Yaba campus to meet our teachers and tour our classrooms, labs, and playground."
        primaryAction={{ label: "Apply Online Now", href: "/admissions#apply" }}
        secondaryAction={{ label: "Schedule a Visit", href: "/contact" }}
      />
    </>
  );
}
