"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
    } else {
      setQuery("");
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    closeSearch();
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeSearch}
            className="fixed inset-0 z-50 bg-espresso/80"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search jewelry catalog"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            className="fixed inset-x-0 top-0 z-50 bg-espresso border-b border-pale-gold/20 py-8"
          >
            <div className="site-container max-w-4xl">
              <div className="flex items-center justify-between mb-5">
                <span className="eyebrow text-pale-gold-dim">Search the Archive</span>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-1.5 text-pale-gold/80 hover:text-gold transition-colors"
                >
                  <X className="w-5 h-5 stroke-[1.35]" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="relative border-b border-pale-gold/35 pb-3">
                <Search className="w-5 h-5 text-pale-gold-dim stroke-[1.35] absolute left-0 top-1.5" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search rings, herringbone, vermeil, cuffs..."
                  className="w-full bg-transparent pl-9 pr-12 font-display text-2xl sm:text-3xl font-light text-champagne placeholder:text-pale-gold/35 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="absolute right-0 top-1.5 text-pale-gold hover:text-gold transition-colors"
                >
                  <ArrowRight className="w-5 h-5 stroke-[1.35]" />
                </button>
              </form>

              <div className="mt-7">
                <p className="eyebrow text-pale-gold-dim mb-4">
                  {query.trim() ? `Matches (${results.length})` : "Suggested Bestsellers"}
                </p>

                {results.length === 0 ? (
                  <p className="text-sm text-pale-gold-muted py-4">
                    No pieces matched &ldquo;{query}&rdquo;. Try searching by category or metal.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onClick={closeSearch}
                        className="group block"
                      >
                        <div className="aspect-[4/5] overflow-hidden bg-brown-dark mb-2.5 border border-pale-gold/12">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            style={{ objectPosition: product.imagePosition ?? "center" }}
                          />
                        </div>
                        <p className="font-display text-base text-pale-gold group-hover:text-champagne leading-tight">
                          {product.name}
                        </p>
                        <p className="text-xs text-pale-gold-muted mt-0.5 tabular-nums">
                          {formatPrice(product.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
