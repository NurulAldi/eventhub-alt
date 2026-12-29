import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/context/AuthContext";
import NotificationBootstrap from "@/components/NotificationBootstrap";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function getMetadataBase(): URL {
  const raw = process.env.APP_URL?.trim();
  if (raw) {
    try {
      return new URL(raw);
    } catch {
      // Fallback ke localhost jika APP_URL tidak valid
    }
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    template: "%s | EventHub Kampus",
    default: "EventHub Kampus - Platform Event & Kegiatan Kampus",
  },
  description: "Temukan dan ikuti berbagai event, seminar, workshop, beasiswa, dan kompetisi kampus terbaik di Indonesia.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "EventHub Kampus",
    title: "EventHub Kampus - Platform Event & Kegiatan Kampus",
    description: "Temukan dan ikuti berbagai event, seminar, workshop, beasiswa, dan kompetisi kampus terbaik di Indonesia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EventHub Kampus - Platform Event & Kegiatan Kampus",
    description: "Temukan dan ikuti berbagai event, seminar, workshop, beasiswa, dan kompetisi kampus terbaik di Indonesia.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <AuthProvider>
          <NotificationBootstrap />
          <Suspense fallback={<div className="h-16 bg-white border-b border-gray-200" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </AuthProvider>
      </body>
    </html>
  );
}
