import Link from "next/link";
import {
  ArrowRight,
  Bus,
  Flag,
  Microscope,
  Monitor,
  Trophy,
  Utensils,
} from "lucide-react";
import { GALLERY_PREVIEW_ITEMS, type GalleryPreviewItem } from "@/data/home";
import { Container } from "@/components/ui/Container";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const GALLERY_ICONS: Record<GalleryPreviewItem["icon"], typeof Microscope> = {
  microscope: Microscope,
  flag: Flag,
  trophy: Trophy,
  monitor: Monitor,
  utensils: Utensils,
  bus: Bus,
};

const TILE_TONE_STYLES: Record<
  GalleryPreviewItem["tone"],
  { card: string; iconWrap: string; label: string }
> = {
  sky: {
    card: "border-royal-sky/25 bg-royal-sky-soft text-navy",
    iconWrap: "border-royal-sky/30 bg-white text-royal-sky",
    label: "text-navy",
  },
  "red-solid": {
    card: "border-heritage-red-hover bg-heritage-red text-white",
    iconWrap: "border-hero-gold-start/60 bg-white/15 text-hero-gold-start",
    label: "text-white",
  },
  "gold-card": {
    card: "border-sunlit-gold/40 bg-sunlit-gold-card text-navy",
    iconWrap: "border-sunlit-gold bg-white text-sunlit-gold-rich",
    label: "text-navy",
  },
  "white-sky": {
    card: "border-border-warm bg-background text-navy",
    iconWrap: "border-royal-sky/25 bg-royal-sky-soft text-royal-sky",
    label: "text-navy",
  },
  "gold-soft": {
    card: "border-sunlit-gold/40 bg-sunlit-gold-soft text-navy",
    iconWrap: "border-heritage-red/25 bg-heritage-red-soft text-heritage-red",
    label: "text-navy",
  },
  "red-gradient": {
    card: "border-heritage-red-hover bg-gradient-to-br from-heritage-red to-heritage-red-hover text-white",
    iconWrap: "border-hero-gold-start/60 bg-white/15 text-hero-gold-start",
    label: "text-white",
  },
};

export function GalleryPreviewSection() {
  return (
    <section className="border-t border-border-warm bg-sunlit-ivory py-16 md:py-24">
      <Container className="flex flex-col gap-10">
        {/* Split Header */}
        <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold tracking-wider text-heritage-red uppercase">
              Campus Life
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Moments at Liham Schools
            </h2>
          </div>

          <Link
            href="/gallery"
            className="group inline-flex self-start items-center justify-center gap-2 rounded-lg border-2 border-heritage-red bg-background px-5 py-2.5 text-sm font-semibold text-heritage-red transition-colors duration-150 hover:bg-heritage-red-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 sm:self-auto"
          >
            <span>View Full Gallery</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </FadeIn>

        {/* 3x2 Desktop / 2-col Mobile Colourful Editorial Placeholder Grid */}
        <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {GALLERY_PREVIEW_ITEMS.map((item) => {
            const Icon = GALLERY_ICONS[item.icon];
            const tone = TILE_TONE_STYLES[item.tone];

            return (
              <StaggerItem key={item.id}>
                <Link
                  href="/gallery"
                  className={`group flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-xl border p-4 text-center shadow-sm transition-all duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 motion-safe:hover:-translate-y-1 sm:p-6 ${tone.card}`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border transition-transform duration-200 motion-safe:group-hover:scale-110 sm:h-14 sm:w-14 ${tone.iconWrap}`}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`text-xs font-semibold sm:text-sm ${tone.label}`}
                  >
                    {item.title}
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
