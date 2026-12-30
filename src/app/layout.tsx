import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BagDrawer } from "@/components/BagDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { MotionRoot } from "@/components/MotionPrimitives";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#603E1E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.brand.siteUrl),
  title: {
    default: `${SITE_CONFIG.brand.name} — Sculptural Fine Jewelry`,
    template: `%s | ${SITE_CONFIG.brand.name}`,
  },
  description: SITE_CONFIG.brand.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.brand.name,
    title: `${SITE_CONFIG.brand.name} — Sculptural Fine Jewelry`,
    description: SITE_CONFIG.brand.tagline,
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 675,
        alt: `${SITE_CONFIG.brand.name} sculptural gold cuff on reflective water`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brand.name} — Sculptural Fine Jewelry`,
    description: SITE_CONFIG.brand.tagline,
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="min-h-screen flex flex-col bg-brown text-pale-gold antialiased selection:bg-gold/30 selection:text-champagne">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:text-espresso focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <MotionRoot>
          <StoreProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <BagDrawer />
            <SearchOverlay />
          </StoreProvider>
        </MotionRoot>
      </body>
    </html>
  );
}
