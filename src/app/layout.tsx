import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { Geist, Geist_Mono } from "next/font/google";

import Navigation from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer"; 


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "AI-Ready Next.js Starter",
  description: "Zero styling, AI-agent ready, working CRUD demo.",
};

export default function RootLayout({ children, }: {  children: ReactNode}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Navigation />

        <Toaster />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}

