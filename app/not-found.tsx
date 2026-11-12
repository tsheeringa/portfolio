import type { Metadata } from "next";
import Link from "next/link";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Page not found",
};

const buttonClass =
  "bg-[rgba(252,207,154,0.1)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[rgba(252,207,154,0.2)] transition-colors whitespace-nowrap";

export default function NotFound() {
  return (
    <div className="bg-[#00030c] text-[#fff5ed] min-h-screen flex flex-col">
      <Nav />

      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col items-center justify-center px-8 text-center gap-[48px] py-[120px] focus:outline-none">
        <div className="flex flex-col gap-[16px]">
          <h1
            className="text-[#fccf9a] font-light leading-[1.1]"
            style={{ fontFamily: "var(--font-nyght-serif)", fontSize: "clamp(40px, 6vw, 96px)" }}
          >
            Page not found
          </h1>
          <p
            className="text-[#fff5ed] font-light"
            style={{ fontFamily: "var(--font-nyght-serif)", fontSize: "clamp(24px, 3vw, 48px)" }}
          >
            This page doesn&apos;t exist or has moved.
          </p>
        </div>

        <div className="flex flex-wrap gap-[16px] justify-center">
          <Link href="/" className={buttonClass} style={{ fontFamily: "var(--font-overused-grotesk)" }}>
            Home
          </Link>
          <Link href="/#projects" className={buttonClass} style={{ fontFamily: "var(--font-overused-grotesk)" }}>
            Case studies
          </Link>
          <Link href="/contact" className={buttonClass} style={{ fontFamily: "var(--font-overused-grotesk)" }}>
            Contact
          </Link>
        </div>
      </main>

      <Footer minimal />
    </div>
  );
}
