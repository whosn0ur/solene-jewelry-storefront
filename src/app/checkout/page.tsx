"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, Check, Lock, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useStore } from "@/context/StoreContext";
import { formatPrice, generateDemoOrderNumber, isValidEgyptianPhone } from "@/lib/format";

type PaymentMethod = "cod" | "card" | "instapay";

export default function CheckoutPage() {
  const { cart, subtotal, getProductById, clearCart, hydrated } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [governorate, setGovernorate] = useState<string>(SITE_CONFIG.governorates[0].name);
  const [address, setAddress] = useState("");
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderConfirmation, setOrderConfirmation] = useState<{
    reference: string;
    name: string;
    governorate: string;
    eta: string;
    total: number;
    paymentMethod: PaymentMethod;
  } | null>(null);

  const selectedGov = useMemo(
    () =>
      SITE_CONFIG.governorates.find((g) => g.name === governorate) ??
      SITE_CONFIG.governorates[0],
    [governorate]
  );

  const qualifiesForFreeShipping = subtotal >= SITE_CONFIG.currency.freeShippingThreshold;
  const deliveryFee = qualifiesForFreeShipping ? 0 : selectedGov.fee;
  const wrapFee = giftWrap ? SITE_CONFIG.currency.giftWrapFee : 0;
  const total = subtotal + deliveryFee + wrapFee;

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 3) next.fullName = "Please enter your full name.";
    if (!isValidEgyptianPhone(phone)) {
      next.phone = "Enter a valid Egyptian mobile number (e.g. 010 1234 5678).";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (address.trim().length < 8) {
      next.address = "Please enter your street, building, and apartment details.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const reference = generateDemoOrderNumber();
    setOrderConfirmation({
      reference,
      name: fullName.trim(),
      governorate: selectedGov.name,
      eta: selectedGov.eta,
      total,
      paymentMethod,
    });
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (orderConfirmation) {
    const paymentLabel =
      orderConfirmation.paymentMethod === "cod"
        ? "Cash on Delivery"
        : orderConfirmation.paymentMethod === "instapay"
        ? "InstaPay (Demo Preview)"
        : "Card (Demo Preview — Not Charged)";

    return (
      <div className="min-h-screen bg-brown text-pale-gold pt-[7.5rem] pb-24">
        <div className="site-container max-w-2xl">
          <div className="bg-espresso border border-pale-gold/25 p-8 sm:p-12 text-center space-y-6">
            <div className="w-12 h-12 mx-auto rounded-full border border-gold flex items-center justify-center text-gold">
              <Check className="w-5 h-5" />
            </div>
            <p className="eyebrow text-gold/90">Demo Order Confirmed</p>
            <h1 className="font-display text-4xl sm:text-5xl font-light text-champagne">
              Thank you, {orderConfirmation.name.split(" ")[0]}.
            </h1>
            <p className="text-sm font-light text-pale-gold-muted leading-relaxed max-w-md mx-auto">
              This is a presentation storefront confirmation. No order was transmitted
              and no payment was charged.
            </p>

            <dl className="border-y border-pale-gold/15 divide-y divide-pale-gold/12 text-sm text-left max-w-md mx-auto">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-pale-gold-dim">Reference</dt>
                <dd className="text-champagne tracking-wider">{orderConfirmation.reference}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-pale-gold-dim">Destination</dt>
                <dd className="text-pale-gold">
                  {orderConfirmation.governorate} ({orderConfirmation.eta})
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-pale-gold-dim">Payment Method</dt>
                <dd className="text-pale-gold">{paymentLabel}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-pale-gold-dim">Simulated Total</dt>
                <dd className="text-gold font-medium tabular-nums">
                  {formatPrice(orderConfirmation.total)}
                </dd>
              </div>
            </dl>

            <div className="pt-3 flex flex-wrap justify-center gap-4">
              <Link
                href="/shop"
                className="bg-gold text-espresso px-7 py-3.5 eyebrow text-[10.5px] font-medium hover:bg-gold-hover transition-colors"
              >
                Continue Exploring
              </Link>
              <Link
                href="/"
                className="border border-pale-gold/40 px-7 py-3.5 eyebrow text-[10.5px] text-pale-gold hover:border-gold hover:text-gold transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[6.5rem] sm:pt-[7.5rem] pb-24">
      <div className="site-container">
        {/* Clear Demo Storefront Notice */}
        <div
          role="note"
          className="mb-10 bg-espresso border border-gold/40 px-5 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-pale-gold"
        >
          <AlertCircle className="w-4 h-4 text-gold shrink-0 mt-0.5 sm:mt-0" />
          <p>{SITE_CONFIG.demo.bannerText}</p>
        </div>

        <header className="pb-8 border-b border-pale-gold/16 mb-10">
          <p className="eyebrow text-gold/90 mb-3">Egypt Delivery</p>
          <h1 className="font-display text-5xl sm:text-6xl font-light text-champagne leading-none">
            Checkout
          </h1>
        </header>

        {!hydrated ? (
          <p className="text-sm text-pale-gold-muted">Preparing checkout...</p>
        ) : cart.length === 0 ? (
          <div className="border border-pale-gold/16 bg-brown-dark/35 py-20 px-6 text-center max-w-xl mx-auto">
            <h2 className="font-display text-3xl font-light text-champagne mb-3">
              Your bag is empty
            </h2>
            <p className="text-sm font-light text-pale-gold-muted mb-7">
              Add a piece to preview delivery fees across Egyptian governorates and our
              demo checkout experience.
            </p>
            <Link
              href="/shop"
              className="eyebrow border border-pale-gold/45 px-7 py-3.5 text-pale-gold hover:border-gold hover:text-gold transition-colors inline-block"
            >
              Shop Collection
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
          >
            {/* Left Form */}
            <div className="lg:col-span-7 space-y-12">
              {/* Contact & Recipient */}
              <section className="space-y-6">
                <h2 className="font-display text-3xl font-light text-champagne border-b border-pale-gold/14 pb-3">
                  01 · Delivery Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="eyebrow text-[10px] text-pale-gold-dim block mb-2">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Nadia Mansour"
                      className="w-full bg-espresso/50 border border-pale-gold/25 px-4 py-3 text-sm text-champagne placeholder:text-pale-gold/35 focus:border-gold focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-gold">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="eyebrow text-[10px] text-pale-gold-dim block mb-2">
                      Egyptian Mobile Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010 1234 5678"
                      className="w-full bg-espresso/50 border border-pale-gold/25 px-4 py-3 text-sm text-champagne placeholder:text-pale-gold/35 focus:border-gold focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-gold">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="eyebrow text-[10px] text-pale-gold-dim block mb-2">
                      Email (optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-espresso/50 border border-pale-gold/25 px-4 py-3 text-sm text-champagne placeholder:text-pale-gold/35 focus:border-gold focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-gold">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="governorate" className="eyebrow text-[10px] text-pale-gold-dim block mb-2">
                      Governorate *
                    </label>
                    <select
                      id="governorate"
                      value={governorate}
                      onChange={(e) => setGovernorate(e.target.value)}
                      className="w-full bg-espresso border border-pale-gold/25 px-4 py-3 text-sm text-champagne focus:border-gold focus:outline-none cursor-pointer"
                    >
                      {SITE_CONFIG.governorates.map((g) => (
                        <option key={g.name} value={g.name} className="bg-espresso">
                          {g.name} — {qualifiesForFreeShipping ? "Free" : formatPrice(g.fee)} ({g.eta})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="eyebrow text-[10px] text-pale-gold-dim block mb-2">
                    Street Address *
                  </label>
                  <textarea
                    id="address"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street name, building number, floor, apartment, landmark"
                    className="w-full bg-espresso/50 border border-pale-gold/25 px-4 py-3 text-sm text-champagne placeholder:text-pale-gold/35 focus:border-gold focus:outline-none resize-none"
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs text-gold">{errors.address}</p>
                  )}
                </div>

                {/* Gift Wrapping */}
                <div className="border border-pale-gold/16 bg-brown-dark/40 p-5 space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                      className="mt-1 accent-[#FFC34D]"
                    />
                    <span className="text-sm text-pale-gold">
                      Add signature espresso gift wrapping &amp; printed card{" "}
                      <span className="text-pale-gold-muted">
                        (+{formatPrice(SITE_CONFIG.currency.giftWrapFee)})
                      </span>
                    </span>
                  </label>
                  {giftWrap && (
                    <textarea
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Optional handwritten message..."
                      className="w-full bg-espresso/50 border border-pale-gold/20 px-4 py-2.5 text-sm text-champagne placeholder:text-pale-gold/35 focus:border-gold focus:outline-none resize-none"
                    />
                  )}
                </div>
              </section>

              {/* Payment Method */}
              <section className="space-y-5">
                <h2 className="font-display text-3xl font-light text-champagne border-b border-pale-gold/14 pb-3">
                  02 · Payment Preference
                </h2>

                <div className="space-y-3">
                  {[
                    {
                      id: "cod" as PaymentMethod,
                      title: "Cash on Delivery",
                      detail: "Pay in cash when your courier arrives in Egypt.",
                    },
                    {
                      id: "instapay" as PaymentMethod,
                      title: "InstaPay Transfer (Demo Preview)",
                      detail: `Preview handle: ${SITE_CONFIG.demo.instapayHandle}. Do not transfer real funds.`,
                    },
                    {
                      id: "card" as PaymentMethod,
                      title: "Credit / Debit Card (Demo Preview)",
                      detail:
                        "Card inputs are intentionally disabled in this demo storefront so no real card data is ever collected.",
                    },
                  ].map((option) => {
                    const active = paymentMethod === option.id;
                    return (
                      <label
                        key={option.id}
                        className={`block border p-5 cursor-pointer transition-colors ${
                          active
                            ? "border-gold bg-espresso/60"
                            : "border-pale-gold/20 bg-espresso/25 hover:border-pale-gold/40"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={option.id}
                            checked={active}
                            onChange={() => setPaymentMethod(option.id)}
                            className="mt-1 accent-[#FFC34D]"
                          />
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-champagne">
                              {option.title}
                            </p>
                            <p className="text-xs font-light text-pale-gold-muted leading-relaxed">
                              {option.detail}
                            </p>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Right Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-espresso border border-pale-gold/20 p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-3xl font-light text-champagne border-b border-pale-gold/14 pb-3">
                Order Summary
              </h2>

              <ul className="divide-y divide-pale-gold/12 max-h-80 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <li key={`${item.productId}-${item.size}`} className="py-3.5 flex gap-3.5">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-16 h-20 object-cover border border-pale-gold/12 shrink-0"
                        style={{ objectPosition: product.imagePosition ?? "center" }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-lg text-pale-gold leading-tight">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-pale-gold-dim mt-0.5">
                          Size {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm text-pale-gold tabular-nums shrink-0">
                        {formatPrice(product.price * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <dl className="border-t border-pale-gold/14 pt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-pale-gold-muted">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums text-pale-gold">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-pale-gold-muted">
                  <dt>
                    Delivery ({selectedGov.name})
                    <span className="block text-[11px] text-pale-gold-dim">
                      Estimated {selectedGov.eta}
                    </span>
                  </dt>
                  <dd className="tabular-nums text-pale-gold">
                    {deliveryFee === 0 ? "Complimentary" : formatPrice(deliveryFee)}
                  </dd>
                </div>
                {giftWrap && (
                  <div className="flex justify-between text-pale-gold-muted">
                    <dt>Gift Wrapping</dt>
                    <dd className="tabular-nums text-pale-gold">{formatPrice(wrapFee)}</dd>
                  </div>
                )}
                <div className="flex justify-between items-baseline border-t border-pale-gold/20 pt-4">
                  <dt className="eyebrow text-[11px] text-pale-gold">Total</dt>
                  <dd className="font-display text-3xl text-champagne tabular-nums">
                    {formatPrice(total)}
                  </dd>
                </div>
              </dl>

              <button
                type="submit"
                className="w-full py-4 px-6 bg-gold text-espresso hover:bg-gold-hover transition-colors eyebrow text-[11px] font-medium flex items-center justify-center gap-2.5"
              >
                <span>Place Demo Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="flex items-center justify-center gap-2 text-[11px] text-pale-gold-dim text-center">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Simulated checkout · No payment details stored or sent</span>
              </p>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
