import type { Metadata } from "next";
import { Archivo, Oswald } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://davcoconstructionhb.com"),
  title: {
    default: "Davco Construction | Huntington Beach General Contractor",
    template: "%s | Davco Construction",
  },
  description:
    "Licensed and bonded Huntington Beach general contractor for residential and commercial construction, remodels, full builds, and concrete work throughout Orange County.",
  applicationName: "Davco Construction",
  alternates: { canonical: "/" },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Davco Construction",
    title: "Davco Construction | Build It Right. Make It Last.",
    description: "Residential and commercial construction, remodels, full builds, and concrete work in Huntington Beach and throughout Orange County.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Davco Construction — Build it right. Make it last.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Davco Construction | Build It Right. Make It Last.",
    description: "Residential and commercial construction, remodels, full builds, and concrete work in Huntington Beach and throughout Orange County.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${oswald.variable}`}>
        {children}
      </body>
    </html>
  );
}
