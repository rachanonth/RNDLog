import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rachanont.com"),
  title: "Rachanont",
  description: "เว็บไซต์อยู่ระหว่างปรับปรุง",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Rachanont",
    description: "เว็บไซต์อยู่ระหว่างปรับปรุง",
    siteName: "Rachanont",
    locale: "th_TH",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Rachanont",
    description: "เว็บไซต์อยู่ระหว่างปรับปรุง",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="th"><body>{children}</body></html>;
}
