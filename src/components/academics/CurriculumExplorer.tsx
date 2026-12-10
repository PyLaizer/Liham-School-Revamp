"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, CheckCircle2, Sparkles } from "lucide-react";
import type { CurriculumTab } from "@/data/academics";

interface CurriculumExplorerProps {
  tabs: CurriculumTab[];
  ariaLabel: string;
  layoutIdPrefix: string;
  sidebarVariant: "warm" | "navy";
}

export function CurriculumExplorer({
  tabs,
  ariaLabel,
  layoutIdPrefix,
  sidebarVariant,
}: CurriculumExplorerProps) {
  const [activeId, setActiveId] = useState<string>(tabs[0]?.id ?? "");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
  if (!activeTab) return null;

  const isNavySidebar = sidebarVariant === "navy";

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      if (nextTab) {
        setActiveId(nextTab.id);
        tabRefs.current[nextIndex]?.focus();
      }
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* WAI-ARIA Horizontal Pill Tab Bar */}
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
      >
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTab.id;
          const tabButtonId = `${layoutIdPrefix}-tab-${tab.id}`;
          const panelId = `${layoutIdPrefix}-panel-${tab.id}`;

          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabButtonId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={isActive ? panelId : undefined}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`relative rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
                isActive
                  ? "border-transparent text-white"
                  : "border-border-subtle bg-background text-navy hover:border-navy/40 hover:bg-surface-warm"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={`${layoutIdPrefix}-active-pill`}
                  className="absolute inset-0 rounded-full bg-navy"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{tab.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Detail Panel */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab.id}
          id={`${layoutIdPrefix}-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`${layoutIdPrefix}-tab-${activeTab.id}`}
          tabIndex={0}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
          className="grid grid-cols-1 items-start gap-8 rounded-2xl border border-border-subtle bg-background p-6 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy sm:p-8 lg:grid-cols-12"
        >
          {/* Left: Stage / Track Overview + Subjects Checklist */}
          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <span className="rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
              {activeTab.badge}
            </span>

            <h3 className="font-serif text-2xl font-semibold text-navy">
              {activeTab.title}
            </h3>

            <p className="text-base leading-relaxed text-foreground text-pretty">
              {activeTab.description}
            </p>

            <ul className="grid w-full grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
              {activeTab.subjects.map((subject) => (
                <li
                  key={subject}
                  className="flex items-center gap-2 text-sm text-foreground sm:text-base"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-gold"
                  />
                  <span>{subject}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Outcomes / Exam Readiness Sidebar */}
          <div
            className={`flex flex-col gap-4 rounded-xl p-6 lg:col-span-5 ${
              isNavySidebar
                ? "bg-navy text-white"
                : "border border-border-subtle bg-surface-warm text-foreground"
            }`}
          >
            <h4
              className={`font-serif text-xl font-semibold ${
                isNavySidebar ? "text-white" : "text-navy"
              }`}
            >
              {activeTab.sidebarTitle}
            </h4>

            <ul className="flex flex-col gap-3 text-sm leading-relaxed sm:text-base">
              {activeTab.sidebarItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  {isNavySidebar ? (
                    <Check
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                    />
                  ) : (
                    <Sparkles
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-crimson"
                    />
                  )}
                  <span className={isNavySidebar ? "text-white/90" : "text-foreground"}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={activeTab.sidebarCtaHref}
              className={`group mt-1 inline-flex items-center gap-1.5 rounded text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 ${
                isNavySidebar
                  ? "text-gold hover:text-gold-soft focus-visible:ring-gold"
                  : "text-crimson hover:text-crimson-hover focus-visible:ring-navy"
              }`}
            >
              <span>{activeTab.sidebarCtaLabel}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
