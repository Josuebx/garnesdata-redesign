import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { TiltLayer } from "@/components/ui/TiltLayer";
import { getMenu } from "@/content/menu";
import { site } from "@/content/site";

const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Garnes Data – Din proaktive IT-partner",
    template: "%s | Garnes Data",
  },
  description: site.description,
  applicationName: "Garnes Data",
  openGraph: {
    type: "website",
    locale: "nb_NO",
    alternateLocale: ["en_GB"],
    siteName: "Garnes Data",
  },
  twitter: { card: "summary_large_image" },
  alternates: {
    languages: { "nb-NO": "/", en: "/english" },
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F3",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const menu = getMenu();
  return (
    <html lang="nb" className={`${satoshi.variable} ${inter.variable}`}>
      <body className="min-h-dvh">
        <a href="#innhold" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
          Hopp til innhold
        </a>
        <MotionProvider>
          <Header menu={menu} />
          <main id="innhold">{children}</main>
          <Footer />
          <TiltLayer />
        </MotionProvider>
      </body>
    </html>
  );
}
