import type { Metadata } from "next";
import localFont from "next/font/local";
import { Raleway } from "next/font/google";
import "./globals.css";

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
});

export const metadata: Metadata = {
  title: "Tobias Heeringa — Product Designer",
  description: "Meaningful work, impactful products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nyghtSerif.variable} ${raleway.variable} ${overusedGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
