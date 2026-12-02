export default function Footer({ minimal = false }: { minimal?: boolean }) {
  return (
    <footer className="w-full px-8 md:px-16 pt-[80px] pb-[48px]">

      {/* Divider */}
      <div className="h-px bg-[#fccf9a]/20 mb-[48px]" />

      {/* Two-column layout */}
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-[40px]">

        {/* Left — name + tagline */}
        <div className="flex flex-col gap-[8px]">
          <p
            className="t-footer-name text-[#fccf9a]"
          >
            Tobias Heeringa
          </p>
          <p
            className="t-footer-tagline text-[#fccf9a]/60"
          >
            Senior Product Designer — Melbourne
          </p>
        </div>

        {/* Right — links + copyright */}
        <div className="flex flex-col items-start md:items-end gap-[20px]">
          {!minimal && (
            <div className="flex gap-[32px]">
              <a
                href="https://www.linkedin.com/in/tobias-heeringa/"
                target="_blank"
                rel="noopener noreferrer"
                className="t-link text-[#fccf9a]/70 hover:opacity-100 transition-opacity"
                style={{ textDecoration: "none", boxShadow: "none", textShadow: "none" }}
              >
                LinkedIn
              </a>
              <a
                href="mailto:tsheeringa@gmail.com"
                className="t-link text-[#fccf9a]/70 hover:opacity-100 transition-opacity"
              >
                Email
              </a>
              <a
                href="/Tobias-Heeringa-Senior-Product-Designer-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="t-link text-[#fccf9a]/70 hover:opacity-100 transition-opacity"
              >
                Resume
              </a>
            </div>
          )}
          <p
            className="t-caption text-[#fccf9a]/60"
          >
            © Tobias Heeringa {new Date().getFullYear()}
          </p>
        </div>

      </div>
    </footer>
  );
}
