import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-data"
});

export const metadata: Metadata = {
  title: "Vyntyra ERP Mission Control",
  description: "Quiet luxury educational ERP"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.className} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
