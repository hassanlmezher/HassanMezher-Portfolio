import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hassan-mezher.dev"),
  title: "Hassan Mezher | Software Engineer & Creative Developer",
  description:
    "Portfolio of Hassan Mezher, a Lebanon-based full-stack developer and Computer Science graduate building fast interfaces, dependable APIs, and polished product experiences.",
  keywords: [
    "Hassan Mezher",
    "Software Engineer",
    "Creative Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Lebanon Developer",
  ],
  authors: [{ name: "Hassan Mezher" }],
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "600x600" },
      { url: "/logo.png", type: "image/png", sizes: "800x600" },
    ],
    shortcut: "/favicon.png",
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Hassan Mezher | Software Engineer & Creative Developer",
    description:
      "Selected full-stack work across commerce, booking, discovery, and product design.",
    url: "https://hassan-mezher.dev",
    siteName: "Hassan Mezher Portfolio",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070809",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
