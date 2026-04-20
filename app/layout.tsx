import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Link Integrated Healthcare",
  description:
    "Accessible, Figma-aligned homepage implementation for Link Integrated Healthcare."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
