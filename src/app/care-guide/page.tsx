import type { Metadata } from "next";
import Link from "next/link";
import { SIZE_GUIDE } from "@/data/products";

export const metadata: Metadata = {
  title: "Care Guide",
  description: "How to care for 18K gold vermeil, gold-plated brass, and 925 sterling silver jewelry.",
};

export default function CareGuidePage() {
  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[7rem] sm:pt-[8rem] pb-24">
      <div className="site-container max-w-4xl space-y-16">
        <header className="pb-10 border-b border-pale-gold/16 space-y-4">
          <p className="eyebrow text-gold/90">Preserving Luster</p>
          <h1 className="font-display text-5xl sm:text-6xl font-light text-champagne leading-tight">
            Jewelry Care Guide
          </h1>
          <p className="text-base font-light text-pale-gold-muted max-w-2xl leading-relaxed">
            Warm finishes age gracefully when given simple habits: keep pieces dry,
            apply skincare first, and rest each silhouette inside its own pouch.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3 border-t border-pale-gold/25 pt-6">
            <h2 className="font-display text-3xl font-light text-champagne">
              Daily Ritual
            </h2>
            <p className="text-sm font-light text-pale-gold-muted leading-relaxed">
              Slip jewelry on last after perfume, sunscreen, and hair products have
              settled. Wipe lightly with a soft dry cloth before placing back in your
              tray at night.
            </p>
          </div>
          <div className="space-y-3 border-t border-pale-gold/25 pt-6">
            <h2 className="font-display text-3xl font-light text-champagne">
              Water &amp; Heat
            </h2>
            <p className="text-sm font-light text-pale-gold-muted leading-relaxed">
              Remove vermeil and gold-plated pieces before showering, swimming in sea
              or chlorinated water, exercising, or entering steam rooms.
            </p>
          </div>
          <div className="space-y-3 border-t border-pale-gold/25 pt-6">
            <h2 className="font-display text-3xl font-light text-champagne">
              Storage
            </h2>
            <p className="text-sm font-light text-pale-gold-muted leading-relaxed">
              Always lay herringbone necklaces completely flat—never fold them. Store
              rings and earrings separately inside their linen pouches to avoid fine
              contact marks.
            </p>
          </div>
        </section>

        <section className="bg-espresso border border-pale-gold/18 p-8 sm:p-10 space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-light text-champagne">
            Ring Sizing Reference
          </h2>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-pale-gold/25 text-left eyebrow text-[10px] text-pale-gold-dim">
                <th className="py-3">US Size</th>
                <th className="py-3">Inner Diameter</th>
                <th className="py-3">Inner Circumference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pale-gold/12 text-pale-gold">
              {SIZE_GUIDE.rings.map((row) => (
                <tr key={row.size}>
                  <td className="py-3">{row.size}</td>
                  <td className="py-3 tabular-nums">{row.diameterMm}</td>
                  <td className="py-3 tabular-nums">{row.circumferenceMm}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pt-2">
            <Link
              href="/shop?category=rings"
              className="eyebrow text-[10px] text-gold border-b border-gold/45 pb-0.5"
            >
              Explore Rings
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
