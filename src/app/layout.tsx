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
  metadataBase: new URL("https://tejnarayanprasadt.com"),
  title: "Meta Ads Expert | Tejnarayan Prasad Tharu",
  description:
    "Turn your ads into a predictable sales machine. Meta Ads expert helping businesses scale with proven systems.",
  keywords: [
    "Meta Ads Expert",
    "Facebook Ads Specialist",
    "Tejnarayan Prasad Tharu",
    "TPT",
    "Lead Generation",
    "Meta Ads Strategy",
  ],
  openGraph: {
    title: "Meta Ads Expert | Tejnarayan Prasad Tharu",
    description:
      "Turn your ads into a predictable sales machine. Meta Ads expert helping businesses scale with proven systems.",
    url: "https://tejnarayanprasadt.com",
    siteName: "Tejnarayan Prasad Tharu",
    images: [
      {
        url: "/tpt-brand-logo.png",
        width: 538,
        height: 99,
        alt: "TPT gold logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meta Ads Expert | Tejnarayan Prasad Tharu",
    description:
      "Turn your ads into a predictable sales machine. Meta Ads expert helping businesses scale with proven systems.",
    images: ["/tpt-brand-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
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
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
