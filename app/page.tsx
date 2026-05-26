import Image from "next/image";
import Nav from "./components/Nav";

const projects = [
  {
    id: "homemade",
    name: "Homemade",
    description: "Lorem ipsum dolor sit amet, sed consectetur adipiscing elit",
    buttonText: "View Case Study",
  },
  {
    id: "mable",
    name: "Mable",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit tempor",
    buttonText: "View Case Study",
  },
  {
    id: "circuiti",
    name: "Circuiti",
    description: "Lorem ipsum dolor sit amet, eiusmod tempor consectetur adipiscing elit eiusmod tempor",
    buttonText: "View Case Study",
  },
];


function Hero() {
  return (
    <section className="relative w-screen h-screen overflow-hidden">
      {/* Background — served as-is, no Next.js processing */}
      <Image
        src="/images/homepage_hero_background.webp"
        alt=""
        fill
        priority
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
              Product Designer
            </h2>
          </div>
          <p
            className="text-[#fccf9a] text-[24px] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)", lineHeight: 1.8, maxWidth: "clamp(300px, 60vw, 782px)" }}
          >
            I design and deliver impactful digital products. I care about user experience, business outcomes, and the craft in between. I&apos;m looking for a mid-senior role where all three matter.
          </p>
          <a
            href="#projects"
            className="self-start bg-[rgba(252,207,154,0.1)] border border-[#fccf9a] rounded-[8px] px-[24px] py-[12px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase whitespace-nowrap hover:bg-[rgba(252,207,154,0.2)] transition-colors"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Explore portfolio ↴
          </a>
        </div>

        {/* Right column: headshot anchored to bottom, fluid height */}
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
            <h1 className="text-[40px] leading-[1.1]">Tobias Heeringa</h1>
            <h2 className="text-[52px] leading-[1.1]">Product Designer</h2>
          </div>
          <p
            className="text-[#fccf9a] text-[18px]"
            style={{ fontFamily: "var(--font-overused-grotesk)", lineHeight: 1.8, maxWidth: "100%" }}
          >
            I design and deliver impactful digital products. I care about user experience, business outcomes, and the craft in between. I&apos;m looking for a mid-senior role where all three matter.
          </p>
          <a
            href="#projects"
            className="self-start bg-[rgba(252,207,154,0.1)] border border-[#fccf9a] rounded-[8px] px-[24px] py-[12px] text-[#fccf9a] text-[14px] tracking-[2.4px] uppercase whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Explore portfolio ↴
          </a>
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

function ProjectCard({
  name,
  description,
  buttonText,
}: (typeof projects)[number]) {
  return (
    <div className="flex flex-col lg:flex-row gap-10 lg:gap-[100px] items-start lg:items-center w-full">
      <div className="bg-[#717171] rounded-[32px] shrink-0 w-full lg:w-[600px] h-[250px] lg:h-[378px]" />
      <div className="flex flex-col gap-[48px] items-start flex-1 min-w-0">
        <div className="flex flex-col gap-[16px] items-start w-full">
          <p
            className="text-[#fccf9a] text-[32px] leading-normal font-light"
            style={{ fontFamily: "var(--font-nyght-serif)" }}
          >
            {name}
          </p>
          <h2
            className="text-[#fff5ed] text-[28px] lg:text-[40px] leading-[1.4] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            {description}
          </h2>
        </div>
        <a
          href="#"
          className="bg-[rgba(252,207,154,0.1)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[rgba(252,207,154,0.2)] transition-colors whitespace-nowrap"
          style={{ fontFamily: "var(--font-overused-grotesk)" }}
        >
          {buttonText}
        </a>
      </div>
    </div>
  );
}


function Footer() {
  return (
    <footer id="contact" className="flex flex-col items-center gap-5 pt-28 pb-12 px-16">
      <div className="flex gap-8">
        <a
          href="mailto:tsheeringa@gmail.com"
          className="text-[#fccf9a] text-[18px] hover:underline"
        >
          Email
        </a>
        <a href="#" className="text-[#fccf9a] text-[18px] hover:underline">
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

export default function Home() {
  return (
    <div className="bg-[#00030c] text-[#fff5ed] min-h-screen">
      <Nav />
      <Hero />

      <section id="projects" className="max-w-[1440px] mx-auto px-8 md:px-16 py-[150px]">
        <div className="flex flex-col items-center mb-[100px]">
          <div className="w-fit flex flex-col gap-[16px]">
            <p
              className="text-[#fff5ed] text-[20px] tracking-[4px] uppercase text-center whitespace-nowrap font-light"
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
            >
              Project Spotlight
            </p>
            <div className="h-px bg-[#fccf9a]/20" />
          </div>
        </div>
        <div className="flex flex-col gap-[100px] lg:gap-[150px]">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
