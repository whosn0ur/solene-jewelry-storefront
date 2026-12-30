"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/format";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, hydrated } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[7rem] sm:pt-[8rem] pb-24">
      <div className="site-container">
        <header className="pb-10 border-b border-pale-gold/16 mb-12 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-gold/90 mb-3">Saved Pieces</p>
            <h1 className="font-display text-5xl sm:text-6xl font-light text-champagne leading-none">
              Wishlist
            </h1>
          </div>
          <span className="eyebrow text-[10px] text-pale-gold-dim">
            {hydrated ? savedProducts.length : 0} saved
          </span>
        </header>

        {!hydrated ? (
          <p className="text-sm text-pale-gold-muted">Loading saved pieces...</p>
        ) : savedProducts.length === 0 ? (
          <div className="border border-pale-gold/16 bg-brown-dark/35 py-24 px-6 text-center max-w-xl mx-auto">
            <Heart className="w-9 h-9 text-pale-gold/35 stroke-[1.1] mx-auto mb-5" />
            <h2 className="font-display text-3xl font-light text-champagne mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-sm font-light text-pale-gold-muted mb-8">
              Save favorite silhouettes here to compare sizes, metals, or revisit later.
            </p>
            <Link
              href="/shop"
              className="eyebrow border border-pale-gold/45 px-7 py-3.5 text-pale-gold hover:border-gold hover:text-gold transition-colors inline-block"
            >
              Browse Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
            {savedProducts.map((product) => (
              <article key={product.id} className="flex flex-col">
                <Link
                  href={`/product/${product.slug}`}
                  className="aspect-[4/5] overflow-hidden bg-brown-dark border border-pale-gold/14 mb-4 group block"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: product.imagePosition ?? "center" }}
                  />
                </Link>
                <div className="flex items-baseline justify-between gap-2">
                  <Link
                    href={`/product/${product.slug}`}
                    className="font-display text-2xl text-pale-gold hover:text-champagne leading-tight"
                  >
                    {product.name}
                  </Link>
                  <span className="text-sm text-pale-gold tabular-nums whitespace-nowrap">
                    {formatPrice(product.price)}
                  </span>
                </div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-pale-gold-dim mt-1 mb-4">
                  {product.material}
                </p>

                <div className="mt-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, product.sizes[0] ?? "One Size", 1)}
                    className="flex-1 py-2.5 px-4 bg-gold text-espresso hover:bg-gold-hover transition-colors eyebrow text-[10px] font-medium flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="p-2.5 border border-pale-gold/25 text-pale-gold-muted hover:border-gold hover:text-gold transition-colors"
                  >
                    <Trash2 className="w-4 h-4 stroke-[1.35]" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
