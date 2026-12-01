import type { Metadata } from "next";
import { pageMetadata } from "../lib/metadata";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import GradientBackground from "../components/GradientBackground";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Tobias Heeringa — open to new product design opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="relative isolate bg-[#00030c] text-[#fff5ed] min-h-screen flex flex-col">
      {/* Background: Figma Gradient/Contact, behind the whole page */}
      <GradientBackground name="Contact" className="-z-10" />
      <Nav />

      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col items-center justify-center text-center gap-[48px] py-[120px] focus:outline-none" style={{ paddingInline: "var(--page-margin)" }}>
        <div className="flex flex-col gap-[16px]">
          <h1
            className="text-[#fccf9a] font-light leading-[1.1]"
            style={{ fontFamily: "var(--font-nyght-serif)", fontSize: "clamp(40px, 6vw, 96px)" }}
          >
            Ready to chat?
          </h1>
          <p
            className="text-[#fff5ed] font-light"
            style={{ fontFamily: "var(--font-nyght-serif)", fontSize: "clamp(24px, 3vw, 48px)" }}
          >
            Let&apos;s talk business.
          </p>
        </div>

        <p
          className="text-[#fff5ed]/70 text-[18px] leading-[1.8] font-light max-w-[560px]"
          style={{ fontFamily: "var(--font-overused-grotesk)" }}
        >
          I&apos;m currently open to new opportunities. I do my best work for organisations that care about people, planet and impact. Feel free to reach out.
        </p>

        <div className="flex flex-wrap gap-[16px] justify-center">
          <a
            href="mailto:tsheeringa@gmail.com"
            className="bg-[var(--button-fill)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[var(--button-fill-hover)] transition-colors whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/tobias-heeringa/"
            className="bg-[var(--button-fill)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[var(--button-fill-hover)] transition-colors whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            LinkedIn
          </a>
          <a
            href="/Tobias-Heeringa-Senior-Product-Designer-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--button-fill)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[var(--button-fill-hover)] transition-colors whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Resume
          </a>
        </div>
      </main>

      <Footer minimal />
    </div>
  );
}
