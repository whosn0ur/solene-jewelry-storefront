import { SITE_CONFIG } from "@/config/site";

/**
 * Formats a numeric price in the configured currency (e.g. "EGP 2,450").
 */
export function formatPrice(amount: number): string {
  const formatted = new Intl.NumberFormat(SITE_CONFIG.currency.locale, {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${SITE_CONFIG.currency.code} ${formatted}`;
}

/**
 * Validates common Egyptian mobile numbers:
 * 010xxxxxxxx, 011xxxxxxxx, 012xxxxxxxx, 015xxxxxxxx (optional +20 / 20 prefix).
 */
export function isValidEgyptianPhone(input: string): boolean {
  const cleaned = input.replace(/[\s\-()]/g, "");
  return /^(?:\+?20|0)?1[0125]\d{8}$/.test(cleaned);
}

/**
 * Generates a readable demo order reference (client-side only).
 */
export function generateDemoOrderNumber(): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `SLN-${randomDigits}`;
}
