import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: `Delivery windows, Egyptian governorate rates, and exchange guidelines for ${SITE_CONFIG.brand.name}.`,
};

export default function ShippingReturnsPage() {
  const regions = [
    "Greater Cairo",
    "Alexandria & Coast",
    "Delta & Canal",
    "Upper Egypt",
  ] as const;

  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[7rem] sm:pt-[8rem] pb-24">
      <div className="site-container max-w-4xl space-y-16">
        <header className="pb-10 border-b border-pale-gold/16 space-y-4">
          <p className="eyebrow text-gold/90">Client Care</p>
          <h1 className="font-display text-5xl sm:text-6xl font-light text-champagne leading-tight">
            Shipping &amp; Returns
          </h1>
          <p className="text-base font-light text-pale-gold-muted max-w-2xl leading-relaxed">
            Orders over {formatPrice(SITE_CONFIG.currency.freeShippingThreshold)}{" "}
            receive complimentary standard courier delivery across all 27 Egyptian
            governorates.
          </p>
        </header>

        {/* Rate Table by Region */}
        <section className="space-y-8">
          <h2 className="font-display text-3xl sm:text-4xl font-light text-champagne">
            Egypt Delivery Rates
          </h2>

          <div className="space-y-8">
            {regions.map((region) => {
              const rows = SITE_CONFIG.governorates.filter((g) => g.region === region);
              return (
                <div key={region}>
                  <h3 className="eyebrow text-[10px] text-gold/90 mb-3">{region}</h3>
                  <div className="border-t border-pale-gold/18 divide-y divide-pale-gold/12">
                    {rows.map((gov) => (
                      <div
                        key={gov.name}
                        className="py-3 grid grid-cols-3 gap-4 text-sm font-light"
                      >
                        <span className="text-pale-gold">{gov.name}</span>
                        <span className="text-pale-gold-muted">{gov.eta}</span>
                        <span className="text-right text-champagne tabular-nums">
                          {formatPrice(gov.fee)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Exchanges & Returns */}
        <section className="border-t border-pale-gold/16 pt-12 space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-light text-champagne">
            Exchanges &amp; Returns
          </h2>
          <p className="text-sm sm:text-base font-light text-pale-gold-muted leading-relaxed">
            Unworn pieces returned in their original keepsake box and linen pouch
            may be exchanged for another size or returned within 14 days of delivery.
            For hygiene reasons, earrings may only be exchanged if their protective
            seal remains unopened.
          </p>
          <p className="text-sm font-light text-pale-gold-muted leading-relaxed">
            Notice: Delivery fees and timelines shown above are sample values for
            this demo storefront and can be edited in{" "}
            <code className="text-pale-gold">src/config/site.ts</code>.
          </p>
        </section>
      </div>
    </div>
  );
}
