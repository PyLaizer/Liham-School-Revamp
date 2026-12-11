"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  BookOpen,
  Bus,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  HeartHandshake,
  Maximize2,
  Mic,
  Monitor,
  Music,
  Sparkles,
  Sun,
  Trophy,
  Utensils,
  X,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryIconName,
} from "@/data/gallery";

const GALLERY_ICON_MAP: Record<GalleryIconName, typeof FlaskConical> = {
  "flask-conical": FlaskConical,
  sparkles: Sparkles,
  trophy: Trophy,
  monitor: Monitor,
  utensils: Utensils,
  bus: Bus,
  music: Music,
  "book-open": BookOpen,
  sun: Sun,
  "heart-handshake": HeartHandshake,
  mic: Mic,
  award: Award,
};

export function InteractiveGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const isLightboxOpen = activeIndex !== null;
  const activeItem =
    activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const showPrev = () => {
    if (activeIndex === null || filteredItems.length === 0) return;
    setActiveIndex(
      (activeIndex - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const showNext = () => {
    if (activeIndex === null || filteredItems.length === 0) return;
    setActiveIndex((activeIndex + 1) % filteredItems.length);
  };

  // Lock body scroll, manage focus, trap Tab, and handle keyboard navigation while lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;

    document.body.classList.add("overflow-hidden");

    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
        requestAnimationFrame(() => lastTriggerRef.current?.focus());
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null || filteredItems.length === 0
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null || filteredItems.length === 0
            ? null
            : (prev + 1) % filteredItems.length
        );
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.classList.remove("overflow-hidden");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, filteredItems.length]);

  const ActiveModalIcon = activeItem ? GALLERY_ICON_MAP[activeItem.icon] : null;

  return (
    <div className="flex flex-col gap-10">
      {/* Category Filter Bar */}
      <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const label =
              category.id === "all"
                ? `${category.label} (${GALLERY_ITEMS.length})`
                : category.label;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category.id);
                  setActiveIndex(null);
                }}
                className={`relative rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
                  isActive
                    ? "border-transparent text-white"
                    : "border-border-subtle bg-background text-navy hover:border-navy/40 hover:bg-background/80"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    className="absolute inset-0 rounded-full bg-navy"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-sm text-foreground/80">
          Select any moment to open the lightbox viewer
        </span>
      </div>

      {/* Filtered 3-Column Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-border-subtle bg-background p-10 text-center text-sm text-muted">
          No gallery moments found in this category.
        </div>
      ) : (
        <motion.div
          layout="position"
          className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const Icon = GALLERY_ICON_MAP[item.icon];
              const isNavy = item.tone === "navy";

              return (
                <motion.div
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                >
                  <button
                    type="button"
                    onClick={(e) => openLightbox(index, e.currentTarget)}
                    aria-label={`View ${item.title} in lightbox`}
                    className={`group flex aspect-[4/3] w-full flex-col justify-between rounded-2xl border p-6 text-left shadow-sm transition-all duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                      isNavy
                        ? "border-navy-light bg-navy text-white hover:border-gold focus-visible:ring-gold"
                        : "border-border-subtle bg-background text-foreground hover:border-navy focus-visible:ring-navy"
                    }`}
                  >
                    <span className="flex w-full items-center justify-between gap-2">
                      <span className="rounded-full bg-gold-soft px-3 py-1 text-[11px] font-semibold tracking-wider text-navy uppercase">
                        {item.categoryLabel}
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full opacity-80 transition-opacity duration-150 group-hover:opacity-100 ${
                          isNavy
                            ? "bg-navy-light text-gold"
                            : "bg-surface-warm text-navy"
                        }`}
                      >
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </span>

                    <span className="my-auto flex items-center justify-center">
                      <span
                        className={`flex h-14 w-14 items-center justify-center rounded-full border transition-transform duration-200 motion-safe:group-hover:scale-110 ${
                          isNavy
                            ? "border-gold/40 bg-navy-light text-gold"
                            : "border-gold/40 bg-gold-soft text-navy"
                        }`}
                      >
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </span>
                    </span>

                    <span className="flex flex-col gap-1">
                      <span
                        className={`font-serif text-xl font-semibold leading-snug ${
                          isNavy ? "text-white" : "text-navy"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span
                        className={`line-clamp-1 text-sm ${
                          isNavy ? "text-white/85" : "text-muted"
                        }`}
                      >
                        {item.shortCaption}
                      </span>
                    </span>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Interactive Modal Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && ActiveModalIcon && (
          <div
            key="gallery-lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Backdrop */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-navy-dark/80 backdrop-blur-sm"
            />

            {/* Lightbox Dialog */}
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              aria-describedby="lightbox-description"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-navy-light bg-background shadow-2xl"
            >
              {/* Top Media Showcase Frame */}
              <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-navy to-navy-light p-8 text-center text-white">
                <span className="absolute left-5 top-5 rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
                  {activeItem.categoryLabel}
                </span>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-navy-dark/60 text-white transition-colors duration-150 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-navy-dark/60 text-gold">
                  <ActiveModalIcon className="h-9 w-9" aria-hidden="true" />
                </div>

                <span className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                  Campus Photo Placeholder • Liham Schools
                </span>
              </div>

              {/* Caption & Controls Footer */}
              <div className="flex flex-col gap-5 p-6 sm:p-7">
                <div className="flex flex-col gap-2">
                  <h2
                    id="lightbox-title"
                    className="font-serif text-2xl font-bold text-navy"
                  >
                    {activeItem.title}
                  </h2>
                  <p
                    id="lightbox-description"
                    className="text-sm leading-relaxed text-foreground sm:text-base text-pretty"
                  >
                    {activeItem.fullCaption}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="text-sm font-semibold text-navy tabular-nums">
                    {activeIndex + 1} / {filteredItems.length}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous gallery item"
                      className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-background px-3.5 py-2 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-surface-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next gallery item"
                      className="inline-flex items-center gap-1 rounded-lg bg-navy px-3.5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
