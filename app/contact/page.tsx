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
            className="t-display-page text-[#fccf9a]"
          >
            Ready to chat?
          </h1>
          <p
            className="t-heading-next text-[#fff5ed]"
          >
            Let&apos;s talk business.
          </p>
        </div>

        <p
          className="t-body-feature text-[#fccf9a] max-w-[28.25em]"
        >
          I&apos;m currently open to full-time, contract or freelance opportunities, solving rewarding problems for people and businesses.<br className="hidden md:inline" /> Please reach out, let&apos;s discuss how I can help.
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
