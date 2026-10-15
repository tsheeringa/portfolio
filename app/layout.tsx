import type { Metadata } from "next";
import localFont from "next/font/local";
import { Raleway } from "next/font/google";
import "./globals.css";
import PageTransition from "./components/PageTransition";
import AnnouncementBar from "./components/AnnouncementBar";

const nyghtSerif = localFont({
  src: [
    { path: "../fonts/NyghtSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/NyghtSerif-Regular.woff", weight: "400", style: "normal" },
    { path: "../fonts/NyghtSerif-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/NyghtSerif-Light.woff", weight: "300", style: "normal" },
  ],
  variable: "--font-nyght-serif",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-raleway",
  display: "swap",
});

const overusedGrotesk = localFont({
  src: [
    { path: "../fonts/OverusedGrotesk-Roman.woff2", weight: "400", style: "normal" },
    { path: "../fonts/OverusedGrotesk-Roman.woff", weight: "400", style: "normal" },
    { path: "../fonts/OverusedGrotesk-Book.woff2", weight: "300", style: "normal" },
    { path: "../fonts/OverusedGrotesk-Book.woff", weight: "300", style: "normal" },
  ],
  variable: "--font-overused-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tobias Heeringa — Senior Product Designer",
    template: "%s — Tobias Heeringa",
  },
  description: "Melbourne-based Senior Product Designer crafting impactful experiences for businesses and users.",
  openGraph: {
    title: "Tobias Heeringa — Senior Product Designer",
    description: "Melbourne-based Senior Product Designer crafting impactful experiences for businesses and users.",
    url: "https://tobiasheeringa.com",
    siteName: "Tobias Heeringa",
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tobias Heeringa — Senior Product Designer",
    description: "Melbourne-based Senior Product Designer crafting impactful experiences for businesses and users.",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://tobiasheeringa.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nyghtSerif.variable} ${raleway.variable} ${overusedGrotesk.variable}`}>
        <AnnouncementBar />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
