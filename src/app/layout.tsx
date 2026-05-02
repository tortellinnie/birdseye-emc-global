import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Birdseye – Giving Poultry Farms the Eyes They Never Had",
  description:
    "AI-powered computer vision poultry litter monitoring. Real-time ammonia sensing, wetness detection, and inventory characterization for modern farms.",
  keywords: ["poultry monitoring", "ammonia sensor", "litter detection", "AgTech", "computer vision", "YOLO", "farm AI"],
  openGraph: {
    title: "Birdseye – Computer Vision Poultry Monitoring",
    description: "24/7 AI-driven surveillance to prevent silent stressors in your flock.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
