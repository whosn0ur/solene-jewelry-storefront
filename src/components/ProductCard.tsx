"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Heart } from "lucide-react";
import { type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
  variant?: "dark" | "light";
  showQuickAdd?: boolean;
}

export function ProductCard({
  product,
  variant = "dark",
  showQuickAdd = true,
}: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart, hydrated } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const saved = hydrated && isInWishlist(product.id);
  const isLight = variant === "light";

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, product.sizes[0] ?? "One Size", 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article className="group flex flex-col">
      <div
        className={`relative aspect-[4/5] overflow-hidden border ${
          isLight
            ? "bg-brown-dark border-espresso/15"
            : "bg-brown-dark border-pale-gold/14"
        }`}
      >
        <Link
          href={`/product/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
            style={{ objectPosition: product.imagePosition ?? "center" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/45 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity duration-500" />
        </Link>

        {/* Subtle label top-left */}
        {(product.isNew || product.isBestseller) && (
          <span className="pointer-events-none absolute top-3.5 left-3.5 eyebrow text-[9.5px] px-2.5 py-1 bg-espresso/85 text-pale-gold border border-pale-gold/25">
            {product.isNew ? "New" : "Bestseller"}
          </span>
        )}

        {/* Wishlist toggle top-right */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-espresso/70 border border-pale-gold/20 text-pale-gold hover:border-gold hover:text-gold transition-colors"
        >
          <Heart
            className={`w-3.5 h-3.5 stroke-[1.5] ${saved ? "fill-gold text-gold" : ""}`}
          />
        </button>

        {/* Quick add strip on hover/focus (always subtle on touch via link) */}
        {showQuickAdd && (
          <button
            type="button"
            onClick={handleQuickAdd}
            className="hidden sm:flex absolute inset-x-0 bottom-0 py-3 px-4 bg-espresso/92 border-t border-pale-gold/20 text-pale-gold hover:text-gold items-center justify-between eyebrow text-[10px] translate-y-full group-hover:translate-y-0 focus:translate-y-0 transition-transform duration-400"
          >
            <span>{justAdded ? "Added to Bag" : `Quick Add · ${product.sizes[0]}`}</span>
            {justAdded ? (
              <Check className="w-3.5 h-3.5 text-gold" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5" />
            )}
          </button>
        )}
      </div>

      {/* Product Metadata */}
      <div className="pt-4 flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <Link
            href={`/product/${product.slug}`}
            className={`font-display text-[1.3rem] font-normal leading-tight transition-colors ${
              isLight
                ? "text-espresso hover:text-brown"
                : "text-pale-gold hover:text-champagne"
            }`}
          >
            {product.name}
          </Link>
          <span
            className={`text-sm whitespace-nowrap tabular-nums ${
              isLight ? "text-espresso/90" : "text-pale-gold/90"
            }`}
          >
            {formatPrice(product.price)}
          </span>
        </div>

        <p
          className={`text-[11px] uppercase tracking-[0.16em] ${
            isLight ? "text-ink-on-light-muted" : "text-pale-gold-dim"
          }`}
        >
          {product.material}
        </p>

        <p
          className={`text-xs leading-relaxed mt-0.5 line-clamp-1 ${
            isLight ? "text-ink-on-light-muted" : "text-pale-gold-muted/85"
          }`}
        >
          {product.shortDescription}
        </p>
      </div>
    </article>
  );
}
