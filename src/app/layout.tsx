import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { siteContent } from "@/config/site-content";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  openGraph: {
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    images: [{ url: siteContent.seo.ogImage }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-dvh bg-[var(--color-surface)] text-[var(--color-ink)] antialiased">
        <QueryProvider>
          <SmoothScrollProvider>
            {children}
            <Toaster position="bottom-right" richColors closeButton />
          </SmoothScrollProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
