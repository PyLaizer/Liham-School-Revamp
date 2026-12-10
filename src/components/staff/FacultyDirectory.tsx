"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown, User } from "lucide-react";
import {
  FACULTY_PROFILES,
  STAFF_FILTER_TABS,
  type StaffCategory,
} from "@/data/staff";

export function FacultyDirectory() {
  const [activeCategory, setActiveCategory] = useState<StaffCategory>("all");
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const filteredProfiles =
    activeCategory === "all"
      ? FACULTY_PROFILES
      : FACULTY_PROFILES.filter(
          (profile) => profile.category === activeCategory
        );

  const toggleCard = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col gap-10">
      {/* Interactive Department Filter Group */}
      <div
        role="group"
        aria-label="Filter faculty by division"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {STAFF_FILTER_TABS.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setActiveCategory(tab.id);
                setExpandedCardId(null);
              }}
              className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 ${
                isActive
                  ? "text-white"
                  : "border border-border-subtle bg-background text-foreground hover:border-navy/40 hover:text-navy"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="staff-filter-tab"
                  className="absolute inset-0 rounded-full bg-navy"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Filtered Profile Grid */}
      {filteredProfiles.length === 0 ? (
        <div className="rounded-xl border border-border-subtle bg-background p-8 text-center text-sm text-muted">
          No faculty profiles found for this division.
        </div>
      ) : (
        <motion.div
          layout="position"
          className="relative grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProfiles.map((profile) => {
              const isNavyPlaceholder = profile.surfaceVariant === "navy";
              const isExpanded = expandedCardId === profile.id;
              const focusPanelId = `faculty-focus-${profile.id}`;

              return (
                <motion.article
                  key={profile.id}
                  layout="position"
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                  className="flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-background shadow-sm transition-shadow duration-200 hover:shadow-md"
                >
                  {/* 4:3 Portrait Placeholder */}
                  <div
                    className={`flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 p-6 text-center ${
                      isNavyPlaceholder
                        ? "bg-navy text-white"
                        : "border-b border-border-subtle bg-surface-warm text-navy"
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border ${
                        isNavyPlaceholder
                          ? "border-gold/40 bg-navy-light text-gold"
                          : "border-gold/40 bg-gold-soft text-navy"
                      }`}
                    >
                      <User className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`text-sm ${
                        isNavyPlaceholder ? "text-white/85" : "text-foreground"
                      }`}
                    >
                      Photo Placeholder
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div className="flex flex-col gap-2.5">
                      <span className="self-start rounded-full bg-crimson px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
                        {profile.department}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-navy">
                        {profile.name}
                      </h3>
                      <p className="text-sm font-medium text-muted">
                        {profile.role}
                      </p>
                      <p className="text-sm leading-relaxed text-foreground text-pretty">
                        {profile.summary}
                      </p>
                    </div>

                    {/* Interactive Expandable Key Focus Disclosure */}
                    <div className="border-t border-border-subtle pt-3">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={isExpanded ? focusPanelId : undefined}
                        onClick={() => toggleCard(profile.id)}
                        className="inline-flex w-full items-center justify-between rounded-lg py-1 text-xs font-semibold tracking-wider text-navy uppercase transition-colors duration-150 hover:text-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                      >
                        <span>Key Responsibilities &amp; Focus</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded
                              ? "motion-safe:rotate-180 text-crimson"
                              : "text-muted"
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            id={focusPanelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.2,
                              ease: [0.2, 0, 0, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-3 flex flex-col gap-2">
                              {profile.focusAreas.map((area) => (
                                <li
                                  key={area}
                                  className="flex items-start gap-2 text-xs leading-relaxed text-foreground"
                                >
                                  <CheckCircle2
                                    aria-hidden="true"
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                                  />
                                  <span>{area}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
