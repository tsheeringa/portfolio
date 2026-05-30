import Image from "next/image";
import Nav from "../components/Nav";

function Hero() {
  return (
    <section className="relative w-screen h-screen overflow-hidden">
      <Image
        src="/images/homepage_hero_background.webp"
        alt=""
        fill
        priority
        unoptimized
        className="object-cover object-center"
      />

      {/* Two-column grid — 45/55 split */}
      <div
        className="absolute inset-0 z-10 hidden md:grid"
        style={{ gridTemplateColumns: "45fr 55fr" }}
      >
        {/* Left column: text, vertically centred */}
        <div
          className="flex flex-col justify-center gap-[36px]"
          style={{ paddingLeft: "7vw" }}
        >
          <div className="flex flex-col gap-3 font-serif font-light text-[#fccf9a] tracking-[1px]">
            <h1 style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)", lineHeight: 1.1 }}>
              Howdy, i&apos;m Tobias
            </h1>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 5rem)", lineHeight: 1.1 }}>
              I&apos;m a Sydney based Product Designer who crafts impactful experiences for clients and users.
            </h2>
          </div>
        </div>

        {/* Right column: headshot anchored to bottom */}
        <div className="relative flex items-end justify-center">
          <Image
            src="/images/homepage_hero_headshot.webp"
            alt="Tobias Heeringa"
            width={844}
            height={990}
            priority
            unoptimized
            className="w-auto object-contain object-bottom"
            style={{ height: "clamp(700px, 95vh, 1300px)" }}
          />
        </div>
      </div>

      {/* Mobile: single-column stack */}
      <div className="absolute inset-0 z-10 flex flex-col md:hidden">
        <div className="flex flex-col justify-center gap-6 flex-1 px-8 pt-24">
          <div className="flex flex-col gap-2 font-serif font-light text-[#fccf9a] tracking-[1px]">
            <h1 className="text-[36px] leading-[1.1]">Howdy, i&apos;m Tobias</h1>
            <h2 className="text-[28px] leading-[1.2]">
              I&apos;m a Sydney based Product Designer who crafts impactful experiences for clients and users.
            </h2>
          </div>
        </div>
        <div className="flex justify-center items-end" style={{ height: "45vh" }}>
          <Image
            src="/images/homepage_hero_headshot.webp"
            alt="Tobias Heeringa"
            width={844}
            height={990}
            priority
            unoptimized
            className="w-auto object-contain object-bottom h-full"
          />
        </div>
      </div>
    </section>
  );
}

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

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[#fccf9a] text-[13px] tracking-[4px] uppercase"
      style={{ fontFamily: "var(--font-overused-grotesk)" }}
    >
      {children}
    </p>
  );
}

function Divider() {
  return <div className="h-px bg-[#fccf9a]/20 w-full" />;
}

export default function AboutPage() {
  return (
    <div className="bg-[#00030c] text-[#fff5ed] min-h-screen">
      <Nav />
      <Hero />

      {/* ── BODY COPY ─────────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 pt-[100px] pb-[60px]">
        <div className="flex flex-col gap-[32px] max-w-[800px]">
          <p
            className="text-[#fff5ed] text-[20px] leading-[1.8] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            My bold ideas are guided by a strong curiosity and a knack for asking the right questions. A capable generalist, I thrive on tackling diverse design challenges. Give me a problem, and I&apos;ll find a way to solve it, efficiently, creatively, and with a sharp eye for detail.
          </p>
          <p
            className="text-[#fff5ed] text-[20px] leading-[1.8] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            I&apos;m driven by purpose and passionate about meaningful work that creates positive social change. Sustainability and social impact are at the heart of what I do, and I bring a collaborative, respectful approach to every team I join.
          </p>
        </div>
      </section>

      {/* ── TESTIMONIAL ───────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[80px]">
        <div className="flex flex-col gap-[32px] max-w-[900px]">
          <blockquote
            className="text-[#fff5ed] text-[22px] md:text-[28px] leading-[1.6] font-light italic"
            style={{ fontFamily: "var(--font-nyght-serif)" }}
          >
            &ldquo;Working alongside Toby as his manager during his time as a Product Designer at Two Bulls/DEPT® was a true privilege. Toby is one of those exceptional team members who isn&apos;t afraid to ask the ultimate question of &lsquo;Why?&rsquo;. It&apos;s a quality that sets him apart from others and continually impressed me during our time working together.&rdquo;
          </blockquote>
          <div className="flex flex-col gap-[4px]">
            <p
              className="text-[#fccf9a] text-[16px]"
              style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
            >
              Stas Likane
            </p>
            <p
              className="text-[#fff5ed]/60 text-[14px]"
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
            >
              Director, Strategy &amp; Design, DEPT®
            </p>
          </div>
        </div>
      </section>

      {/* ── WORK EXPERIENCE ───────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[80px]">
        <div className="flex flex-col gap-[60px]">
          <div className="flex flex-col gap-[24px]">
            <SectionLabel>Work Experience</SectionLabel>
            <Divider />
          </div>

          <div className="flex flex-col gap-[60px]">

            {/* Mable */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[4px]">
                <p
                  className="text-[#fccf9a] text-[18px] font-light"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
                >
                  Product Designer — Mable
                </p>
                <p
                  className="text-[#fff5ed]/50 text-[14px]"
                  style={{ fontFamily: "var(--font-overused-grotesk)" }}
                >
                  October 2025 – April 2026
                </p>
              </div>
              <p
                className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1"
                style={{ fontFamily: "var(--font-overused-grotesk)" }}
              >
                As a Product Designer within Mable&apos;s Customer Experience Team, I am focused on driving design-led, customer-centric solutions that enhance user satisfaction and strengthen Mable&apos;s differentiation and growth. My role involves championing customer needs and applying high-level design disciplines, including User Experience &amp; Research (UX), User Interface Design (UI), and Service Design.
              </p>
            </div>

            <Divider />

            {/* Circuiti */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[4px]">
                <p
                  className="text-[#fccf9a] text-[18px] font-light"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
                >
                  Senior Product &amp; Graphic Designer — Circuiti
                </p>
                <p
                  className="text-[#fff5ed]/50 text-[14px]"
                  style={{ fontFamily: "var(--font-overused-grotesk)" }}
                >
                  February 2024 – December 2025
                </p>
              </div>
              <p
                className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1"
                style={{ fontFamily: "var(--font-overused-grotesk)" }}
              >
                As the Senior Product and Graphic Designer at Circuiti, I led the design and visual communication of innovative circular economy solutions, driving sustainable transformation for corporate clients. My role encompassed crafting intuitive digital platforms, impactful brand visuals, and data-driven design strategies that align with Circuiti&apos;s mission to eliminate waste streams.
              </p>
            </div>

            <Divider />

            {/* Two Bulls/DEPT® */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[4px]">
                <p
                  className="text-[#fccf9a] text-[18px] font-light"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
                >
                  Product Designer — Two Bulls/DEPT®
                </p>
                <p
                  className="text-[#fff5ed]/50 text-[14px]"
                  style={{ fontFamily: "var(--font-overused-grotesk)" }}
                >
                  March 2022 – August 2023
                </p>
              </div>
              <p
                className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1"
                style={{ fontFamily: "var(--font-overused-grotesk)" }}
              >
                As a Product Designer at Two Bulls/DEPT®, I had the opportunity to work in a world class agency environment to deliver beautiful and user friendly digital solutions for our clients. My role required use of my UX/UI design, visual communication, motion and copywriting skills to design perfect digital interfaces to be developed into websites and apps.
              </p>
            </div>

            <Divider />

            {/* Farmwall */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[4px]">
                <p
                  className="text-[#fccf9a] text-[18px] font-light"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
                >
                  Digital Designer — Farmwall
                </p>
                <p
                  className="text-[#fff5ed]/50 text-[14px]"
                  style={{ fontFamily: "var(--font-overused-grotesk)" }}
                >
                  February 2019 – March 2021
                </p>
              </div>
              <p
                className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1"
                style={{ fontFamily: "var(--font-overused-grotesk)" }}
              >
                As Digital Designer at Farmwall, I developed diverse communication and educational materials, including graphics, digital media, photos, videos, and copy. I also led Farmwall&apos;s online urban farming courses and community, curating written and video educational content and hosting numerous educational videos and live webinars.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── EDUCATION ─────────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[80px]">
        <div className="flex flex-col gap-[60px]">
          <div className="flex flex-col gap-[24px]">
            <SectionLabel>Education</SectionLabel>
            <Divider />
          </div>

          <div className="flex flex-col gap-[60px]">

            {/* RMIT */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[4px]">
                <p
                  className="text-[#fccf9a] text-[18px] font-light"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
                >
                  Sustainability and Social Impact Strategy / User Experience Design / User Interface Design
                </p>
                <p
                  className="text-[#fff5ed]/50 text-[14px]"
                  style={{ fontFamily: "var(--font-overused-grotesk)" }}
                >
                  RMIT Online — 2021–2023
                </p>
              </div>
              <p
                className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1"
                style={{ fontFamily: "var(--font-overused-grotesk)" }}
              >
                Three courses completed: Sustainability and Social Impact Strategy (ESG outcomes in business and product development), User Experience Design (foundational UX skills, full design process), and User Interface Design (UI principles, app interface design, prototyping).
              </p>
            </div>

            <Divider />

            {/* AUT */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[4px]">
                <p
                  className="text-[#fccf9a] text-[18px] font-light"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
                >
                  Bachelor of Creative Technologies
                </p>
                <p
                  className="text-[#fff5ed]/50 text-[14px]"
                  style={{ fontFamily: "var(--font-overused-grotesk)" }}
                >
                  Auckland University of Technology — 2015–2017
                </p>
              </div>
              <p
                className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1"
                style={{ fontFamily: "var(--font-overused-grotesk)" }}
              >
                A project-based degree melding creativity and problem-solving, underpinned by design thinking and emerging technologies. Skills developed: graphic design, illustration, fabrication, electronics, web development, AR/VR, and collaborative teamwork.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
