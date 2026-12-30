import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Discover the story, material philosophy, and quiet craft behind ${SITE_CONFIG.brand.name}.`,
};

export default function AboutPage() {
  return (
    <div className="bg-brown text-pale-gold pt-[7rem] sm:pt-[8rem]">
      {/* Opening */}
      <section className="site-container pb-20 sm:pb-24 border-b border-pale-gold/16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="eyebrow text-gold/90">About {SITE_CONFIG.brand.name}</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-champagne leading-[1.02]">
              Sculpted for the quiet hours of the day.
            </h1>
          </div>
          <p className="lg:col-span-5 text-base font-light text-pale-gold-muted leading-relaxed">
            Founded in {SITE_CONFIG.brand.originCity} in {SITE_CONFIG.brand.foundedYear},
            {" "}{SITE_CONFIG.brand.name} explores how weight, shadow, and gentle curvature
            shape jewelry meant to live alongside linen, tailored wool, and bare skin.
          </p>
        </div>
      </section>

      {/* Editorial Feature */}
      <section className="bg-espresso py-20 sm:py-28 border-b border-pale-gold/14">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] overflow-hidden border border-pale-gold/20 bg-brown-dark">
              <img
                src="/images/ring-wave.jpg"
                alt="Duna Wave Signet ring standing on matte taupe stone"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-7 max-w-xl">
            <p className="eyebrow text-pale-gold-dim">01 · Design Language</p>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-champagne leading-tight">
              Fewer lines, deeper reflections.
            </h2>
            <p className="text-[0.98rem] font-light text-pale-gold-muted leading-relaxed">
              Rather than chasing seasonal excess, our catalog stays intentionally
              focused. Every curve is refined on wax prototypes until light rolls
              across the surface without interruption—whether cast in 18K gold vermeil,
              sealed gold-plated brass, or solid 925 sterling silver.
            </p>
            <p className="text-[0.98rem] font-light text-pale-gold-muted leading-relaxed">
              Inner edges are softly rounded for comfort across long days, and every
              hoop is balanced hollow to carry visual presence without heaviness.
            </p>
          </div>
        </div>
      </section>

      {/* Light Materials Ledger */}
      <section className="bg-pale-gold text-espresso py-20 sm:py-28">
        <div className="site-container">
          <div className="max-w-2xl mb-14">
            <p className="eyebrow text-brown mb-3">02 · Honest Materials</p>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-espresso">
              What touches your skin matters.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-espresso/20 divide-y md:divide-y-0 md:divide-x divide-espresso/20">
            <div className="py-8 md:pr-8 space-y-3">
              <p className="font-display text-3xl font-light">18K Gold Vermeil</p>
              <p className="text-sm font-light text-ink-on-light-muted leading-relaxed">
                A thick 2.5-micron layer of 18-karat gold bonded over solid 925
                sterling silver. Warm in tone, resilient, and designed for heirloom
                everyday rotation.
              </p>
            </div>
            <div className="py-8 md:px-8 space-y-3">
              <p className="font-display text-3xl font-light">Gold-Plated Brass</p>
              <p className="text-sm font-light text-ink-on-light-muted leading-relaxed">
                Accessible silhouettes crafted in recycled brass plated with 18K gold
                and finished with a protective barrier to soften everyday wear.
              </p>
            </div>
            <div className="py-8 md:pl-8 space-y-3">
              <p className="font-display text-3xl font-light">Sterling Silver</p>
              <p className="text-sm font-light text-ink-on-light-muted leading-relaxed">
                Solid 925 sterling silver hand-buffed to a luminous mirror sheen.
                Cool, understated, and simple to refresh with a soft polishing cloth.
              </p>
            </div>
          </div>

          <div className="pt-12 mt-8 border-t border-espresso/15 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm font-light text-ink-on-light-muted">
              Note: This storefront is an editorial demo created for jewelry brand presentations.
            </p>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-3 bg-espresso text-pale-gold px-7 py-3.5 eyebrow text-[10.5px] hover:bg-brown transition-colors"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
