import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://southampton-software-company.vercel.app"),
  title: "Southampton Software Company — Software that ships",
  description:
    "Websites, apps, and automation that move the needle for businesses in Southampton, UK.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.png", type: "image/png", sizes: "256x256" },
    ],
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Southampton Software Company — Software that ships",
    description:
      "Websites, apps, and automation that move the needle for businesses in Southampton, UK.",
    url: "/",
    siteName: "Southampton Software Company",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Southampton Software Company brand graphic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Southampton Software Company — Software that ships",
    description:
      "Websites, apps, and automation that move the needle for businesses in Southampton, UK.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
