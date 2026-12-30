import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { Reveal } from "@/components/MotionPrimitives";
import { ProductCard } from "@/components/ProductCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { COLLECTIONS, PRODUCTS } from "@/data/products";
import { SITE_CONFIG } from "@/config/site";
import { formatPrice } from "@/lib/format";

export default function HomePage() {
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

  return (
    <>
      {/* 1. Full-Screen Cinematic Hero */}
      <HeroSection />

      {/* 2. Featured Collections — Asymmetric Editorial Spread (Dark Brown) */}
      <section
        id="collections"
        className="bg-brown py-24 sm:py-32 border-b border-pale-gold/14"
      >
        <div className="site-container">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
            <div className="max-w-xl">
              <p className="eyebrow text-gold/90 mb-3.5">Curated Chapters</p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-champagne leading-[1.02]">
                Explore by Silhouette
              </h2>
            </div>
            <p className="text-sm sm:text-[0.95rem] font-light text-pale-gold-muted max-w-sm leading-relaxed">
              Four foundational families designed to move effortlessly between
              quiet daytime tailoring and warm evening light.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14">
            {/* Large Primary Feature — Rings */}
            <Reveal className="md:col-span-7">
              <Link
                href={`/shop?category=${COLLECTIONS[0].category}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden border border-pale-gold/16 bg-brown-dark">
                  <img
                    src={COLLECTIONS[0].image}
                    alt={COLLECTIONS[0].title}
                    className="w-full h-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/65 via-transparent to-transparent" />
                  <span className="absolute top-5 left-5 font-display text-xl text-pale-gold/90">
                    {COLLECTIONS[0].index}
                  </span>
                </div>
                <div className="pt-5 flex items-baseline justify-between gap-4 border-b border-pale-gold/16 pb-4">
                  <div>
                    <h3 className="font-display text-3xl font-light text-champagne group-hover:text-gold transition-colors">
                      {COLLECTIONS[0].title}
                    </h3>
                    <p className="text-sm font-light text-pale-gold-muted mt-1">
                      {COLLECTIONS[0].description}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-pale-gold-dim group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              </Link>
            </Reveal>

            {/* Offset Vertical Feature — Necklaces */}
            <Reveal delay={0.12} className="md:col-span-5 md:mt-16">
              <Link
                href={`/shop?category=${COLLECTIONS[1].category}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden border border-pale-gold/16 bg-brown-dark">
                  <img
                    src={COLLECTIONS[1].image}
                    alt={COLLECTIONS[1].title}
                    className="w-full h-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-5 left-5 font-display text-xl text-pale-gold/90">
                    {COLLECTIONS[1].index}
                  </span>
                </div>
                <div className="pt-5 flex items-baseline justify-between gap-4 border-b border-pale-gold/16 pb-4">
                  <div>
                    <h3 className="font-display text-3xl font-light text-champagne group-hover:text-gold transition-colors">
                      {COLLECTIONS[1].title}
                    </h3>
                    <p className="text-sm font-light text-pale-gold-muted mt-1">
                      {COLLECTIONS[1].subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-pale-gold-dim group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              </Link>
            </Reveal>

            {/* Left Offset Square — Earrings */}
            <Reveal delay={0.08} className="md:col-span-5">
              <Link
                href={`/shop?category=${COLLECTIONS[2].category}`}
                className="group block"
              >
                <div className="relative aspect-square overflow-hidden border border-pale-gold/16 bg-brown-dark">
                  <img
                    src={COLLECTIONS[2].image}
                    alt={COLLECTIONS[2].title}
                    className="w-full h-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-5 left-5 font-display text-xl text-pale-gold/90">
                    {COLLECTIONS[2].index}
                  </span>
                </div>
                <div className="pt-5 flex items-baseline justify-between gap-4 border-b border-pale-gold/16 pb-4">
                  <div>
                    <h3 className="font-display text-3xl font-light text-champagne group-hover:text-gold transition-colors">
                      {COLLECTIONS[2].title}
                    </h3>
                    <p className="text-sm font-light text-pale-gold-muted mt-1">
                      {COLLECTIONS[2].subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-pale-gold-dim group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              </Link>
            </Reveal>

            {/* Wide Right Feature — Bracelets */}
            <Reveal delay={0.16} className="md:col-span-7 md:mt-10">
              <Link
                href={`/shop?category=${COLLECTIONS[3].category}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden border border-pale-gold/16 bg-brown-dark">
                  <img
                    src={COLLECTIONS[3].image}
                    alt={COLLECTIONS[3].title}
                    className="w-full h-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-5 left-5 font-display text-xl text-pale-gold/90">
                    {COLLECTIONS[3].index}
                  </span>
                </div>
                <div className="pt-5 flex items-baseline justify-between gap-4 border-b border-pale-gold/16 pb-4">
                  <div>
                    <h3 className="font-display text-3xl font-light text-champagne group-hover:text-gold transition-colors">
                      {COLLECTIONS[3].title}
                    </h3>
                    <p className="text-sm font-light text-pale-gold-muted mt-1">
                      {COLLECTIONS[3].description}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-pale-gold-dim group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Bestsellers — Contrasting Pale Gold Editorial Band */}
      <section className="bg-pale-gold text-espresso py-24 sm:py-32">
        <div className="site-container">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 mb-12 border-b border-espresso/18">
            <div>
              <p className="eyebrow text-brown mb-3">Signature Pieces</p>
              <h2 className="font-display text-4xl sm:text-5xl font-light text-espresso leading-tight">
                Most Returned To
              </h2>
            </div>
            <Link
              href="/shop?sort=bestsellers"
              className="group inline-flex items-center gap-2.5 eyebrow text-espresso hover:text-brown transition-colors"
            >
              <span>View all 16 pieces</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
            {bestsellers.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.07}>
                <ProductCard product={product} variant="light" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Editorial Brand Story — Deep Espresso Narrative Split */}
      <section className="bg-espresso text-pale-gold py-24 sm:py-32 border-b border-pale-gold/14">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 relative">
            <div className="relative">
              <div className="hidden sm:block absolute -top-4 -left-4 w-full h-full border border-pale-gold/18 pointer-events-none" />
              <div className="relative aspect-[4/5] sm:aspect-[5/6] overflow-hidden border border-pale-gold/20 bg-brown-dark">
                <img
                  src="/images/ring-stack.jpg"
                  alt="Brushed 18K gold vermeil and sterling silver stacking bands resting on travertine stone"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="eyebrow text-[10px] text-pale-gold-dim mt-4">
                Solstice Stacking Trio — Travertine Study, Cairo
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 space-y-8">
            <div>
              <p className="eyebrow text-gold/90 mb-4">The House</p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-light text-champagne leading-[1.06]">
                Weight, restraint, and the patience of warm metal.
              </h2>
            </div>

            <p className="text-[0.98rem] font-light leading-relaxed text-pale-gold-muted max-w-xl">
              {SITE_CONFIG.brand.name} begins with proportion rather than ornament.
              Each ring, hoop, and ribbon chain is proportioned to feel balanced in the
              hand and quiet against the skin—finished in small batches so subtle
              satin brushes and mirror bevels remain unmistakable up close.
            </p>

            {/* Hairline specification ledger — editorial alternative to icon boxes */}
            <dl className="border-t border-pale-gold/18 divide-y divide-pale-gold/14 max-w-xl">
              <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <dt className="eyebrow text-[10px] text-pale-gold-dim">
                  18K Gold Vermeil
                </dt>
                <dd className="text-sm font-light text-pale-gold">
                  2.5 microns of 18K gold over solid 925 sterling silver
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <dt className="eyebrow text-[10px] text-pale-gold-dim">
                  Gold-Plated Brass
                </dt>
                <dd className="text-sm font-light text-pale-gold">
                  Lightweight everyday silhouettes sealed against humidity
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <dt className="eyebrow text-[10px] text-pale-gold-dim">
                  Sterling Silver
                </dt>
                <dd className="text-sm font-light text-pale-gold">
                  Solid 925 silver hand-buffed to a soft mirror sheen
                </dd>
              </div>
            </dl>

            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 rounded-full border border-pale-gold/45 px-7 py-3 text-sm font-light text-pale-gold hover:border-gold hover:text-gold transition-colors"
              >
                <span>Read our story</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Gifting Section — Warm Champagne Inset Band */}
      <section className="bg-brown py-24 sm:py-32">
        <div className="site-container">
          <div className="bg-champagne text-espresso grid grid-cols-1 lg:grid-cols-12 overflow-hidden border border-pale-gold/30">
            <Reveal className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between gap-10">
              <div className="space-y-5">
                <p className="eyebrow text-brown">Presented for Keeping</p>
                <h2 className="font-display text-4xl sm:text-5xl font-light text-espresso leading-[1.06]">
                  Thoughtful Gifting, <span className="italic">Unrushed</span>
                </h2>
                <p className="text-[0.96rem] font-light leading-relaxed text-ink-on-light-muted max-w-md">
                  Every order arrives in a deep espresso keepsake box lined with
                  champagne suede and an unbleached linen travel pouch. Add
                  signature ribbon wrapping and a printed message card at checkout.
                </p>
              </div>

              <div className="space-y-6">
                <div className="pt-5 border-t border-espresso/15 flex flex-wrap gap-x-10 gap-y-4 text-sm">
                  <div>
                    <p className="eyebrow text-[10px] text-brown mb-1">
                      Complimentary Delivery
                    </p>
                    <p className="font-normal">
                      Orders over {formatPrice(SITE_CONFIG.currency.freeShippingThreshold)}
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow text-[10px] text-brown mb-1">
                      Gift Wrapping
                    </p>
                    <p className="font-normal">
                      {formatPrice(SITE_CONFIG.currency.giftWrapFee)} at checkout
                    </p>
                  </div>
                </div>

                <Link
                  href="/shop?sort=price-asc"
                  className="group inline-flex items-center gap-3 bg-espresso text-pale-gold px-7 py-3.5 eyebrow text-[10.5px] hover:bg-brown transition-colors"
                >
                  <span>Shop Under EGP 3,000</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 relative min-h-[340px] lg:min-h-full">
              <img
                src="/images/ring-dome.jpg"
                alt="Sterling silver dome ring resting softly on champagne silk fabric"
                className="w-full h-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Quiet Newsletter Band */}
      <section className="bg-brown-dark text-pale-gold py-20 sm:py-24 border-t border-pale-gold/14">
        <div className="site-container max-w-3xl text-center">
          <Reveal className="space-y-6">
            <p className="eyebrow text-gold/90">Letters from the Atelier</p>
            <h2 className="font-display text-3xl sm:text-5xl font-light text-champagne leading-tight">
              First notice of new chapters and private releases.
            </h2>
            <p className="text-sm font-light text-pale-gold-muted max-w-md mx-auto">
              Occasional dispatches on sculptural studies, care notes, and seasonal
              openings in Cairo.
            </p>
            <div className="pt-4 max-w-md mx-auto text-left">
              <NewsletterForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
