import type { Metadata } from "next";
import { pageMetadata } from "./lib/metadata";
import GradientBackground from "./components/GradientBackground";
import ResponsiveImage from "./components/ResponsiveImage";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ProjectCard from "./components/ProjectCard";
import FadeUp from "./components/FadeUp";
import HeroCTA from "./components/HeroCTA";

export const metadata: Metadata = pageMetadata({
  title: "Tobias Heeringa — Senior Product Designer",
  description: "Melbourne-based Senior Product Designer. Case studies across health tech, sustainability, entertainment, and social impact.",
  path: "/",
  absoluteTitle: true,
});

const projects = [
  {
    id: "homemade",
    name: "Homemade",
    description: "Helping older Australians make sense of their Support at Home care.",
    href: "/case-study/homemade",
    gradient: "Homemade" as const,
    mockupSrc: "/images/homemade/HM_mockup.webp",
    mockupBottomAnchor: false,
    mockupInset: "14%",
  },
  {
    id: "mable",
    name: "Mable",
    description: "Customer experience design for disability support platform Mable.",
    href: "/case-study/mable",
    gradient: "Mable" as const,
    mockupSrc: "/images/mable/mable-hero-mockup.webp",
    mockupBottomAnchor: true,
  },
  {
    id: "circuiti",
    name: "Circuiti",
    description: "Supporting circular economy solution procurement to eliminate waste and reduce emissions.",
    href: "/case-study/circuiti",
    gradient: "Circuiti" as const,
    mockupSrc: "/images/circuiti/circuiti_hero_image.webp",
    mockupBottomAnchor: false,
    mockupInset: "14%",
  },
  {
    id: "thrive-by-five",
    name: "Thrive By Five",
    description: "Providing culturally relevant educational resources for parents of infant children.",
    href: "/case-study/thrive-by-five",
    gradient: "Thrive By Five" as const,
    mockupSrc: "/images/thrive-by-five/tb5-hero-mockup.webp",
    mockupBottomAnchor: false,
    mockupScale: 0.9,
  },
  {
    id: "translucia",
    name: "Translucia",
    description: "A universe on a scale like no other, the next frontier in digital entertainment.",
    href: "/case-study/translucia",
    gradient: "Translucia" as const,
    mockupSrc: "/images/translucia/translucia-hero-mockup.webp",
    mockupBottomAnchor: true,
    mockupScale: 0.95,
  },
  {
    id: "ecosystem",
    name: "Ecosystem by Farmwall",
    description: "Connecting people to nature with educational urban farming and regenerative agriculture content.",
    href: "/case-study/ecosystem",
    gradient: "Ecosystem" as const,
    mockupSrc: "/images/ecosystem/ecosystem%20hero%20image.webp",
    mockupBottomAnchor: true,
  },
];


function Hero() {
  return (
    <section className="@container relative w-full h-screen overflow-hidden">
      {/* Background: Figma Gradient/Home */}
      <GradientBackground name="Home" />

      {/* Headshot (Figma Home / Desktop and Large desktop), on the bottom edge.
          Height: 836 at 1440 wide, 1046 at 1920 (scaled below 1440, blended between); above
          1920 it fills 95% of the screen height. Never taller than 95vh, so the head stays
          clear of the nav.
          Position: at 1440 it hangs 105px off the right edge (centred in Figma's photo
          column); by 1920 it's flush right (Large desktop), and stays flush above that. */}
      <div
        className="absolute bottom-0 z-0 hidden md:block"
        style={{ right: "calc(-1 * max(0px, min(7.2917cqw, 105px - (100cqw - 1440px) * 0.21875)))" }}
      >
        <ResponsiveImage
          src="/images/homepage_hero_headshot.webp"
          alt="Tobias Heeringa"
          width={844}
          height={990}
          priority
          unoptimized
          className="block w-auto max-w-none"
          style={{ height: "min(58.0556cqw, 836px + (100cqw - 1440px) * 0.4375 + max(0px, 100cqw - 1920px) * 10, 95vh)" }}
        />
      </div>

      {/* Text column (the headshot is positioned on its own above) */}
      <div
        className="absolute inset-0 z-10 hidden md:grid"
        style={{ gridTemplateColumns: "45fr 55fr" }}
      >
        {/* Left column: text, vertically centred, fluid padding */}
        <div
          className="flex flex-col justify-center gap-[36px]"
          style={{ paddingLeft: "7vw" }}
        >
          <div className="flex flex-col gap-3 font-serif font-light text-[#fccf9a] tracking-[1px] whitespace-nowrap">
            <h1 style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)", lineHeight: 1.1 }}>
              Tobias Heeringa
            </h1>
            <h2 style={{ fontSize: "clamp(2.5rem, 5.5vw, 6rem)", lineHeight: 1.1 }}>
              Senior Product Designer
            </h2>
          </div>
          <p
            className="text-[#fccf9a] text-[24px] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)", lineHeight: 1.8, maxWidth: "clamp(300px, 60vw, 782px)" }}
          >
            I design and deliver impactful digital products. I care about user experience, business outcomes, and the craft in between. I&apos;m looking for a role where all three matter.
          </p>
          <HeroCTA
            className="self-start bg-[var(--button-fill)] border border-[#fccf9a] rounded-[8px] px-[24px] py-[12px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase whitespace-nowrap hover:bg-[var(--button-fill-hover)] transition-colors"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Explore portfolio ↴
          </HeroCTA>
        </div>
      </div>

      {/* Mobile: single-column stack */}
      <div className="absolute inset-0 z-10 flex flex-col md:hidden">
        <div className="flex flex-col justify-center gap-6 flex-1 px-8 pt-24">
          <div className="flex flex-col gap-2 font-serif font-light text-[#fccf9a] tracking-[1px]">
            <h1 className="text-[40px] leading-[1.1]">Tobias Heeringa</h1>
            <h2 className="text-[52px] leading-[1.1]">Senior Product Designer</h2>
          </div>
          <p
            className="text-[#fccf9a] text-[18px]"
            style={{ fontFamily: "var(--font-overused-grotesk)", lineHeight: 1.8, maxWidth: "100%" }}
          >
            I design and deliver impactful digital products. I care about user experience, business outcomes, and the craft in between. I&apos;m looking for a role where all three matter.
          </p>
          <HeroCTA
            className="self-start bg-[var(--button-fill)] border border-[#fccf9a] rounded-[8px] px-[24px] py-[12px] text-[#fccf9a] text-[14px] tracking-[2.4px] uppercase whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Explore portfolio ↴
          </HeroCTA>
        </div>
        <div className="flex justify-center items-end" style={{ height: "45vh" }}>
          <ResponsiveImage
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


// Structured data so search engines can show who Toby is (name, role, location, LinkedIn)
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tobias Heeringa",
  jobTitle: "Senior Product Designer",
  url: "https://tobiasheeringa.com",
  image: "https://tobiasheeringa.com/opengraph-image.png",
  worksFor: { "@type": "Organization", name: "Today" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Melbourne",
    addressRegion: "VIC",
    addressCountry: "AU",
  },
  sameAs: ["https://www.linkedin.com/in/tobias-heeringa/"],
  knowsAbout: ["Product design", "UX design", "UI design", "Service design", "User research"],
};

export default function Home() {
  return (
    <div className="bg-[#00030c] text-[#fff5ed] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
      <Hero />

      <section id="projects" className="max-w-[1440px] mx-auto py-[150px]" style={{ paddingInline: "var(--page-margin)" }}>
        <div className="flex flex-col items-center mb-[100px]">
          <FadeUp className="w-fit flex flex-col gap-[16px]">
            <h2
              className="text-[#fff5ed] text-[20px] tracking-[4px] uppercase text-center whitespace-nowrap font-light"
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
            >
              Case Studies
            </h2>
            <div className="h-px bg-[#fccf9a]/20" />
          </FadeUp>
        </div>
        <div className="flex flex-col gap-[100px] lg:gap-[150px]">
          {projects.map((project, i) => (
            <FadeUp key={project.id} delay={i * 100}>
              <ProjectCard {...project} />
            </FadeUp>
          ))}
        </div>
      </section>

      </main>

      <Footer />
    </div>
  );
}
