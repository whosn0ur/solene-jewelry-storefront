"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Heart, Ruler, ShoppingBag, X } from "lucide-react";
import { SIZE_GUIDE, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { SITE_CONFIG } from "@/config/site";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isInWishlist, hydrated } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "One Size");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string>("details");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const saved = hydrated && isInWishlist(product.id);

  const handleAdd = () => {
    addToCart(product.id, selectedSize, 1);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[6rem] sm:pt-[7rem] pb-24">
      <div className="site-container">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="eyebrow text-[10px] text-pale-gold-dim flex flex-wrap items-center gap-2 mb-8"
        >
          <Link href="/" className="hover:text-pale-gold transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-pale-gold transition-colors">
            Shop
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-pale-gold transition-colors capitalize"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-pale-gold">{product.name}</span>
        </nav>

        {/* Main Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/5] sm:aspect-[5/5] overflow-hidden border border-pale-gold/18 bg-brown-dark">
              <img
                src={product.images[activeImage]}
                alt={`${product.name} view ${activeImage + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                style={{
                  objectPosition:
                    activeImage === 0 ? (product.imagePosition ?? "center") : "center",
                }}
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3 sm:gap-4">
                {product.images.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`aspect-square overflow-hidden border transition-colors ${
                      activeImage === idx
                        ? "border-gold"
                        : "border-pale-gold/18 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover"
                      style={{
                        objectPosition:
                          idx === 0 ? (product.imagePosition ?? "center") : "center",
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div className="border-b border-pale-gold/16 pb-6 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-[10px] text-gold/90">
                  {product.material}
                </p>
                {product.isNew && (
                  <span className="eyebrow text-[9.5px] px-2.5 py-0.5 border border-pale-gold/30 text-pale-gold">
                    New Chapter
                  </span>
                )}
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-light text-champagne leading-[1.05]">
                {product.name}
              </h1>

              <p className="font-display text-2xl sm:text-[1.75rem] text-pale-gold tabular-nums pt-1">
                {formatPrice(product.price)}
              </p>

              <p className="text-sm font-light text-pale-gold-muted leading-relaxed pt-2">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-[10px] text-pale-gold-dim">
                  Size: <span className="text-pale-gold">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-pale-gold-muted hover:text-gold transition-colors underline underline-offset-4 decoration-pale-gold/30"
                >
                  <Ruler className="w-3.5 h-3.5 stroke-[1.4]" />
                  <span>Size guide</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[3.5rem] px-4 py-2.5 text-xs tracking-wider border transition-colors ${
                        active
                          ? "bg-pale-gold text-espresso border-pale-gold font-medium"
                          : "border-pale-gold/30 text-pale-gold hover:border-gold"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-stretch gap-3 pt-1">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-4 px-6 bg-gold text-espresso hover:bg-gold-hover transition-colors flex items-center justify-center gap-2.5 eyebrow text-[11px] font-medium"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 stroke-[1.6]" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                className={`w-14 border flex items-center justify-center transition-colors ${
                  saved
                    ? "border-gold text-gold bg-espresso/45"
                    : "border-pale-gold/35 text-pale-gold hover:border-gold hover:text-gold"
                }`}
              >
                <Heart className={`w-5 h-5 stroke-[1.35] ${saved ? "fill-gold" : ""}`} />
              </button>
            </div>

            <p className="text-xs text-pale-gold-dim leading-relaxed">
              Complimentary delivery across Egypt on orders over{" "}
              {formatPrice(SITE_CONFIG.currency.freeShippingThreshold)}. Arrives in a
              keepsake box with linen travel pouch.
            </p>

            {/* Accordions: Dimensions, Care, Delivery */}
            <div className="border-t border-pale-gold/16 divide-y divide-pale-gold/16">
              {[
                {
                  id: "details",
                  title: "Dimensions & Finish",
                  content: (
                    <dl className="space-y-2 text-sm font-light text-pale-gold-muted">
                      <div className="flex justify-between gap-4">
                        <dt className="text-pale-gold-dim">Material</dt>
                        <dd className="text-right text-pale-gold">{product.material}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-pale-gold-dim">Dimensions</dt>
                        <dd className="text-right text-pale-gold">{product.dimensions}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-pale-gold-dim">Weight</dt>
                        <dd className="text-right text-pale-gold">{product.weight}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-pale-gold-dim">Finish</dt>
                        <dd className="text-right text-pale-gold">{product.finish}</dd>
                      </div>
                    </dl>
                  ),
                },
                {
                  id: "care",
                  title: "Care Details",
                  content: (
                    <ul className="space-y-2 text-sm font-light text-pale-gold-muted list-disc pl-4">
                      {product.careNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: "delivery",
                  title: "Delivery & Exchanges",
                  content: (
                    <p className="text-sm font-light text-pale-gold-muted leading-relaxed">
                      Ships across all 27 Egyptian governorates within 1–7 business days
                      depending on location. Unworn pieces may be exchanged or returned
                      within 14 days of arrival.
                    </p>
                  ),
                },
              ].map((section) => {
                const open = openSection === section.id;
                return (
                  <div key={section.id}>
                    <button
                      type="button"
                      onClick={() => setOpenSection(open ? "" : section.id)}
                      aria-expanded={open}
                      className="w-full py-4 flex items-center justify-between text-left eyebrow text-[10.5px] text-pale-gold hover:text-gold transition-colors"
                    >
                      <span>{section.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 stroke-[1.35] transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5">{section.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        <section className="mt-24 sm:mt-32 pt-16 border-t border-pale-gold/16">
          <div className="flex items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow text-gold/90 mb-3">Companion Silhouettes</p>
              <h2 className="font-display text-3xl sm:text-5xl font-light text-champagne">
                You May Also Wear
              </h2>
            </div>
            <Link
              href={`/shop?category=${product.category}`}
              className="eyebrow text-[10px] text-pale-gold-muted hover:text-gold transition-colors hidden sm:inline"
            >
              View all {product.category}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizeGuideOpen(false)}
              className="fixed inset-0 z-50 bg-espresso/80"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Size guide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="fixed z-50 inset-x-4 top-1/2 -translate-y-1/2 max-w-lg mx-auto bg-espresso border border-pale-gold/25 p-7 sm:p-9 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-pale-gold/16">
                <h2 className="font-display text-3xl font-light text-champagne">
                  Size Guide
                </h2>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  aria-label="Close size guide"
                  className="p-1 text-pale-gold/80 hover:text-gold"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {product.category === "rings" ? (
                <div className="space-y-4">
                  <p className="text-sm font-light text-pale-gold-muted">
                    Measure the inside diameter of a ring you already wear comfortably,
                    or wrap a strip of paper around the base of your finger.
                  </p>
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-pale-gold/25 text-left eyebrow text-[10px] text-pale-gold-dim">
                        <th className="py-2.5">US Size</th>
                        <th className="py-2.5">Diameter</th>
                        <th className="py-2.5">Circumference</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-pale-gold/12 text-pale-gold">
                      {SIZE_GUIDE.rings.map((row) => (
                        <tr key={row.size}>
                          <td className="py-2.5">{row.size}</td>
                          <td className="py-2.5 tabular-nums">{row.diameterMm}</td>
                          <td className="py-2.5 tabular-nums">{row.circumferenceMm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : product.category === "necklaces" ? (
                <div className="space-y-3">
                  {SIZE_GUIDE.necklaces.map((row) => (
                    <div key={row.length} className="pb-3 border-b border-pale-gold/12">
                      <p className="text-sm text-champagne font-medium">{row.length}</p>
                      <p className="text-xs text-pale-gold-muted mt-0.5">{row.placement}</p>
                    </div>
                  ))}
                </div>
              ) : product.category === "bracelets" ? (
                <div className="space-y-3">
                  {SIZE_GUIDE.bracelets.map((row) => (
                    <div key={row.size} className="pb-3 border-b border-pale-gold/12">
                      <p className="text-sm text-champagne font-medium">{row.size}</p>
                      <p className="text-xs text-pale-gold-muted mt-0.5">{row.wrist}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm font-light text-pale-gold-muted leading-relaxed">
                  Earring heights are measured from the top of the curve to the lowest
                  edge. Petite huggies (16 mm) sit closely beneath the lobe; signature
                  hoops (24–26 mm) create balanced everyday movement; evening hoops
                  (36 mm) make a sculptural statement.
                </p>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
