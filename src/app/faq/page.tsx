import type { Metadata } from "next";
import Link from "next/link";
import { FAQS } from "@/data/products";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about sizing, Egyptian delivery, materials, and exchanges.",
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[7rem] sm:pt-[8rem] pb-24">
      <div className="site-container max-w-4xl">
        <header className="pb-12 mb-4">
          <p className="eyebrow text-gold/90 mb-3">Questions &amp; Answers</p>
          <h1 className="font-display text-5xl sm:text-6xl font-light text-champagne leading-tight">
            Frequently Asked
          </h1>
        </header>

        <FaqAccordion items={FAQS} />

        <div className="mt-14 border border-pale-gold/16 bg-espresso/60 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-sm font-light text-pale-gold-muted">
            Still looking for a detail on sizing or gifting?
          </p>
          <Link
            href="/contact"
            className="eyebrow text-[10px] border border-pale-gold/40 px-6 py-3 text-pale-gold hover:border-gold hover:text-gold transition-colors text-center"
          >
            Contact the Atelier
          </Link>
        </div>
      </div>
    </div>
  );
}
