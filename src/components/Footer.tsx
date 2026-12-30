import React from "react";
import Link from "next/link";
import { Instagram, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { NewsletterForm } from "@/components/NewsletterForm";

function SocialIcon({ label }: { label: string }) {
  if (label.toLowerCase() === "instagram") {
    return <Instagram className="w-4 h-4 stroke-[1.35]" />;
  }
  if (label.toLowerCase() === "pinterest") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-4 h-4" aria-hidden="true">
        <path d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12c0 4 2.48 7.42 5.99 8.81-.08-.75-.16-1.9.03-2.72.17-.74 1.12-4.74 1.12-4.74s-.29-.57-.29-1.42c0-1.33.77-2.32 1.73-2.32.82 0 1.21.61 1.21 1.35 0 .82-.52 2.05-.79 3.19-.23.95.48 1.73 1.42 1.73 1.71 0 3.02-1.8 3.02-4.4 0-2.3-1.65-3.91-4.01-3.91-2.73 0-4.33 2.05-4.33 4.17 0 .82.32 1.71.71 2.19.08.09.09.18.07.28-.07.3-.24.95-.27 1.09-.04.18-.14.22-.33.13-1.22-.57-1.98-2.35-1.98-3.79 0-3.09 2.24-5.92 6.47-5.92 3.39 0 6.03 2.42 6.03 5.65 0 3.37-2.13 6.09-5.08 6.09-.99 0-1.92-.52-2.24-1.13l-.61 2.33c-.22.85-.82 1.92-1.22 2.57.92.28 1.9.44 2.91.44 5.25 0 9.5-4.25 9.5-9.5S17.25 2.5 12 2.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="w-4 h-4" aria-hidden="true">
      <path d="M14.5 3v10.5a3.5 3.5 0 1 1-2.5-3.35V6.5c1.5 1.8 3.7 2.8 6 2.9v3.2a8.7 8.7 0 0 1-3.5-.8" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-pale-gold border-t border-pale-gold/15">
      <div className="site-container pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-pale-gold/14">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block font-display text-3xl tracking-[0.22em] text-pale-gold hover:text-champagne transition-colors"
            >
              {SITE_CONFIG.brand.logoText}
            </Link>
            <p className="text-sm text-pale-gold-muted leading-relaxed max-w-sm">
              {SITE_CONFIG.brand.tagline}
            </p>
            <div className="space-y-2 text-xs text-pale-gold-dim pt-1">
              <p className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{SITE_CONFIG.contact.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-gold transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {SITE_CONFIG.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="w-9 h-9 border border-pale-gold/22 flex items-center justify-center text-pale-gold/85 hover:border-gold hover:text-gold transition-colors"
                >
                  <SocialIcon label={item.label} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="eyebrow text-pale-gold-dim mb-5">Shop</h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.footer.shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-pale-gold/85 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-pale-gold-dim mb-5">Client Care</h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.footer.helpLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-pale-gold/85 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="eyebrow text-pale-gold-dim">Private Dispatches</h3>
            <p className="text-sm text-pale-gold-muted leading-relaxed">
              Seasonal releases, studio appointments, and care notes from our Cairo atelier.
            </p>
            <NewsletterForm compact />
            <p className="text-[11px] text-pale-gold-dim/85">
              Demo storefront · No marketing emails are sent.
            </p>
          </div>
        </div>

        {/* Bottom Bar with Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-pale-gold-dim">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brand.name}. Demo storefront presentation.
          </p>

          <p className="text-pale-gold/90 tracking-wide">
            {SITE_CONFIG.credit.prefix}{" "}
            <a
              href={SITE_CONFIG.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-gold hover:text-gold-hover border-b border-gold/45 hover:border-gold pb-0.5 transition-colors font-medium"
            >
              <span>{SITE_CONFIG.credit.name}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
