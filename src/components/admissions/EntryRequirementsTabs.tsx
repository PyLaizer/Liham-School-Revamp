"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, CheckCircle2 } from "lucide-react";
import { ENTRY_DIVISIONS } from "@/data/admissions";

export function EntryRequirementsTabs() {
  const [activeId, setActiveId] = useState<string>(ENTRY_DIVISIONS[0]?.id ?? "");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeDivision =
    ENTRY_DIVISIONS.find((div) => div.id === activeId) ?? ENTRY_DIVISIONS[0];
  if (!activeDivision) return null;

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % ENTRY_DIVISIONS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + ENTRY_DIVISIONS.length) % ENTRY_DIVISIONS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = ENTRY_DIVISIONS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const next = ENTRY_DIVISIONS[nextIndex];
      if (next) {
        setActiveId(next.id);
        tabRefs.current[nextIndex]?.focus();
      }
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div
        role="tablist"
        aria-label="Entry Requirements by Division"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
      >
        {ENTRY_DIVISIONS.map((division, index) => {
          const isActive = division.id === activeDivision.id;
          const tabId = `entry-tab-${division.id}`;
          const panelId = `entry-panel-${division.id}`;

          return (
            <button
              key={division.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={isActive ? panelId : undefined}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(division.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
                isActive
                  ? "border-transparent text-white"
                  : "border-border-subtle bg-background text-navy hover:border-navy/40 hover:bg-surface-warm"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="entry-requirements-pill"
                  className="absolute inset-0 rounded-full bg-navy"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{division.tabLabel}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeDivision.id}
          id={`entry-panel-${activeDivision.id}`}
          role="tabpanel"
          aria-labelledby={`entry-tab-${activeDivision.id}`}
          tabIndex={0}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
          className="grid grid-cols-1 items-start gap-8 rounded-2xl border border-border-subtle bg-background p-6 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy sm:p-8 lg:grid-cols-12"
        >
          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <span className="rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
              {activeDivision.badge}
            </span>
            <h3 className="font-serif text-2xl font-semibold text-navy">
              {activeDivision.title}
            </h3>
            <p className="text-base leading-relaxed text-foreground text-pretty">
              {activeDivision.description}
            </p>
            <ul className="flex flex-col gap-2.5 pt-1 text-sm text-foreground sm:text-base">
              {activeDivision.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-gold"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-border-subtle bg-surface-warm p-6 lg:col-span-5">
            <h4 className="font-serif text-xl font-semibold text-navy">
              Required Documents
            </h4>
            <ul className="flex flex-col gap-3 text-sm leading-relaxed text-foreground sm:text-base">
              {activeDivision.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-gold"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
