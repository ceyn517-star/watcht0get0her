import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Watch Player — Watch Together, Talk Together",
    template: "%s — Watch Player",
  },
  description:
    "Download Watch Player for Windows. Watch videos or listen to music together with friends with synchronized playback and voice chat.",
  metadataBase: new URL("https://watcht0get0her.com"),
  openGraph: {
    title: "Watch Player — Watch Together, Talk Together",
    description:
      "Download Watch Player for Windows. Watch videos or listen to music together with friends with synchronized playback and voice chat.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Watch Player — Watch Together, Talk Together",
    description:
      "Download Watch Player for Windows. Watch videos or listen to music together with friends with synchronized playback and voice chat.",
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
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
