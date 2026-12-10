import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { ScrollMotion } from "@/components/scroll-motion";
import { WelcomeModal } from "@/components/welcome-modal";
import { AdvertisementLayout } from "@/components/advertisement-layout";

const siteUrl = "https://fibonacci-visualized.netlify.app";
const socialImage = "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=630&fit=crop&crop=center";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Interactive Fibonacci Sequence Visualizer | Golden Ratio Explorer | Math Learning Tool",
    template: "%s | Fibonacci Visualized",
  },
  description: "🔢 Discover the beauty of mathematics with our interactive Fibonacci sequence visualizer! Watch numbers grow, explore the golden ratio, and see the famous spiral unfold. Perfect for students, educators, and math enthusiasts. Features real-time visualization, customizable starting values, and educational insights.",
  keywords: [
    "fibonacci sequence", "fibonacci sequence visualized", "fibonacci sequence visualised",
    "fibonacci visualization", "fibonacci visualization tool", "fibonacci series visualization",
    "fibonacci spiral visualizer", "fibonacci spiral animation", "golden ratio visualization",
    "golden ratio explorer", "phi ratio", "visual representation of fibonacci sequence",
    "fibonacci sequence tool", "fibonacci generator", "fibonacci sequence app",
    "fibonacci simulation", "fibonacci recursion visualization", "fibonacci code tool",
    "graph fibonacci sequence", "graphing fibonacci sequence", "fibonacci interactive",
    "interactive fibonacci visualizer", "fibonacci learning tool", "math visualization",
    "educational fibonacci", "fibonacci chart", "fibonacci series app",
    "fibonacci visualization online", "fibonacci spiral canvas",
  ],
  authors: [{ name: "Yasir Ali - Mathematics Educator & Full Stack Developer" }],
  creator: "Yasir Ali",
  publisher: "Fibonacci Visualized",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "gtJY7yjoU20YhLJ3TL8oyKCnPWDzCWm6ErybtSlDcrs",
  },
  other: {
    "google-adsense-account": "ca-pub-1179324298187585",
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Fibonacci Visualized",
    url: siteUrl,
    title: "🌟 Interactive Fibonacci Sequence Visualizer | Explore the Golden Ratio",
    description: "🔢 Discover the mathematical beauty of Fibonacci sequences! Watch numbers grow in real-time, explore the golden ratio, and see the famous spiral unfold. Perfect educational tool for students and math enthusiasts.",
    locale: "en_US",
    images: [{ url: socialImage, width: 1200, height: 630, alt: "Interactive Fibonacci sequence visualization with a golden spiral" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@itzyasiii",
    creator: "@itzyasiii",
    title: "🌟 Interactive Fibonacci Sequence Visualizer | Explore the Golden Ratio",
    description: "Discover Fibonacci patterns, explore the Golden Ratio, and follow the famous spiral in an interactive mathematics learning experience.",
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F2E9",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Fibonacci Visualized",
  url: siteUrl + "/",
  description: "An interactive mathematics learning experience exploring Fibonacci patterns, the Golden Ratio and mathematical ideas.",
  publisher: { "@type": "Person", name: "Yasir Ali" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        {process.env.NODE_ENV === "production" ? (
          <Script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1179324298187585"
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        ) : null}
        <AdvertisementLayout>{children}</AdvertisementLayout>
        <WelcomeModal />
        <ScrollMotion />
      </body>
    </html>
  );
}
