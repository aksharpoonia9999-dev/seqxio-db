import { Inter } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/common/AppShell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://seqxio-db.vercel.app/dashboard";
const siteName = "Seqxio";
const description =
  "Monitor and manage waste collection operations in real-time.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Seqxio | Dashboard",
    template: "%s | Seqxio",
  },
  description,
  applicationName: siteName,
  generator: "Next.js",
  keywords: [
    "Seqxio",
    "waste management",
    "waste collection",
    "waste tracking",
    "project dashboard",
    "route monitoring",
    "operations dashboard",
    "task management",
    "analytics",
    "reports",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  category: "business",
  referrer: "origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      {
        url: "/assets/images/meta/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/assets/images/meta/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/assets/images/meta/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/assets/images/meta/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_US",
    url: "/",
    title: "Seqxio | Dashboard",
    description,
    images: [
      {
        url: "/assets/images/meta/og-image.png",
        width: 1200,
        height: 630,
        alt: "Seqxio waste collection dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seqxio | Dashboard",
    description,
    images: ["/assets/images/meta/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  appleWebApp: { capable: true, title: siteName, statusBarStyle: "default" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#155234",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white! ">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
