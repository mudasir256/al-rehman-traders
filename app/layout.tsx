import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { QuoteProvider } from "@/components/quote";
import { WhatsAppFloat } from "@/components/whatsapp";
import { businessJsonLd } from "@/lib/site";
import "./globals.css";

const display = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Al-Rehman Traders · Printing & Signage in Lahore",
    template: "%s · Al-Rehman Traders",
  },
  description:
    "Flex, backlight boards, 3D letters, neon, screen printing, offset, flags, and election publicity. Two workshops in Lahore — Lakshmi Chowk and Scheme Mor.",
  openGraph: {
    title: "Al-Rehman Traders · Printing & Signage in Lahore",
    description:
      "Printing and advertisement from two workshops in Lahore. Flex, neon, boards, offset, and campaign work.",
    locale: "en_PK",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0c0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink">
        <SmoothScroll>
          <QuoteProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
            <WhatsAppFloat />
          </QuoteProvider>
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
      </body>
    </html>
  );
}
