import type { Metadata } from "next";
import { pageMetadata } from "./lib/metadata";
import Image from "next/image";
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
    bgSrc: "/images/homemade/hm-hero-background.webp",
    mockupSrc: "/images/homemade/HM_mockup.webp",
    mockupBottomAnchor: false,
    mockupInset: "14%",
  },
  {
    id: "mable",
    name: "Mable",
    description: "Customer experience design for disability support platform Mable.",
    href: "/case-study/mable",
    bgSrc: "/images/mable/mable-bg.webp",
    mockupSrc: "/images/mable/mable-hero-mockup.webp",
    mockupBottomAnchor: true,
  },
  {
    id: "circuiti",
    name: "Circuiti",
    description: "Supporting circular economy solution procurement to eliminate waste and reduce emissions.",
    href: "/case-study/circuiti",
    bgSrc: "/images/circuiti/circuiti-background.webp",
    mockupSrc: "/images/circuiti/circuiti_hero_image.webp",
    mockupBottomAnchor: false,
    mockupInset: "14%",
  },
  {
    id: "thrive-by-five",
    name: "Thrive By Five",
    description: "Providing culturally relevant educational resources for parents of infant children.",
    href: "/case-study/thrive-by-five",
    bgSrc: "/images/thrive-by-five/tb5-bg.webp",
    mockupSrc: "/images/thrive-by-five/tb5-hero-mockup.webp",
    mockupBottomAnchor: false,
  },
  {
    id: "translucia",
    name: "Translucia",
    description: "A universe on a scale like no other, the next frontier in digital entertainment.",
    href: "/case-study/translucia",
    bgSrc: "/images/translucia/translucia-bg.webp",
    mockupSrc: "/images/translucia/translucia-hero-mockup.webp",
    mockupBottomAnchor: true,
  },
  {
    id: "ecosystem",
    name: "Ecosystem by Farmwall",
    description: "Connecting people to nature with educational urban farming and regenerative agriculture content.",
    href: "/case-study/ecosystem",
    bgSrc: "/images/ecosystem/ecosystem%20background.webp",
    mockupSrc: "/images/ecosystem/ecosystem%20hero%20image.webp",
    mockupBottomAnchor: true,
  },
];


function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background — served as-is, no Next.js processing */}
      <Image
        src="/images/homepage_hero_background.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        unoptimized
        className="object-cover object-center"
      />

      {/* Two-column grid — 45/55 split gives headshot more room */}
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

        {/* Right column: headshot anchored to bottom, sized by viewport height.
            When the column is narrower than the photo, "safe center" pins it left
            and it bleeds off the right edge; 156cqw caps the crop at ~25% of its width. */}
        <div className="@container relative flex items-end" style={{ justifyContent: "safe center" }}>
          <ResponsiveImage
            src="/images/homepage_hero_headshot.webp"
            alt="Tobias Heeringa"
            width={844}
            height={990}
            priority
            unoptimized
            className="w-auto max-w-none shrink-0 object-contain object-bottom"
            style={{ height: "min(max(700px, 95vh), 1300px, 156cqw)" }}
          />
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
