import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Inter } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { leadSmartEmbedScript, siteConfig } from "@/config/site";
import { organizationJsonLd } from "@/lib/seo";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-hero",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "PeakGuard Roofing | Reliable Roofing Solutions for Your Home",
    template: "%s | PeakGuard Roofing",
  },
  description:
    "PeakGuard Roofing connects homeowners across the United States with experienced local roofing professionals for replacement, repair, installation, inspection, and storm damage restoration. Free, no-obligation estimates.",
  openGraph: {
    siteName: siteConfig.brandName,
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#142B45",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { ga4MeasurementId, gtmId } = siteConfig;
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${anton.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Theme boot script — runs before first paint so there is no flash
            of the wrong theme. Saved choice in localStorage wins; otherwise
            the visitor's system preference decides. The toggle in the header
            writes the same `peakguard-theme` key. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('peakguard-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        {/* LeadSmart estimate-form embed (category 15, Roofing) — the
            exact snippet LeadSmart issued. It uses document.write, so it
            MUST be a plain parser-blocking script in <head> on every
            page; next/script with afterInteractive/lazyOnload would run
            it after parsing and document.write would wipe the page. It
            hooks into every `.polyares-quote-button` (header, hero,
            estimate sections) and opens the form in place. */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{ __html: leadSmartEmbedScript() }}
        />
        {gtmId && (
          <Script
            id="gtm-head"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        )}
        {ga4MeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`}
              strategy="afterInteractive"
            />
            <Script
              id="ga4"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4MeasurementId}');`,
              }}
            />
          </>
        )}
      </head>
      <body className="bg-white font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-orange focus:px-4 focus:py-2 focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingCallButton />
      </body>
    </html>
  );
}
