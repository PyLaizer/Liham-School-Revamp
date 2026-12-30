"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Building2 } from "lucide-react";
import { HERO_CONTENT } from "@/data/home";
import { SITE_INFO } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-gradient-to-br from-hero-gold-start via-hero-gold-mid to-hero-gold-end text-navy lg:min-h-[600px]">
      {/* Animated translucent white & Heritage Red ambient rings */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -14, 10, 0],
                y: [0, 16, -8, 0],
                scale: [1, 1.04, 0.98, 1],
              }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full border-2 border-white/40 will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 16, -10, 0],
                y: [0, -14, 10, 0],
                scale: [1, 0.96, 1.05, 1],
              }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-20 right-16 h-72 w-72 rounded-full border border-heritage-red/15 will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 12, 0],
                scale: [1, 1.15, 1],
                opacity: [0.25, 0.45, 0.25],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-12 left-1/3 h-64 w-64 rounded-full bg-white/30 blur-3xl will-change-transform"
      />

      <Container className="relative z-10 grid grid-cols-1 items-center gap-10 py-14 pb-20 sm:py-16 sm:pb-24 lg:grid-cols-12 lg:gap-12 lg:py-20 lg:pb-28">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col items-start gap-5 lg:col-span-7 lg:gap-6"
        >
          <span className="inline-flex items-center rounded-full bg-heritage-red px-4 py-1 text-xs font-semibold tracking-wider text-white uppercase shadow-sm">
            {HERO_CONTENT.eyebrow}
          </span>

          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-[56px] lg:leading-[1.1] text-balance">
            {HERO_CONTENT.titlePrefix}
            <span className="text-heritage-red">
              {HERO_CONTENT.titleHighlight}
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-foreground text-pretty">
            {HERO_CONTENT.subtitle}
          </p>

          <blockquote className="rounded-r-lg border-l-4 border-sunlit-gold-rich bg-white/90 px-4 py-2.5 font-serif text-sm italic text-navy shadow-sm sm:text-base">
            &ldquo;...{SITE_INFO.motto}&rdquo;
          </blockquote>

          <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/admissions#apply"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-heritage-red px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-heritage-red-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-hero-gold-mid sm:w-auto"
              >
                <span>Apply for Admission</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="#schools"
                className="inline-flex w-full items-center justify-center rounded-lg border-2 border-heritage-red bg-white px-6 py-2.5 text-sm font-semibold text-heritage-red shadow-sm transition-colors duration-150 hover:bg-heritage-red-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-hero-gold-mid sm:w-auto"
              >
                Explore Our Schools
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Editorial Placeholder Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl bg-gradient-to-br from-heritage-red via-sunlit-gold to-sunlit-gold-rich p-1 shadow-lg">
            <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-br from-white to-sunlit-gold-soft p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-sunlit-gold bg-heritage-red-soft text-heritage-red">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold tracking-wider text-heritage-red-hover uppercase">
                {HERO_CONTENT.placeholderEyebrow}
              </span>
              <span className="text-sm text-foreground">
                {HERO_CONTENT.placeholderCaption}
              </span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
