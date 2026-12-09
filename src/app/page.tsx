import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsStrip } from "@/components/home/HighlightsStrip";
import { SchoolsSection } from "@/components/home/SchoolsSection";
import { ProprietressSection } from "@/components/home/ProprietressSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { GalleryPreviewSection } from "@/components/home/GalleryPreviewSection";
import { PartnersStrip } from "@/components/home/PartnersStrip";
import { AdmissionsCtaBanner } from "@/components/home/AdmissionsCtaBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HighlightsStrip />
      <SchoolsSection />
      <ProprietressSection />
      <WhyChooseSection />
      <GalleryPreviewSection />
      <PartnersStrip />
      <AdmissionsCtaBanner />
    </>
  );
}
