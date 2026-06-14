import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://masjid-zakariya-landing-page.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Masjid App Development | Custom Apps for Mosques & Islamic Organisations",
  description: "Modern mobile app experiences for mosques, madrasahs, charities, and Islamic communities.",
  openGraph: {
    title: "Masjid App Development by Icebyte",
    description: "One app for the moments that matter. Explore the Masjid Zakariya mobile app case study.",
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Icebyte Masjid App Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Masjid App Development by Icebyte",
    description: "One app for the moments that matter. Explore the Masjid Zakariya mobile app case study.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={inter.className}>{children}</body></html>;
}
