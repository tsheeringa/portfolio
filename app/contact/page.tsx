import Nav from "../components/Nav";

function Footer() {
  return (
    <footer className="flex flex-col items-center gap-5 pt-28 pb-12 px-16">
      <div className="flex gap-8">
        <a
          href="mailto:tsheeringa@gmail.com"
          className="text-[#fccf9a] text-[18px] hover:underline"
        >
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/tobias-heeringa/"
          className="text-[#fccf9a] text-[18px] hover:underline"
        >
          LinkedIn
        </a>
        <a href="#" className="text-[#fccf9a] text-[18px] hover:underline">
          Resume
        </a>
      </div>
      <p className="text-[#fccf9a] text-[14px] opacity-60">
        © Tobias Heeringa 2026
      </p>
    </footer>
  );
}

export default function ContactPage() {
  return (
    <div className="bg-[#00030c] text-[#fff5ed] min-h-screen flex flex-col">
      <Nav />

      <main className="flex flex-1 flex-col items-center justify-center px-8 text-center gap-[48px] py-[120px]">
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
            className="bg-[rgba(252,207,154,0.1)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[rgba(252,207,154,0.2)] transition-colors whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/tobias-heeringa/"
            className="bg-[rgba(252,207,154,0.1)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[rgba(252,207,154,0.2)] transition-colors whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="bg-[rgba(252,207,154,0.1)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[rgba(252,207,154,0.2)] transition-colors whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Resume
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
