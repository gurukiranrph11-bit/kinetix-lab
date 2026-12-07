import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SilkTransitionProvider } from "@/components/providers/SilkTransitionProvider";
import { LabUIProvider } from "@/components/providers/LabUIProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://kinetixlab.vercel.app"
  ),
  title: {
    default: "KINETIX LAB — Strength, Conditioning & Thermal Recovery",
    template: "%s | KINETIX LAB",
  },
  description:
    "18,000 sq ft high-performance athletic facility featuring calibrated powerlifting turf, metabolic conditioning decks, 25m Olympic pool, and 90°C/4°C contrast recovery.",
  keywords: [
    "KINETIX LAB",
    "strength and conditioning gym",
    "powerlifting turf",
    "Olympic swimming pool",
    "sauna and cold plunge recovery",
    "personal training",
  ],
  openGraph: {
    title: "KINETIX LAB — High-Performance Strength, Conditioning & Recovery",
    description:
      "Experience workouts engineered for peak performance—interactive 3D biomechanics, live class timetable, Olympic pool, and contrast thermal recovery.",
    type: "website",
    siteName: "KINETIX LAB",
    images: [
      {
        url: "/images/hero-runner.png",
        width: 1200,
        height: 675,
        alt: "KINETIX LAB Performance Athlete",
      },
    ],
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
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0D0806] text-white antialiased selection:bg-[#FF441A]/30 selection:text-white">
        <SmoothScrollProvider>
          <SilkTransitionProvider>
            <LabUIProvider>{children}</LabUIProvider>
          </SilkTransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
