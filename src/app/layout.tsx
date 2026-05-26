import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vamsi Maram | Software Engineer · Full Stack · Backend",
  description:
    "Software engineer, full stack developer, and backend engineer. Building systems, products, and AI features in production.",
  openGraph: {
    title: "Vamsi Maram | Software Engineer · Full Stack · Backend",
    description:
      "From Kafka pipelines to React interfaces to LLM APIs. Software engineer, full stack developer, backend engineer.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable}`}>
      <body className="bg-white text-text-primary antialiased">
        <SmoothScroll>
          {children}
          <GrainOverlay />
        </SmoothScroll>
      </body>
    </html>
  );
}
