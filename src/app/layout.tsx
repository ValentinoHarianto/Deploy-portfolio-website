import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { portfolioData } from "@/data/portfolioData";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif-site",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-sans-site",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");
const pageTitle = `${portfolioData.name} — ${portfolioData.role}`;
const pageDescription =
  `Portofolio ${portfolioData.name} dengan fokus pada media sosial, produksi konten, fotografi, videografi, multimedia, dan dokumentasi acara.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    locale: "id_ID",
    siteName: portfolioData.name,
    images: [
      {
        url: portfolioData.portrait,
        alt: `Foto ${portfolioData.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [portfolioData.portrait],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${cormorant.variable} ${dmSans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
