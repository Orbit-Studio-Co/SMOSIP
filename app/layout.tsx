import type { Metadata } from "next";
import { Fraunces, Manrope, Vazirmatn, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { MotionProvider } from "@/components/shared/motion-provider";
import { LocaleProvider } from "@/lib/i18n/LocaleContext";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/layout/back-to-top";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/data/site-config";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const vazirmatn = Vazirmatn({
  variable: "--font-arabic",
  subsets: ["arabic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://smosip.example.com"),
  title: {
    default: "SMOSIP — Crafted Coffee. Fresh Bakery. Duhok.",
    template: "%s — SMOSIP",
  },
  description:
    "SMOSIP is a premium café & bakery in Duhok, Kurdistan. Handcrafted coffee, artisan pastries, fresh breads, and desserts. Closer To You.",
  keywords: [
    "SMOSIP",
    "cafe Duhok",
    "bakery Duhok",
    "coffee Kurdistan",
    "Duhok restaurant",
  ],
  openGraph: {
    title: "SMOSIP — Crafted Coffee. Fresh Bakery. Duhok.",
    description:
      "Handcrafted coffee, artisan pastries, fresh breads, and desserts in the heart of Duhok.",
    siteName: "SMOSIP",
    locale: "en_US",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "SMOSIP",
  slogan: "Closer To You",
  description:
    "Premium café & bakery in Duhok, Kurdistan. Handcrafted coffee, artisan pastries, fresh breads, and desserts.",
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Duhok",
    addressRegion: "Kurdistan Region",
    addressCountry: "IQ",
  },
  sameAs: [siteConfig.social.instagram, siteConfig.social.facebook, siteConfig.social.tiktok],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fraunces.variable} ${manrope.variable} ${vazirmatn.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LocaleProvider>
            <MotionProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-primary-foreground"
              >
                Skip to content
              </a>
              <Navbar />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
              <BackToTop />
              <Toaster position="bottom-center" />
            </MotionProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
