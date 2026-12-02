import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { ConsultModal } from "@/components/ConsultModal";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const title = "Study Abroad Consultancy in Bangladesh | GAC – Global Admissions Consultancy";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.shortName}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "study abroad consultancy Bangladesh",
    "student visa consultant Dhaka",
    "university admission consultancy Bangladesh",
    "study in UK from Bangladesh",
    "study in Canada from Bangladesh",
    "study in Australia from Bangladesh",
    "study in Germany from Bangladesh",
    "bank solvency for student visa",
    "IELTS requirement study abroad",
    "GAC Global Admissions Consultancy",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "education",
  alternates: { canonical: "/", languages: { "en-BD": "/", "x-default": "/" } },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: true, email: true, address: true },
  // TODO: add tokens from Google Search Console / Bing Webmaster Tools.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
  other: { "geo.region": "BD-C", "geo.placename": "Dhaka", "geo.country": "BD" },
};

export const viewport: Viewport = {
  themeColor: "#0A2A6B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-BD" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks script as available before paint; switchers show every panel without it. */}
        <Script id="js-flag" strategy="beforeInteractive">{"document.documentElement.classList.add('js')"}</Script>
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        {children}
        {/* Reads the URL (usePathname), so it streams inside Suspense on dynamic routes. */}
        <Suspense fallback={null}>
          <ConsultModal />
        </Suspense>
      </body>
    </html>
  );
}
