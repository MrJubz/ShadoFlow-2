import type { Metadata } from "next";
import { Manrope, Inter, Khand, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const khand = Khand({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-khand",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "ShadoFlow - Innovative Digital Solutions",
  description: "ShadoFlow delivers cutting-edge digital solutions for modern businesses. Transform your digital presence with our expert team.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${manrope.variable} ${inter.variable} ${khand.variable} ${geistMono.variable} antialiased bg-background text-primary`}
      >
        <Navbar />
        <main className="min-h-screen flex flex-col relative overflow-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
