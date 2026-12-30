/* ==========================================================================
   SOLÈNE — CENTRAL BRAND & STOREFRONT CONFIGURATION
   Edit ONLY this file to rebrand the storefront for any jewelry client:
   brand name, logo wordmark, contact details, social links, currency,
   Egyptian governorates & delivery fees, demo payment details, and credit.
   ========================================================================== */

export interface Governorate {
  name: string;
  region: "Greater Cairo" | "Alexandria & Coast" | "Delta & Canal" | "Upper Egypt";
  fee: number;
  eta: string;
}

export const SITE_CONFIG = {
  brand: {
    name: "Solène",
    logoText: "SOLÈNE",
    tagline: "Sculptural fine jewelry shaped for quiet light and daily wear.",
    description:
      "Solène is a contemporary fine jewelry house offering sculptural rings, necklaces, earrings, and bracelets in 18K gold vermeil, gold-plated brass, and sterling silver. Crafted for luminous everyday ritual across Egypt.",
    foundedYear: 2024,
    originCity: "Cairo, Egypt",
    siteUrl: "https://solene-demo.vercel.app",
  },

  hero: {
    eyebrow: "Chapter 01 — The Still Light Edit",
    headlineLine1: "FORMS",
    headlineLine2: "OF LIGHT",
    description:
      "Architectural silhouettes cast in 18K gold vermeil, polished gold plate, and sterling silver—designed to catch the quietest shift of evening light.",
    ctaLabel: "Shop the collection",
    ctaHref: "/shop",
    sideIndex: "01",
    sideTitle: "Sculptural Cuffs",
    sideSubtitle: "Hand-finished in Cairo",
    sideDetailCaption: "Nile Fold Cuff — 18K gold vermeil over recycled silver.",
    sideDetailHref: "/product/nile-fold-cuff",
  },

  currency: {
    code: "EGP",
    locale: "en-EG",
    freeShippingThreshold: 4500,
    giftWrapFee: 180,
  },

  contact: {
    email: "atelier@solenejewelry.example",
    phone: "+20 100 000 0000",
    whatsapp: "https://wa.me/201000000000",
    address: "14 El-Gezira Street, Zamalek, Cairo, Egypt",
    hours: "Sunday – Thursday, 11:00 AM – 7:00 PM EET",
  },

  social: [
    { label: "Instagram", href: "https://instagram.com", handle: "@solene.cairo" },
    { label: "Pinterest", href: "https://pinterest.com", handle: "solenecairo" },
    { label: "TikTok", href: "https://tiktok.com", handle: "@solene.cairo" },
  ],

  navigation: [
    { label: "Shop", href: "/shop" },
    { label: "Collections", href: "/#collections" },
    { label: "About", href: "/about" },
    { label: "Care Guide", href: "/care-guide" },
    { label: "Contact", href: "/contact" },
  ],

  footer: {
    shopLinks: [
      { label: "All Pieces", href: "/shop" },
      { label: "Rings", href: "/shop?category=rings" },
      { label: "Necklaces", href: "/shop?category=necklaces" },
      { label: "Earrings", href: "/shop?category=earrings" },
      { label: "Bracelets", href: "/shop?category=bracelets" },
      { label: "Wishlist", href: "/wishlist" },
    ],
    helpLinks: [
      { label: "Shipping & Returns", href: "/shipping-returns" },
      { label: "Jewelry Care Guide", href: "/care-guide" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },

  demo: {
    isDemoStore: true,
    bannerText:
      "Demo Storefront — No real orders are processed and no payment details are collected.",
    instapayHandle: "solene.demo@instapay",
  },

  credit: {
    prefix: "Designed & developed by",
    name: "Norhan Hazem",
    url: "https://www.linkedin.com/in/norhan-hazem/",
  },

  governorates: [
    { name: "Cairo", region: "Greater Cairo", fee: 65, eta: "1–2 business days" },
    { name: "Giza", region: "Greater Cairo", fee: 65, eta: "1–2 business days" },
    { name: "Qalyubia", region: "Greater Cairo", fee: 80, eta: "2–3 business days" },
    { name: "Alexandria", region: "Alexandria & Coast", fee: 85, eta: "2–3 business days" },
    { name: "Matrouh", region: "Alexandria & Coast", fee: 120, eta: "3–5 business days" },
    { name: "Red Sea", region: "Alexandria & Coast", fee: 125, eta: "3–5 business days" },
    { name: "South Sinai", region: "Alexandria & Coast", fee: 130, eta: "3–5 business days" },
    { name: "North Sinai", region: "Alexandria & Coast", fee: 140, eta: "4–6 business days" },
    { name: "Port Said", region: "Delta & Canal", fee: 95, eta: "2–4 business days" },
    { name: "Ismailia", region: "Delta & Canal", fee: 95, eta: "2–4 business days" },
    { name: "Suez", region: "Delta & Canal", fee: 95, eta: "2–4 business days" },
    { name: "Dakahlia", region: "Delta & Canal", fee: 95, eta: "2–4 business days" },
    { name: "Gharbia", region: "Delta & Canal", fee: 95, eta: "2–4 business days" },
    { name: "Sharqia", region: "Delta & Canal", fee: 95, eta: "2–4 business days" },
    { name: "Monufia", region: "Delta & Canal", fee: 95, eta: "2–4 business days" },
    { name: "Beheira", region: "Delta & Canal", fee: 95, eta: "2–4 business days" },
    { name: "Kafr El Sheikh", region: "Delta & Canal", fee: 100, eta: "3–4 business days" },
    { name: "Damietta", region: "Delta & Canal", fee: 95, eta: "2–4 business days" },
    { name: "Fayoum", region: "Upper Egypt", fee: 105, eta: "3–4 business days" },
    { name: "Beni Suef", region: "Upper Egypt", fee: 105, eta: "3–4 business days" },
    { name: "Minya", region: "Upper Egypt", fee: 115, eta: "3–5 business days" },
    { name: "Assiut", region: "Upper Egypt", fee: 120, eta: "3–5 business days" },
    { name: "Sohag", region: "Upper Egypt", fee: 125, eta: "4–5 business days" },
    { name: "Qena", region: "Upper Egypt", fee: 130, eta: "4–6 business days" },
    { name: "Luxor", region: "Upper Egypt", fee: 130, eta: "4–6 business days" },
    { name: "Aswan", region: "Upper Egypt", fee: 135, eta: "4–6 business days" },
    { name: "New Valley", region: "Upper Egypt", fee: 150, eta: "5–7 business days" },
  ] as Governorate[],
} as const;
