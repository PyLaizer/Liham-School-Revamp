"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { HERITAGE_MILESTONES } from "@/data/about";

export function InteractiveMilestonesTimeline() {
  const [expandedId, setExpandedId] = useState<string>(
    HERITAGE_MILESTONES[0]?.id ?? ""
  );

  const toggleMilestone = (id: string) => {
    setExpandedId((prev) => (prev === id ? "" : id));
  };

  if (HERITAGE_MILESTONES.length === 0) return null;

  return (
    <div className="relative border-l-2 border-border-subtle pl-7 sm:pl-10">
      <ol className="flex flex-col gap-6 sm:gap-8">
        {HERITAGE_MILESTONES.map((milestone) => {
          const isExpanded = expandedId === milestone.id;
          const isCrimson = milestone.accent === "crimson";
          const panelId = `milestone-panel-${milestone.id}`;

          return (
            <li key={milestone.id} className="relative">
              {/* Interactive timeline node */}
              <span
                aria-hidden="true"
                className={`absolute -left-7 top-5 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-background transition-transform duration-200 sm:-left-10 ${
                  isCrimson ? "bg-crimson" : "bg-gold"
                } ${isExpanded ? "motion-safe:scale-125 ring-4 ring-gold/25" : ""}`}
              />

              <div
                className={`rounded-xl border transition-all duration-200 ${
                  isExpanded
                    ? "border-navy/30 bg-surface-warm shadow-sm"
                    : "border-border-subtle bg-background hover:border-navy/20 hover:bg-surface-warm/60"
                }`}
              >
                <div className="p-5 sm:p-6">
                  <span
                    className={`block text-xs font-semibold tracking-wider uppercase tabular-nums ${
                      isCrimson ? "text-crimson" : "text-navy"
                    }`}
                  >
                    {milestone.era}
                  </span>

                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={isExpanded ? panelId : undefined}
                      onClick={() => toggleMilestone(milestone.id)}
                      className="flex w-full items-center justify-between gap-4 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
                    >
                      <span>{milestone.title}</span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-background text-navy transition-transform duration-200 ${
                          isExpanded
                            ? "motion-safe:rotate-180 border-navy/30 text-crimson"
                            : ""
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
                    {milestone.summary}
                  </p>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border-subtle/80 px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                        <p className="text-sm leading-relaxed text-foreground/85 sm:text-base text-pretty">
                          {milestone.details}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
