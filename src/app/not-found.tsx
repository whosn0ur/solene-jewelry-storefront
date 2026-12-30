import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[82vh] bg-espresso text-pale-gold flex items-center justify-center pt-24 pb-20 px-6">
      <div className="text-center max-w-lg space-y-6">
        <p className="eyebrow text-gold/90">Page 404</p>
        <h1 className="font-display text-6xl sm:text-7xl font-light text-champagne leading-none">
          Out of Light
        </h1>
        <p className="text-sm sm:text-base font-light text-pale-gold-muted leading-relaxed">
          The page you are looking for may have moved or no longer exists in the
          archive.
        </p>
        <div className="pt-3 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="bg-gold text-espresso px-7 py-3.5 eyebrow text-[10.5px] font-medium hover:bg-gold-hover transition-colors inline-flex items-center gap-2"
          >
            <span>Return Home</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/shop"
            className="border border-pale-gold/40 px-7 py-3.5 eyebrow text-[10.5px] text-pale-gold hover:border-gold hover:text-gold transition-colors"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
