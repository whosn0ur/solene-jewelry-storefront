"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SITE_CONFIG } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

export function BagDrawer() {
  const {
    cart,
    isBagOpen,
    closeBag,
    updateQuantity,
    removeFromCart,
    subtotal,
    getProductById,
    cartCount,
  } = useStore();

  const freeShippingThreshold = SITE_CONFIG.currency.freeShippingThreshold;
  const remainingForFree = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isBagOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeBag}
            className="fixed inset-0 z-50 bg-espresso/72"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="fixed inset-y-0 right-0 z-50 w-[min(100vw,28rem)] bg-espresso border-l border-pale-gold/20 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-pale-gold/15 flex items-center justify-between">
              <div className="flex items-baseline gap-3">
                <h2 className="font-display text-2xl font-light text-pale-gold tracking-wide">
                  Your Bag
                </h2>
                <span className="eyebrow text-pale-gold-dim">
                  ({cartCount})
                </span>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close shopping bag"
                className="p-1.5 text-pale-gold/80 hover:text-gold transition-colors"
              >
                <X className="w-5 h-5 stroke-[1.35]" />
              </button>
            </div>

            {/* Complimentary Shipping Indicator */}
            {cart.length > 0 && (
              <div className="px-6 py-3.5 bg-brown-dark/60 border-b border-pale-gold/12">
                <p className="text-xs text-pale-gold-muted tracking-wide">
                  {remainingForFree === 0 ? (
                    <span className="text-gold">
                      Complimentary delivery across Egypt unlocked.
                    </span>
                  ) : (
                    <>
                      Add{" "}
                      <span className="text-pale-gold font-medium">
                        {formatPrice(remainingForFree)}
                      </span>{" "}
                      more for complimentary delivery.
                    </>
                  )}
                </p>
                <div className="mt-2 h-[2px] w-full bg-pale-gold/15 overflow-hidden">
                  <div
                    className="h-full bg-gold transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-9 h-9 text-pale-gold/35 stroke-[1.1] mb-4" />
                  <p className="font-display text-2xl font-light text-pale-gold mb-2">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-pale-gold-muted max-w-[16rem] mb-7">
                    Explore sculptural pieces in 18K gold vermeil, gold plate, and sterling silver.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeBag}
                    className="eyebrow border border-pale-gold/45 px-7 py-3 text-pale-gold hover:border-gold hover:text-gold transition-colors"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-pale-gold/12">
                  {cart.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <li
                        key={`${item.productId}-${item.size}`}
                        className="py-5 first:pt-1 flex gap-4"
                      >
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={closeBag}
                          className="w-20 h-24 shrink-0 overflow-hidden bg-brown-dark border border-pale-gold/12"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            style={{ objectPosition: product.imagePosition ?? "center" }}
                          />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/product/${product.slug}`}
                                onClick={closeBag}
                                className="font-display text-lg text-pale-gold hover:text-champagne leading-snug transition-colors"
                              >
                                {product.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.productId, item.size)}
                                aria-label={`Remove ${product.name}`}
                                className="p-1 text-pale-gold-dim hover:text-gold transition-colors shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5 stroke-[1.4]" />
                              </button>
                            </div>
                            <p className="text-[11px] uppercase tracking-[0.16em] text-pale-gold-dim mt-0.5">
                              {product.material} · Size {item.size}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center border border-pale-gold/25">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.productId, item.size, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1.5 text-pale-gold-muted hover:text-gold transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs text-pale-gold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.productId, item.size, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="px-2.5 py-1.5 text-pale-gold-muted hover:text-gold transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-sm text-pale-gold tabular-nums">
                              {formatPrice(product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Totals & Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-pale-gold/15 bg-brown-dark/40 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="eyebrow text-pale-gold-muted">Subtotal</span>
                  <span className="font-display text-2xl text-champagne tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-pale-gold-dim">
                  Delivery fee calculated by Egyptian governorate at checkout.
                </p>
                <div className="grid gap-2.5">
                  <Link
                    href="/checkout"
                    onClick={closeBag}
                    className="w-full py-3.5 px-6 bg-gold text-espresso hover:bg-gold-hover transition-colors flex items-center justify-center gap-2.5 eyebrow font-medium"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={closeBag}
                    className="w-full py-2.5 text-center eyebrow text-pale-gold-muted hover:text-pale-gold transition-colors"
                  >
                    Continue Browsing
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
