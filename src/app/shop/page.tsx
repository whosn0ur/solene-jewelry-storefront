import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ShopClient } from "@/components/ShopClient";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Shop All Pieces",
  description: `Explore ${SITE_CONFIG.brand.name} rings, necklaces, earrings, and bracelets in 18K gold vermeil, gold-plated brass, and sterling silver.`,
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-brown pt-32 pb-24 site-container">
          <p className="eyebrow text-pale-gold-dim">Loading collection...</p>
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
