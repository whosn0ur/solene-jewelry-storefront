import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms and demo notice for the ${SITE_CONFIG.brand.name} storefront.`,
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[7rem] sm:pt-[8rem] pb-24">
      <article className="site-container max-w-3xl space-y-10">
        <header className="pb-8 border-b border-pale-gold/16 space-y-3">
          <p className="eyebrow text-gold/90">Legal</p>
          <h1 className="font-display text-5xl font-light text-champagne">
            Terms of Service
          </h1>
          <p className="text-xs text-pale-gold-dim">Demo Storefront Notice</p>
        </header>

        <div className="space-y-8 text-sm sm:text-[0.96rem] font-light text-pale-gold-muted leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-3xl font-light text-champagne">
              Presentation Storefront
            </h2>
            <p>
              {SITE_CONFIG.brand.name} is a demonstration jewelry storefront. All
              product names, descriptions, pricing in EGP, delivery fees, and order
              confirmations are illustrative samples designed to demonstrate layout,
              navigation, and shopping flows.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-3xl font-light text-champagne">
              No Binding Transactions
            </h2>
            <p>
              Completing the demo checkout does not form a contract of sale, reserve
              inventory, or charge any payment method. Card number collection is
              intentionally excluded from this storefront.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-3xl font-light text-champagne">
              Live Launch Checklist
            </h2>
            <p>
              When adapting this template for a commercial brand, update all business
              registration details, return windows, warranty terms, and pricing in{" "}
              <code className="text-pale-gold">src/config/site.ts</code> and{" "}
              <code className="text-pale-gold">src/data/products.ts</code>.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
