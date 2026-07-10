import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Boeing Incident Tracker",
  description:
    "A public-resource dashboard for recent Boeing aircraft incidents, investigations, and source links.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Boeing Incident Tracker",
    description:
      "Recent Boeing aircraft incidents gathered from public aviation safety resources.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Boeing Incident Tracker",
    description:
      "Recent Boeing aircraft incidents gathered from public aviation safety resources.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
