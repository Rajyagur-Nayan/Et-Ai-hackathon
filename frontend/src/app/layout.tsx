import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import ThreeBackground from "@/components/ThreeBackground";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading" });

import ConciergeChat from "@/components/ConciergeChat";

export const metadata: Metadata = {
  title: "AI Life Concierge",
  description: "Your personalized finance, news, and decision-making platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-gray-950 text-gray-50 antialiased`}
      >
        <ThreeBackground />
        {children}
        {/* <ConciergeChat /> */}
      </body>
    </html>
  );
}
