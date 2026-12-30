"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useStore } from "@/context/StoreContext";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlistCount, openBag, openSearch, hydrated } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const solidBar = !isHome || scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-500 ${
          solidBar
            ? "bg-espresso/95 border-b border-pale-gold/15"
            : "bg-gradient-to-b from-espresso/75 via-espresso/25 to-transparent border-b border-pale-gold/12"
        }`}
      >
        <div className="site-container h-[4.5rem] flex items-center justify-between gap-4">
          {/* Left: Mobile Menu + Brand Wordmark */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-1.5 -ml-1.5 text-pale-gold hover:text-gold transition-colors"
            >
              <Menu className="w-5 h-5 stroke-[1.35]" />
            </button>
            <Link
              href="/"
              className="font-display text-2xl sm:text-[1.65rem] font-normal tracking-[0.22em] text-pale-gold hover:text-champagne transition-colors whitespace-nowrap"
            >
              {SITE_CONFIG.brand.logoText}
            </Link>
          </div>

          {/* Center: Slim Editorial Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {SITE_CONFIG.navigation.map((item) => {
              const href: string = item.href;
              const active =
                href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(href.split("#")[0]) &&
                    href !== "/#collections";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`eyebrow relative py-1 transition-colors duration-300 ${
                    active
                      ? "text-gold"
                      : "text-pale-gold/85 hover:text-champagne"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-gold/80" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search pieces"
              className="p-1.5 text-pale-gold/90 hover:text-gold transition-colors"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.35]" />
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${hydrated ? wishlistCount : 0} items)`}
              className="relative p-1.5 text-pale-gold/90 hover:text-gold transition-colors"
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.35]" />
              {hydrated && wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-gold text-espresso text-[9px] font-medium flex items-center justify-center leading-none">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openBag}
              aria-label={`Shopping bag (${hydrated ? cartCount : 0} items)`}
              className="relative p-1.5 -mr-1.5 text-pale-gold/90 hover:text-gold transition-colors flex items-center gap-1.5"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.35]" />
              {hydrated && cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-gold text-espresso text-[9px] font-medium flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-espresso/75 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              aria-label="Mobile menu"
              className="fixed inset-y-0 left-0 z-50 w-[min(86vw,22rem)] bg-espresso border-r border-pale-gold/18 flex flex-col justify-between p-6 lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-pale-gold/15">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-2xl tracking-[0.22em] text-pale-gold"
                  >
                    {SITE_CONFIG.brand.logoText}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 text-pale-gold/80 hover:text-gold transition-colors"
                  >
                    <X className="w-5 h-5 stroke-[1.35]" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col">
                  {SITE_CONFIG.navigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-display text-3xl font-light text-pale-gold hover:text-gold py-3 border-b border-pale-gold/10 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/wishlist"
                    onClick={() => setMobileOpen(false)}
                    className="eyebrow text-pale-gold-muted hover:text-gold py-4 mt-2 flex items-center justify-between"
                  >
                    <span>Wishlist</span>
                    <span>{hydrated ? wishlistCount : 0}</span>
                  </Link>
                  <Link
                    href="/faq"
                    onClick={() => setMobileOpen(false)}
                    className="eyebrow text-pale-gold-muted hover:text-gold py-2.5"
                  >
                    FAQ
                  </Link>
                  <Link
                    href="/shipping-returns"
                    onClick={() => setMobileOpen(false)}
                    className="eyebrow text-pale-gold-muted hover:text-gold py-2.5"
                  >
                    Shipping & Returns
                  </Link>
                </nav>
              </div>

              <div className="pt-6 border-t border-pale-gold/15 text-xs text-pale-gold-muted space-y-1.5">
                <p>{SITE_CONFIG.contact.address}</p>
                <p>{SITE_CONFIG.contact.hours}</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
