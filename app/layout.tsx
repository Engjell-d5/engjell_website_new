import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import { headers } from "next/headers";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { createMetadata } from "@/lib/metadata";
import { PERSON } from "@/lib/person";
import { TAGLINE } from "@/lib/bio";
import StructuredData from "@/components/StructuredData";
import Reveal from "@/components/site/Reveal";

// Schibsted Grotesk (chosen 16 Dec 2026), variable 400 to 900. Weights in use:
// 400 text, 500 menu, buttons and small labels, 600 headlines and the name.
const sans = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-sans",
  preload: true,
  adjustFontFallback: true,
});

// Font file is in app/fonts directory
const bebasNeue = localFont({
  src: "./fonts/BebasNeue-Bold.ttf",
  weight: "700",
  style: "normal",
  display: "swap",
  variable: "--font-bebas",
  preload: true,
  fallback: ['sans-serif', 'Arial', 'Helvetica'],
  adjustFontFallback: false,
});

export const metadata: Metadata = createMetadata({});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FCFBF9',
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://engjellrraklli.com';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteData = {
    name: 'Engjell Rraklli',
    alternateName: 'Engjëll Rraklli',
    url: siteUrl,
    description: TAGLINE,
    publisher: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Engjell Rraklli',
    },
  };

  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  // Set by middleware.ts from the path: "sq" under /sq, else "en".
  const lang = headers().get('x-site-lang') === 'sq' ? 'sq' : 'en';

  return (
    <html lang={lang} className={`${sans.variable} ${bebasNeue.variable}`} suppressHydrationWarning>
      <head>
        {/* Brand Reveal: first visit to Home in a session only, with motion
            allowed. Shows the opening until components/site/BrandReveal.tsx
            runs; the class goes after 4s whatever happens. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname==='/'&&!sessionStorage.getItem('er-reveal-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('er-reveal');window.__erRevealT=setTimeout(function(){d.classList.remove('er-reveal');d.classList.add('er-revealed')},4000)}}catch(e){}`,
          }}
        />
        {/* Preconnect / DNS prefetch hints for third-party origins used across the site */}
        <link rel="preconnect" href="https://i.ytimg.com" crossOrigin="" />
        <link rel="preconnect" href="https://i9.ytimg.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://www.youtube.com" />
        {gaId && (
          <>
            <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="" />
            <link rel="dns-prefetch" href="https://www.google-analytics.com" />
          </>
        )}
      </head>
      {/* No frame around the page any more: every section runs edge to edge
          and sets its own surface (see globals.css), so the body is just the
          rich-black ground. */}
      <body className={`${sans.className} flex flex-col`}>
        <a href="#main-content" className="skip-link">{lang === 'sq' ? 'Kalo te përmbajtja' : 'Skip to content'}</a>
        <StructuredData type="Person" data={PERSON} />
        <StructuredData type="WebSite" data={websiteData} />
        <Header />
        {children}
        <Footer />
        {gaId && <GoogleAnalytics gaId={gaId} />}
        <Reveal />
      </body>
    </html>
  );
}

