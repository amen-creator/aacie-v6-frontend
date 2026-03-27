import type { Metadata } from "next";
import { Cairo, Rajdhani, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic"], variable: "--font-cairo" });
const rajdhani = Rajdhani({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-rajdhani" });
const shareTechMono = Share_Tech_Mono({ weight: "400", subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "AACIE V6 | Intelligence Engine",
  description: "Autonomous Arabic Content Intelligence Engine V6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${rajdhani.variable} ${shareTechMono.variable} antialiased min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
