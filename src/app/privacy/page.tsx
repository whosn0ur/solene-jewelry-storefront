import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy notice for the ${SITE_CONFIG.brand.name} demo storefront.`,
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[7rem] sm:pt-[8rem] pb-24">
      <article className="site-container max-w-3xl space-y-10">
        <header className="pb-8 border-b border-pale-gold/16 space-y-3">
          <p className="eyebrow text-gold/90">Legal</p>
          <h1 className="font-display text-5xl font-light text-champagne">
            Privacy Policy
          </h1>
          <p className="text-xs text-pale-gold-dim">Demo Storefront Notice</p>
        </header>

        <div className="space-y-8 text-sm sm:text-[0.96rem] font-light text-pale-gold-muted leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-3xl font-light text-champagne">
              No Personal Data Collection
            </h2>
            <p>
              This {SITE_CONFIG.brand.name} website is a static presentation demo.
              It does not connect to a database, analytics tracker, or payment
              processor. Any information entered into the checkout, newsletter, or
              contact forms stays solely in your browser session and is not transmitted
              to any server.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-3xl font-light text-champagne">
              Browser Storage
            </h2>
            <p>
              Your shopping bag and wishlist are stored locally in your browser via{" "}
              <code className="text-pale-gold">localStorage</code> so your selections
              remain available between page refreshes. Clearing your browser storage
              removes these items immediately.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-3xl font-light text-champagne">
              Customizing for Production
            </h2>
            <p>
              Before accepting real customer orders, replace this notice with a
              jurisdiction-appropriate privacy policy reflecting your chosen e-commerce
              backend, courier partners, and payment gateway.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
