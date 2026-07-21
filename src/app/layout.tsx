import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { Providers } from "./providers";
import { PromoBar } from "@/components/layout/PromoBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Tjermin Marketplace — shop a curated catalog of clothing, electronics, and accessories with a fast, smooth experience.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tjermin Marketplace — Premium Online Shopping",
    template: "%s · Tjermin Marketplace",
  },
  description: DESCRIPTION,
  applicationName: "Tjermin Marketplace",
  keywords: [
    "Tjermin",
    "marketplace",
    "online shopping",
    "ecommerce",
    "catalog",
    "clothing",
    "electronics",
  ],
  authors: [{ name: "Tjermin" }],
  openGraph: {
    type: "website",
    siteName: "Tjermin Marketplace",
    title: "Tjermin Marketplace — Premium Online Shopping",
    description: DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Tjermin Marketplace — Premium Online Shopping",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1b2a4a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-navy">
        <Providers>
          <PromoBar />
          <Navbar />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
