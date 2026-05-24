import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoMonitor - Real-Time Cryptocurrency Price Tracker",
  description:
    "Sistem monitoring harga cryptocurrency real-time dengan fitur alert notifikasi. Mendukung 20 coin teratas berdasarkan market cap.",
  keywords: [
    "cryptocurrency",
    "bitcoin",
    "ethereum",
    "price tracker",
    "real-time",
    "monitoring",
    "alert",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
