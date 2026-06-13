import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UrbanPulse AI — Urban Sustainability Intelligence Platform",
  description: "AI-powered urban sustainability platform with predictive analytics, what-if scenario simulation, anomaly detection, and intelligent recommendations for SDG 11 & SDG 13.",
  keywords: "AI sustainability, urban planning, carbon emissions, climate action, SDG 11, SDG 13, smart cities",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
