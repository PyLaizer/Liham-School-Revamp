"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Building2 } from "lucide-react";
import { HERO_CONTENT } from "@/data/home";
import { SITE_INFO } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-gradient-to-br from-navy via-navy to-navy-light text-white lg:min-h-[600px]">
      {/* Subtle architectural Warm Gold hairline rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full border border-gold/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-16 h-72 w-72 rounded-full border border-gold/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-crimson/15 blur-3xl"
      />

      <Container className="relative z-10 grid grid-cols-1 items-center gap-10 py-14 pb-20 sm:py-16 sm:pb-24 lg:grid-cols-12 lg:gap-12 lg:py-20 lg:pb-28">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col items-start gap-5 lg:col-span-7 lg:gap-6"
        >
          <span className="inline-flex items-center rounded-full bg-gold-soft px-4 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
            {HERO_CONTENT.eyebrow}
          </span>

          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[56px] lg:leading-[1.1] text-balance">
            {HERO_CONTENT.title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-white/90 text-pretty">
            {HERO_CONTENT.subtitle}
          </p>

          <blockquote className="border-l-2 border-gold pl-4 font-serif text-sm italic text-gold-soft sm:text-base">
            &ldquo;...{SITE_INFO.motto}&rdquo;
          </blockquote>

          <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/admissions#apply"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-crimson-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto"
              >
                <span>Apply for Admission</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="#schools"
                className="inline-flex w-full items-center justify-center rounded-lg border border-white/40 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto"
              >
                Explore Our Schools
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Architectural Placeholder Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5"
        >
          <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-gold/40 bg-navy-dark/70 p-6 text-center shadow-xl backdrop-blur-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-navy-light/70 text-gold">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="text-xs font-semibold tracking-wider text-gold uppercase">
              {HERO_CONTENT.placeholderEyebrow}
            </span>
            <span className="text-sm text-white/80">
              {HERO_CONTENT.placeholderCaption}
            </span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
