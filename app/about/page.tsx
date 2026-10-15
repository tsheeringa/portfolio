import type { Metadata } from "next";
import Image from "next/image";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "About",
  description: "Melbourne-based Senior Product Designer with a passion for social impact, sustainability, and human-centred design.",
};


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

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="relative w-screen min-h-screen overflow-hidden">
        <Image
          src="/images/about/about_bg.webp"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />

        {/* Desktop */}
        <div
          className="relative z-10 hidden md:grid min-h-screen"
          style={{ gridTemplateColumns: "55fr 45fr" }}
        >
          <div className="flex flex-col justify-center gap-[36px] pt-[160px] pb-[80px]" style={{ paddingLeft: "7vw" }}>
            <div className="flex flex-col gap-[24px] text-[#fccf9a]">
              <h1
                style={{
                  fontFamily: "var(--font-nyght-serif)",
                  fontWeight: 300,
                  fontSize: "clamp(2rem, 4vw, 3.75rem)",
                  lineHeight: 1.4,
                }}
              >
                I&apos;m a Melbourne-based Senior Product Designer crafting impactful experiences for businesses and users.
              </h1>
              <div className="flex flex-col gap-[16px]">
                <p
                  style={{
                    fontFamily: "var(--font-overused-grotesk)",
                    fontWeight: 300,
                    fontSize: "clamp(1rem, 1.5vw, 1.5rem)",
                    lineHeight: "180%",
                  }}
                >
                  I&apos;m a Senior Product Designer delivering impactful work for businesses and users. I help bring clarity to confusing problem spaces, guided by my strong curiosity and sharp eye for detail. My career ambition is to influence positive social and environmental changes through great design.
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-overused-grotesk)",
                    fontWeight: 300,
                    fontSize: "clamp(1rem, 1.5vw, 1.5rem)",
                    lineHeight: "180%",
                  }}
                >
                  I specialise in strategic UX/UI design craft and have 5+ years of experience across agency, startup, enterprise, and freelance environments. I&apos;m skilled in the full design process, from user research and wire-framing to high-fidelity prototyping, stakeholder management and delivery.
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-overused-grotesk)",
                    fontWeight: 300,
                    fontSize: "clamp(1rem, 1.5vw, 1.5rem)",
                    lineHeight: "180%",
                  }}
                >
                  I&apos;m proficient in designing desktop and mobile web products and apps. I&apos;m highly capable with Figma and I have integrated AI tooling into my design workflow. I&apos;ve worked across Agile software delivery environments in collaboration with developers, product owners and executives.
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-overused-grotesk)",
                    fontWeight: 300,
                    fontSize: "clamp(1rem, 1.5vw, 1.5rem)",
                    lineHeight: "180%",
                  }}
                >
                  I always aim to place user, business and development needs at the centre of my practice and I bring a collaborative, respectful approach to every team I join.
                </p>
              </div>
            </div>
          </div>
          <div className="relative flex items-end justify-center">
            <Image
              src="/images/about/about_hero.webp"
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

        {/* Mobile */}
        <div className="relative z-10 flex flex-col md:hidden min-h-screen">
          <div className="flex flex-col justify-center gap-6 flex-1 px-8 pt-24">
            <div className="flex flex-col gap-[20px] font-serif font-light text-[#fccf9a] tracking-[1px]">
              <h1 className="text-[30px] leading-[1.4]">
                I&apos;m a Melbourne-based Senior Product Designer crafting impactful experiences for businesses and users.
              </h1>
              <div className="flex flex-col gap-[12px]">
                <p
                  className="text-[#fccf9a] text-[16px] leading-[1.8]"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 400 }}
                >
                  I&apos;m a Senior Product Designer delivering impactful work for businesses and users. I help bring clarity to confusing problem spaces, guided by my strong curiosity and sharp eye for detail. My career ambition is to influence positive social and environmental changes through great design.
                </p>
                <p
                  className="text-[#fccf9a] text-[16px] leading-[1.8]"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 400 }}
                >
                  I specialise in strategic UX/UI design craft and have 5+ years of experience across agency, startup, enterprise, and freelance environments. I&apos;m skilled in the full design process, from user research and wire-framing to high-fidelity prototyping, stakeholder management and delivery.
                </p>
                <p
                  className="text-[#fccf9a] text-[16px] leading-[1.8]"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 400 }}
                >
                  I&apos;m proficient in designing desktop and mobile web products and apps. I&apos;m highly capable with Figma and I have integrated AI tooling into my design workflow. I&apos;ve worked across Agile software delivery environments in collaboration with developers, product owners and executives.
                </p>
                <p
                  className="text-[#fccf9a] text-[16px] leading-[1.8]"
                  style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 400 }}
                >
                  I always aim to place user, business and development needs at the centre of my practice and I bring a collaborative, respectful approach to every team I join.
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center items-end" style={{ height: "45vh" }}>
            <Image
              src="/images/about/about_hero.webp"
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


      {/* ── TESTIMONIAL ───────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[80px]">
        <div className="flex flex-col md:flex-row gap-[48px] md:gap-[80px] items-start">
          <div className="flex flex-col gap-[32px] flex-1">
            <blockquote
              className="text-[#fff5ed] text-[22px] md:text-[28px] leading-[1.6] font-light italic"
              style={{ fontFamily: "var(--font-nyght-serif)" }}
            >
              &ldquo;Working alongside Toby as his manager during his time as a Product Designer at Two Bulls/DEPT® was a true privilege. Toby is one of those exceptional team members who isn&apos;t afraid to ask the ultimate question of &lsquo;Why?&rsquo;. It&apos;s a quality that sets him apart from others and continually impressed me during our time working together.&rdquo;
            </blockquote>
            <div className="flex flex-col gap-[4px]">
              <p className="text-[#fccf9a] text-[16px]" style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}>
                Stas Likane
              </p>
              <p className="text-[#fff5ed]/60 text-[14px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                Director – Strategy &amp; Design, DEPT®
              </p>
            </div>
          </div>
          <div className="shrink-0 w-[180px] md:w-[220px]">
            <Image
              src="/images/about/stas_likane.webp"
              alt="Stas Likane"
              width={220}
              height={280}
              unoptimized
              className="w-full h-auto rounded-[16px] object-cover"
            />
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

            {/* Today */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[16px]">
                <Image src="/images/about/logo_today.webp" alt="Today" width={144} height={40} unoptimized className="h-[36px] w-auto object-contain object-left" />
                <div className="flex flex-col gap-[4px]">
                  <p className="text-[#fccf9a] text-[18px]" style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}>
                    Senior Product Designer
                  </p>
                  <p className="text-[#fff5ed]/50 text-[14px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                    August 2026 – Present
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-[16px] flex-1">
                <p className="text-[#fff5ed] text-[18px] leading-[1.8] font-light" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                  I&apos;m currently a Senior Product Designer at Today, a design and technology studio that partners with commercial, government and nonprofit organisations to create socially innovative products and services.
                </p>
                <p className="text-[#fff5ed] text-[18px] leading-[1.8] font-light" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                  In this role, I&apos;m working with one of Australia&apos;s largest private health insurers to help members navigate premium increases driven by government policy changes. The work spans public facing interactive web content that helps members understand how the policy changes affect them, through to internal member experiences that allow users to reduce the impact on their cover.
                </p>
                <p className="text-[#fff5ed] text-[18px] leading-[1.8] font-light" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                  This has involved defining service direction with stakeholders, mapping user journeys and wireframes for concept testing with members, refining concepts into production-ready designs, and supporting the team through delivery.
                </p>
              </div>
            </div>

            <Divider />

            {/* Mable */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[16px]">
                <Image src="/images/about/logo_mable.png" alt="Mable" width={120} height={40} unoptimized className="h-[36px] w-auto object-contain object-left" />
                <div className="flex flex-col gap-[4px]">
                  <p className="text-[#fccf9a] text-[18px]" style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}>
                    Product Designer
                  </p>
                  <p className="text-[#fff5ed]/50 text-[14px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                    October 2025 – April 2026
                  </p>
                </div>
              </div>
              <p className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                As a Product Designer within Mable&apos;s Customer Experience Team, I was focused on driving design-led, customer-centric solutions that enhanced user satisfaction and strengthened Mable&apos;s differentiation and growth. My role involved championing customer needs and applying high-level design disciplines, including User Experience &amp; Research (UX), User Interface Design (UI), and Service Design. My focus was primarily across improving job posting and onboarding flows, as well as enhancing the information architecture of user dashboards and financial data.
              </p>
            </div>

            <Divider />

            {/* Circuiti */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[16px]">
                <Image src="/images/about/logo_circuiti.webp" alt="Circuiti" width={120} height={40} unoptimized className="h-[36px] w-auto object-contain object-left" />
                <div className="flex flex-col gap-[4px]">
                  <p className="text-[#fccf9a] text-[18px]" style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}>
                    Product &amp; Digital Designer
                  </p>
                  <p className="text-[#fff5ed]/50 text-[14px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                    February 2024 – December 2025
                  </p>
                </div>
              </div>
              <p className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                As the Product and Digital Designer at Circuiti, I led the design and visual communication of innovative circular economy solutions, driving sustainable transformation for corporate clients. My role encompassed crafting intuitive digital platforms, impactful brand visuals, and data-driven design strategies that align with Circuiti&apos;s mission to eliminate waste streams.
              </p>
            </div>

            <Divider />

            {/* Two Bulls/DEPT® */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[16px]">
                <Image src="/images/about/logo_twobulls.webp" alt="Two Bulls / DEPT®" width={160} height={40} unoptimized className="h-[36px] w-auto object-contain object-left" />
                <div className="flex flex-col gap-[4px]">
                  <p className="text-[#fccf9a] text-[18px]" style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}>
                    Product Designer
                  </p>
                  <p className="text-[#fff5ed]/50 text-[14px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                    March 2022 – August 2023
                  </p>
                </div>
              </div>
              <p className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                As a Product Designer at Two Bulls/DEPT®, I had the opportunity to work in a world class agency environment to deliver beautiful and user friendly digital solutions for our clients. My role required use of my UX/UI design, visual communication, motion and copywriting skills to design perfect digital interfaces to be developed into websites and apps.
              </p>
            </div>

            <Divider />

            {/* Farmwall */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[16px]">
                <Image src="/images/about/logo_farmwall.webp" alt="Farmwall" width={120} height={40} unoptimized className="h-[36px] w-auto object-contain object-left" />
                <div className="flex flex-col gap-[4px]">
                  <p className="text-[#fccf9a] text-[18px]" style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}>
                    Digital Designer
                  </p>
                  <p className="text-[#fff5ed]/50 text-[14px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                    February 2019 – March 2021
                  </p>
                </div>
              </div>
              <p className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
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
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[16px]">
                <Image src="/images/about/logo_rmit.webp" alt="RMIT" width={100} height={40} unoptimized className="h-[36px] w-auto object-contain object-left" />
                <div className="flex flex-col gap-[4px]">
                  <p className="text-[#fccf9a] text-[18px]" style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}>
                    Sustainability and Social Impact Strategy / User Experience Design / User Interface Design
                  </p>
                  <p className="text-[#fff5ed]/50 text-[14px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                    RMIT Online — 2021–2023
                  </p>
                </div>
              </div>
              <p className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                Three courses completed: Sustainability and Social Impact Strategy (ESG outcomes in business and product development), User Experience Design (foundational UX skills, full design process), and User Interface Design (UI principles, app interface design, prototyping).
              </p>
            </div>

            <Divider />

            {/* AUT */}
            <div className="flex flex-col lg:flex-row gap-[24px] lg:gap-[80px] items-start">
              <div className="lg:w-[260px] shrink-0 flex flex-col gap-[16px]">
                <Image src="/images/about/logo_aut.webp" alt="Auckland University of Technology" width={100} height={40} unoptimized className="h-[36px] w-auto object-contain object-left" />
                <div className="flex flex-col gap-[4px]">
                  <p className="text-[#fccf9a] text-[18px]" style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}>
                    Bachelor of Creative Technologies
                  </p>
                  <p className="text-[#fff5ed]/50 text-[14px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
                    Auckland University of Technology — 2015–2017
                  </p>
                </div>
              </div>
              <p className="text-[#fff5ed] text-[18px] leading-[1.8] font-light flex-1" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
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
