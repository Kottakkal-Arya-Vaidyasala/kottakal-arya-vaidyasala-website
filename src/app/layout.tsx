import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import WhatsAppButton from "@/components/common/WhatsAppButton";

import { defaultMetadata, localBusinessSchema } from "./metadata";

/** Google Tag Manager container (managed by the SEO team). All Google tags go through GTM — do not add gtag/GA separately. */
const GTM_ID = "GTM-T9VH483Z";

/* ── Premium Typography Setup ─────────────────────── */

/**
 * Josefin Sans — self-hosted (variable font, weights 100–700, Latin subset).
 * Loaded from the repo instead of Google Fonts so production builds never
 * depend on fonts.googleapis.com being reachable (it broke Cloudflare builds).
 * Licence: SIL Open Font License — see src/fonts/OFL-josefin-sans.txt
 */
const josefinSans = localFont({
  src: "../fonts/josefin-sans-latin-wght-normal.woff2",
  variable: "--font-josefin",
  weight: "100 700",
  display: "swap",
});

export const metadata = defaultMetadata;

/**
 * Root Layout — wraps every page with global providers,
 * navigation, footer, toast system, and floating WhatsApp CTA.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${josefinSans.variable} h-full antialiased`}>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </head>
      <body
        className="bg-background text-foreground flex min-h-full flex-col overflow-x-hidden"
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {/* Responsive Sticky Header Navigation */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">{children}</main>

        {/* Footer Navigation */}
        <Footer />

        {/* Floating WhatsApp CTA — persistent across all pages */}
        <WhatsAppButton />

        {/* Sonner Toast alerts */}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
