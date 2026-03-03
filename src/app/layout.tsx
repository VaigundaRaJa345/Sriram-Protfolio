import type { Metadata } from "next";
import { Outfit, Gochi_Hand } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const gochiHand = Gochi_Hand({
  variable: "--font-handwriting",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SRIRAMM | UI/UX Designer Portfolio",
  description: "Motivated UI/UX Designer specializing in user-centered design and prototyping. Digital Scrapbook Portfolio of Sriram.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} ${gochiHand.variable} antialiased bg-charcoal text-foreground`}
      >
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
