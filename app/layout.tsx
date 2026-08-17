import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ThemeRegistry from "@/components/providers/ThemeRegistry";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Price Intelligence | Executive Overview",
  description:
    "Complete business overview and performance at a glance for price monitoring and seller intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
