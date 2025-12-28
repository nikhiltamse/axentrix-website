import type { Metadata } from "next";
import { Inter, Oswald, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/layout/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: '--font-oswald',
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: "AXENTRIX ENGINEERING SERVICES - CAD Design, Product Development & Automation Solutions",
  description: "AXENTRIX Engineering Services delivers cutting-edge CAD design, product development, and automation solutions for startups, manufacturers, and SMEs across Mumbai and India.",
  keywords: ["CAD Design", "Product Development", "Automation", "Engineering Services", "Mumbai", "India", "IT Solutions", "AI ML Integration"],
  authors: [{ name: "AXENTRIX Engineering Services" }],
  openGraph: {
    title: "AXENTRIX ENGINEERING SERVICES",
    description: "Engineering excellence through innovation and precision",
    url: "https://axentrix.co.in",
    siteName: "AXENTRIX",
    images: [
      {
        url: "/assets/cover-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AXENTRIX ENGINEERING SERVICES",
    description: "Engineering excellence through innovation and precision",
    images: ["/assets/cover-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
