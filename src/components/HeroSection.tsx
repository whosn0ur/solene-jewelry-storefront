"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

export function HeroSection() {
  const { hero } = SITE_CONFIG;

  return (
    <section
      aria-label="Hero showcase"
      className="relative min-h-[100svh] w-full bg-espresso overflow-hidden flex flex-col justify-between"
    >
      {/* Background Photograph — sculptural gold cuff on reflective dark water */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <motion.img
          src="/images/hero.jpg"
          alt="Sculptural hammered 18K gold cuff bracelet resting on still reflective dark water"
          initial={{ scale: 1.05, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: EASE_EDITORIAL }}
          className="w-full h-full object-cover object-[72%_52%] sm:object-[68%_50%]"
        />

        {/* Deep brown directional scrim to guarantee crisp headline contrast on the left */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(92deg, rgba(38,22,9,0.92) 0%, rgba(56,34,15,0.72) 34%, rgba(67,41,19,0.28) 58%, rgba(44,26,11,0.34) 100%)",
          }}
        />

        {/* Subtle bottom grounding gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(to top, rgba(44,26,11,0.92) 0%, rgba(44,26,11,0.35) 55%, transparent 100%)",
          }}
        />

        {/* Soft diagonal animated golden sunbeam overlay */}
        <div
          className="hero-light-ray absolute -top-1/3 right-[5%] w-[52vw] h-[160vh] blur-2xl"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(241,217,168,0.12) 45%, rgba(255,195,77,0.18) 55%, transparent 100%)",
          }}
        />

        {/* Gentle water shimmer plane across lower-right reflection zone */}
        <div
          className="hero-water-shimmer absolute bottom-[8%] right-[6%] w-[46vw] h-[18vh] rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,195,77,0.2) 0%, rgba(241,217,168,0.06) 55%, transparent 80%)",
          }}
        />
      </div>

      {/* Top spacer for fixed slim navigation */}
      <div className="h-[4.5rem] shrink-0" />

      {/* Main Content Area */}
      <div className="relative z-10 site-container flex-1 flex items-center py-12 lg:py-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-end gap-12">
          {/* Left Editorial Headline Block */}
          <div className="lg:col-span-7 xl:col-span-6 pb-4 lg:pb-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE_EDITORIAL }}
              className="flex items-center gap-4 mb-7"
            >
              <span className="block w-8 h-px bg-gold/65" />
              <span className="eyebrow text-pale-gold/85">{hero.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.25, ease: EASE_EDITORIAL }}
              className="font-display font-light text-champagne tracking-[0.04em] leading-[0.9] text-[clamp(3.6rem,9.2vw,7.4rem)]"
            >
              <span className="block">{hero.headlineLine1}</span>
              <span className="relative inline-flex items-baseline gap-3 sm:gap-5">
                <span className="italic font-normal text-pale-gold">
                  {hero.headlineLine2}
                </span>
                {/* Delicate 4-point star glint inspired by editorial gold light */}
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 sm:w-5 sm:h-5 text-gold shrink-0 -translate-y-4 sm:-translate-y-7 opacity-85"
                  aria-hidden="true"
                >
                  <path d="M12 1.5l1.9 8.6L22.5 12l-8.6 1.9L12 22.5l-1.9-8.6L1.5 12l8.6-1.9L12 1.5z" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.42, ease: EASE_EDITORIAL }}
              className="mt-7 max-w-md text-[0.96rem] sm:text-base font-light leading-relaxed text-pale-gold/85"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.58, ease: EASE_EDITORIAL }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <Link
                href={hero.ctaHref}
                className="group inline-flex items-center gap-3.5 rounded-full border border-pale-gold/55 bg-espresso/45 px-7 py-3.5 text-sm font-light tracking-[0.06em] text-champagne hover:border-gold hover:bg-gold hover:text-espresso transition-all duration-400"
              >
                <span>{hero.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 stroke-[1.35] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/about"
                className="eyebrow text-pale-gold/80 hover:text-gold border-b border-pale-gold/25 hover:border-gold pb-1 transition-colors"
              >
                Our Story
              </Link>
            </motion.div>
          </div>

          {/* Right Slim Side Panel with Detail Thumbnail (desktop) */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.65, ease: EASE_EDITORIAL }}
            className="hidden lg:flex lg:col-span-3 lg:col-start-10 justify-end"
          >
            <div className="w-48 border-l border-pale-gold/22 pl-5 py-1 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-light text-pale-gold/90">
                  {hero.sideIndex}
                </span>
                <span className="w-8 h-px bg-pale-gold/25" />
              </div>

              <div className="space-y-1">
                <p className="eyebrow text-[10px] text-pale-gold/90">
                  {hero.sideTitle}
                </p>
                <p className="text-xs font-light text-pale-gold-muted">
                  {hero.sideSubtitle}
                </p>
              </div>

              <Link
                href={hero.sideDetailHref}
                className="group block focus-visible:outline-gold"
              >
                <div className="aspect-square w-full overflow-hidden border border-pale-gold/25 bg-brown-dark mb-3">
                  <img
                    src="/images/hero.jpg"
                    alt="Detail of the Nile Fold Cuff"
                    className="w-full h-full object-cover object-[76%_48%] scale-125 transition-transform duration-700 group-hover:scale-[1.35]"
                  />
                </div>
                <p className="text-[11px] leading-relaxed text-pale-gold-muted group-hover:text-champagne transition-colors">
                  {hero.sideDetailCaption}
                </p>
              </Link>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Subtle Bottom Hairline Status Strip */}
      <div className="relative z-10 border-t border-pale-gold/14">
        <div className="site-container py-4 flex items-center justify-between text-[11px] text-pale-gold-muted/85">
          <span className="eyebrow text-[9.5px] text-pale-gold-dim">
            {SITE_CONFIG.brand.originCity}
          </span>
          <span className="hidden sm:inline eyebrow text-[9.5px] text-pale-gold-dim">
            18K Gold Vermeil · Gold-Plated · Sterling Silver
          </span>
          <Link
            href="#collections"
            className="eyebrow text-[9.5px] text-pale-gold/80 hover:text-gold transition-colors"
          >
            Scroll to explore
          </Link>
        </div>
      </div>
    </section>
  );
}
