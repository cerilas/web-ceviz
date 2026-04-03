import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Ceviz Sağlık | Eğitim, Danışmanlık & Ar-Ge",
  description:
    "Ceviz Arge Eğitim Danışmanlık — Sağlık eğitimleri, danışmanlık hizmetleri ve sağlık alanında yenilikçi Ar-Ge projeleri.",
  keywords: [
    "sağlık eğitimi",
    "sağlık danışmanlık",
    "ar-ge",
    "ceviz sağlık",
    "izmir",
  ],
  openGraph: {
    title: "Ceviz Sağlık | Eğitim, Danışmanlık & Ar-Ge",
    description:
      "Sağlık eğitimleri, danışmanlık hizmetleri ve sağlık alanında yenilikçi Ar-Ge projeleri.",
    url: "https://www.cevizsaglik.com",
    siteName: "Ceviz Sağlık",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
