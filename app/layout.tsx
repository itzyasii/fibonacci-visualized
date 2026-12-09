import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://fibonacci-visualized.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Interactive Fibonacci Sequence Visualizer | Golden Ratio Explorer | Math Learning Tool",
  description:
    "🔢 Discover the beauty of mathematics with our interactive Fibonacci sequence visualizer! Watch numbers grow, explore the golden ratio, and see the famous spiral unfold. Perfect for students, educators, and math enthusiasts. Features real-time visualization, customizable starting values, and educational insights.",
  keywords: [
    "fibonacci sequence",
    "fibonacci sequence visualized",
    "fibonacci sequence visualised",
    "fibonacci visualization",
    "fibonacci visualization tool",
    "fibonacci series visualization",
    "fibonacci spiral visualizer",
    "fibonacci spiral animation",
    "golden ratio visualization",
    "golden ratio explorer",
    "phi ratio",
    "visual representation of fibonacci sequence",
    "fibonacci sequence tool",
    "fibonacci generator",
    "fibonacci sequence app",
    "fibonacci simulation",
    "fibonacci recursion visualization",
    "fibonacci code tool",
    "graph fibonacci sequence",
    "graphing fibonacci sequence",
    "fibonacci interactive",
    "interactive fibonacci visualizer",
    "fibonacci learning tool",
    "math visualization",
    "educational fibonacci",
    "fibonacci chart",
    "fibonacci series app",
    "fibonacci visualization online",
    "fibonacci spiral canvas",
    "equations explained",
    "mathematical equations explained",
    "physics equations",
    "quantum mechanics equations",
    "space science facts",
    "quantum physics facts",
    "physics fun facts",\n    "fibonacci calculator",\n    "sequence explorer",\n    "custom recurrence builder",\n    "number theory tools",\n    "prime factorization calculator",\n    "greatest common divisor calculator",\n    "least common multiple calculator",
  ],
  authors: [{ name: "Yasir Ali - Mathematics Educator & Full Stack Developer" }],
  creator: "Yasir Ali",
  other: {
    "twitter:url": siteUrl,
    "article:author": "Yasir Ali",
    "article:section": "Education",
    "article:tag": ["Mathematics", "Education", "Fibonacci", "Golden Ratio"],
  },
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Fibonacci Visualizer",
    url: siteUrl,
    title:
      "🌟 Interactive Fibonacci Sequence Visualizer | Explore the Golden Ratio",
    description:
      "🔢 Discover the mathematical beauty of Fibonacci sequences! Watch numbers grow in real-time, explore the golden ratio, and see the famous spiral unfold. Perfect educational tool for students and math enthusiasts.",
    locale: "en_US",
    images: [
      {
        url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=630&fit=crop&crop=center",
        width: 1200,
        height: 630,
        alt: "Interactive Fibonacci Sequence Visualization with Golden Spiral",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@itzyasiii",
    creator: "@itzyasiii",
    title:
      "🌟 Interactive Fibonacci Sequence Visualizer | Explore the Golden Ratio",
    description:
      "🔢 Discover the mathematical beauty of Fibonacci sequences! Watch numbers grow in real-time, explore the golden ratio, and see the famous spiral unfold. Perfect educational tool for students and math enthusiasts.",
    images: [
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=630&fit=crop&crop=center",
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F2E9",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Fibonacci Visualizer",
  url: siteUrl + "/",
  description:
    "Interactive tool to visualize the Fibonacci sequence, Golden Ratio, and Golden Spiral.",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "Yasir Ali",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
