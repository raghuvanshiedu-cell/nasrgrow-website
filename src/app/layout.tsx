import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { siteUrl } from "@/lib/site-url";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: { default: "NasrGrow — Digital Growth & Development", template: "%s | NasrGrow" },
  description: "NasrGrow by NASR Technologies: SEO, AI search (GEO/AEO), web and app development, content marketing and paid advertising.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: "NasrGrow — Digital Growth & Development",
    description: "NasrGrow by NASR Technologies: SEO, AI search (GEO/AEO), web and app development, content marketing and paid advertising.",
    url: "/",
    type: "website",
    siteName: "NasrGrow",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "NasrGrow — Digital Growth & Development", description: "SEO, AI search (GEO/AEO), web and app development, content marketing and paid advertising." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
