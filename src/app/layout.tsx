import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { allowIndexing, site } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, orgId, websiteId } from "@/lib/seo";
import "./globals.css";

// Fonts are self-hosted (OFL, see src/fonts/LICENSE.txt), so the build and the
// visitor's browser never contact a third-party font service.
const inter = localFont({ src: "../fonts/inter-var.woff2", weight: "400 700", variable: "--font-inter", display: "swap" });
const plexSans = localFont({
  src: [
    { path: "../fonts/plex-sans-500.woff2", weight: "500" },
    { path: "../fonts/plex-sans-600.woff2", weight: "600" },
  ],
  variable: "--font-plex-sans",
  display: "swap",
});
const plexMono = localFont({ src: "../fonts/plex-mono-400.woff2", weight: "400", variable: "--font-plex-mono", display: "swap", preload: false });

// Indian scripts, regular weight only to keep pages light. Each file downloads only on pages that show that script.
const kannada = localFont({ weight: "400", display: "swap", preload: false, adjustFontFallback: false, src: "../fonts/noto-kannada.woff2", variable: "--font-kannada", declarations: [{ prop: "unicode-range", value: "U+0964-0965,U+0C80-0CF3,U+200C-200D,U+25CC" }] });
const devanagari = localFont({ weight: "400", display: "swap", preload: false, adjustFontFallback: false, src: "../fonts/noto-devanagari.woff2", variable: "--font-devanagari", declarations: [{ prop: "unicode-range", value: "U+0900-097F,U+200C-200D,U+25CC" }] });
const gujarati = localFont({ weight: "400", display: "swap", preload: false, adjustFontFallback: false, src: "../fonts/noto-gujarati.woff2", variable: "--font-gujarati", declarations: [{ prop: "unicode-range", value: "U+0964-0965,U+0A80-0AFF,U+200C-200D,U+25CC" }] });

/**
 * GitHub Pages can't send security headers, so the policies that work from a
 * <meta> tag are set here. Next's static export needs inline scripts.
 */
const formOrigin = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "").origin;
  } catch {
    return "";
  }
})();
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' ${formOrigin}`.trim(),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Winfin Technologies | AI Software for Banks, NBFCs and Lenders",
    template: "%s | Winfin Technologies",
  },
  description: site.description,
  applicationName: site.name,
  // Indexing is only allowed on the production domain (see ALLOW_INDEXING).
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#101a2d" },
  ],
  colorScheme: "light dark",
};

const themeScript =
  "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${plexSans.variable} ${plexMono.variable} ${kannada.variable} ${devanagari.variable} ${gujarati.variable} h-full antialiased`}
    >
      {process.env.NODE_ENV === "production" && (
        <head>
          <meta httpEquiv="Content-Security-Policy" content={csp} />
        </head>
      )}
      <body className="flex min-h-full flex-col">
        {/* Apply a saved Light/Dark choice before the page renders (no flash). */}
        <Script id="theme-preference" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <JsonLd
          data={{
            "@graph": [
              {
                "@type": "Organization",
                "@id": orgId,
                name: site.name,
                url: absoluteUrl("/"),
                logo: absoluteUrl("/logo.png"),
                email: site.email,
                telephone: site.phoneHref,
                description: site.description,
                slogan: site.tagline,
                address: { "@type": "PostalAddress", addressCountry: "IN" },
              },
              {
                "@type": "WebSite",
                "@id": websiteId,
                name: site.name,
                url: absoluteUrl("/"),
                inLanguage: "en-IN",
                publisher: { "@id": orgId },
              },
            ],
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-5 focus:py-3 focus:font-medium focus:text-on-accent"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
