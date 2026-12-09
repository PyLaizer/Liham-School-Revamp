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
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

const GALLERY_ICONS: Record<GalleryPreviewItem["icon"], typeof Microscope> = {
  microscope: Microscope,
  flag: Flag,
  trophy: Trophy,
  monitor: Monitor,
  utensils: Utensils,
  bus: Bus,
};

export function GalleryPreviewSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <Container className="flex flex-col gap-10">
        {/* Split Header */}
        <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold tracking-wider text-crimson uppercase">
              Campus Life
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Moments at Liham Schools
            </h2>
          </div>

          <Link
            href="/gallery"
            className="group inline-flex self-start items-center justify-center gap-2 rounded-lg border border-navy bg-transparent px-5 py-2.5 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-surface-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 sm:self-auto"
          >
            <span>View Full Gallery</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
            />
          </Link>
        </FadeIn>

        {/* 3x2 Desktop / 2-col Mobile Editorial Placeholder Grid */}
        <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {GALLERY_PREVIEW_ITEMS.map((item) => {
            const Icon = GALLERY_ICONS[item.icon];
            const isNavy = item.tone === "navy";

            return (
              <StaggerItem key={item.id}>
                <Link
                  href="/gallery"
                  className={`group flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-xl border p-4 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 sm:p-6 ${
                    isNavy
                      ? "border-navy-light bg-navy text-white"
                      : "border-border-subtle bg-surface-warm text-navy"
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-110 sm:h-14 sm:w-14 ${
                      isNavy
                        ? "border-gold/40 bg-navy-light text-gold"
                        : "border-gold/40 bg-gold-soft text-navy"
                    }`}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`text-xs font-semibold sm:text-sm ${
                      isNavy ? "text-white" : "text-navy"
                    }`}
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
