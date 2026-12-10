"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ACADEMIC_CALENDAR_TERMS } from "@/data/admissions";

export function AcademicCalendarTabs() {
  const [activeId, setActiveId] = useState<string>(
    ACADEMIC_CALENDAR_TERMS[0]?.id ?? ""
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeTerm =
    ACADEMIC_CALENDAR_TERMS.find((t) => t.id === activeId) ??
    ACADEMIC_CALENDAR_TERMS[0];
  if (!activeTerm) return null;

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % ACADEMIC_CALENDAR_TERMS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        (index - 1 + ACADEMIC_CALENDAR_TERMS.length) %
        ACADEMIC_CALENDAR_TERMS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = ACADEMIC_CALENDAR_TERMS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const next = ACADEMIC_CALENDAR_TERMS[nextIndex];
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
        aria-label="Academic Terms"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
      >
        {ACADEMIC_CALENDAR_TERMS.map((term, index) => {
          const isActive = term.id === activeTerm.id;
          const tabId = `calendar-tab-${term.id}`;
          const panelId = `calendar-panel-${term.id}`;

          return (
            <button
              key={term.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={isActive ? panelId : undefined}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(term.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`relative rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
                isActive
                  ? "border-transparent text-white"
                  : "border-border-subtle bg-background text-navy hover:border-navy/40 hover:bg-surface-warm"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="academic-calendar-pill"
                  className="absolute inset-0 rounded-full bg-navy"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{term.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTerm.id}
          id={`calendar-panel-${activeTerm.id}`}
          role="tabpanel"
          aria-labelledby={`calendar-tab-${activeTerm.id}`}
          tabIndex={0}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
          className="overflow-hidden rounded-xl border border-border-subtle shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <caption className="sr-only">
                {activeTerm.label} Academic Calendar Milestones
              </caption>
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold">
                    Milestone
                  </th>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold">
                    Provisional Window
                  </th>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-sm sm:text-base">
                {activeTerm.milestones.map((row, idx) => (
                  <tr
                    key={row.milestone}
                    className={
                      idx % 2 === 0 ? "bg-background" : "bg-surface-warm"
                    }
                  >
                    <td className="px-6 py-4 font-semibold text-navy">
                      {row.milestone}
                    </td>
                    <td className="px-6 py-4 text-foreground tabular-nums">
                      {row.window}
                    </td>
                    <td className="px-6 py-4 text-foreground/80">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
