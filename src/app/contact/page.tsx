import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Reach the ${SITE_CONFIG.brand.name} atelier in Cairo for sizing assistance, gifting inquiries, and care questions.`,
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-brown text-pale-gold pt-[7rem] sm:pt-[8rem] pb-24">
      <div className="site-container">
        <header className="pb-12 border-b border-pale-gold/16 mb-14 max-w-2xl">
          <p className="eyebrow text-gold/90 mb-3">Client Care</p>
          <h1 className="font-display text-5xl sm:text-6xl font-light text-champagne leading-tight">
            Write to the Atelier
          </h1>
          <p className="text-sm sm:text-base font-light text-pale-gold-muted mt-4 leading-relaxed">
            Questions on ring sizing, metal care, gifting notes, or private showroom
            visits in Zamalek? Send us a message below.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5 space-y-8 border-t lg:border-t-0 lg:border-l border-pale-gold/16 pt-10 lg:pt-0 lg:pl-12">
            <div>
              <h2 className="eyebrow text-[10px] text-pale-gold-dim mb-5">
                Direct Details
              </h2>
              <ul className="space-y-4 text-sm font-light text-pale-gold">
                <li className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.contact.address}</span>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="hover:text-gold transition-colors"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.contact.phone}</span>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.contact.hours}</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-pale-gold/14 text-xs font-light text-pale-gold-dim leading-relaxed">
              Placeholder contact details are centralized in{" "}
              <code className="text-pale-gold/80">src/config/site.ts</code> for simple
              customization when rebranding this storefront.
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
