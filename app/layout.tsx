import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import { Toaster } from "sonner";
import { Geist, Outfit, Plus_Jakarta_Sans } from "next/font/google";

import { CartProvider } from "~/context/CartContext";
import { AuthProvider } from "~/context/AuthContext";
import { FeatureGateProvider } from "~/context/FeatureGateContext";
import { RequestQuoteProvider } from "~/context/RequestQuoteContext";
import RequestQuoteModal from "~/components/RequestQuoteModal";

import { OpenAPI } from "@/api/core/OpenAPI";
OpenAPI.BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Global-Tech | Official Tech Licenses & Premium Dashcams",
  description:
    "The direct procurement store for developers, enterprises, and vehicle fleets. Instant digital keys or tracked express delivery with 100% compliant Indian GST invoices.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${geist.variable} ${jakarta.variable}`}
    >
      <body
        className={`${outfit.className} bg-white text-slate-800 antialiased selection:bg-green-500 selection:text-white`}
      >
        <a
          href="#store"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-slate-900 text-white rounded-xl font-semibold shadow-lg focus:outline-none"
        >
          Skip to store
        </a>
        <FeatureGateProvider>
          <AuthProvider>
            <CartProvider>
              <RequestQuoteProvider>
                {children}
                <RequestQuoteModal />
              </RequestQuoteProvider>
            </CartProvider>
          </AuthProvider>
        </FeatureGateProvider>
        <Toaster position="top-right" richColors />
        <Script
          id="razorpay-checkout-js"
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
