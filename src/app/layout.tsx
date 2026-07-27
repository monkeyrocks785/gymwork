import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Liftology | Personal Fitness Training",
  description:
    "Transform your body and mind with Liftology. Certified personal fitness trainer offering customized training programs — hourly, weekly, and monthly packages.",
  keywords: [
    "personal trainer",
    "fitness training",
    "gym",
    "workout",
    "health",
    "Liftology",
    "personal fitness",
    "certified trainer",
  ],
  openGraph: {
    title: "Liftology | Personal Fitness Training",
    description:
      "Transform your body and mind with certified personal fitness training.",
    type: "website",
  },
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
      <body className="min-h-full flex flex-col bg-[#0a0a0a]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
