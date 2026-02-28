import type { Metadata } from "next";
import { Orbitron, Exo_2, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Techo — Building Tomorrow's Technology",
    template: "%s | Techo",
  },
  description:
    "Techo is a cutting-edge tech startup specializing in AI, cloud infrastructure, cybersecurity, and custom software. We build the future.",
  keywords: [
    "AI",
    "machine learning",
    "cloud infrastructure",
    "cybersecurity",
    "custom software",
    "tech startup",
  ],
  openGraph: {
    title: "Techo — Building Tomorrow's Technology",
    description:
      "Cutting-edge AI, cloud, and software solutions for forward-thinking businesses.",
    type: "website",
    locale: "en_US",
    siteName: "Techo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${orbitron.variable} ${exo2.variable} ${spaceGrotesk.variable} antialiased noise-overlay`}
      >
        <CursorGlow />
        <Navbar />
        <main className="min-h-screen grid-overlay">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
