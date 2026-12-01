"use client";
import { type ReactNode, useRef, useCallback } from "react";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Image from "next/image";
import LightboxImage from "../../components/LightboxImage";
import { prefersReducedMotion } from "../../lib/motion";
import { Hero, Intro, InfoItem, NextProject, imageRadius, type CaseStudyHero } from "./parts";

function useTilt(multiplier = 6) {
  const ref = useRef<HTMLDivElement>(null);
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (prefersReducedMotion()) return;
    if (window.innerWidth < 768) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${(y * multiplier).toFixed(2)}deg) rotateY(${(-x * multiplier).toFixed(2)}deg) scale(1.01)`;
  }, [multiplier]);
  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
  }, []);
  return { ref, handleMouseMove, handleMouseLeave };
}

// ─── ImagePlaceholder ─────────────────────────────────────────────────────────

function ImagePlaceholder({
  className = "",
  label = "Image placeholder",
  style,
}: {
  className?: string;
  label?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`bg-[#1a1a1a] border border-[#fccf9a]/20 flex items-center justify-center ${className}`}
      style={style}
    >
      <span
        className="text-[#fff5ed]/30 text-[12px] tracking-[2px] uppercase text-center px-4"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Exported primitives ──────────────────────────────────────────────────────

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p
      className="text-[#fccf9a] text-[13px] tracking-[4px] uppercase"
      style={{ fontFamily: "var(--font-overused-grotesk)" }}
    >
      {children}
    </p>
  );
}

export function Divider() {
  return <div className="h-px bg-[#fccf9a]/20" />;
}

export function ContentRow({
  label,
  heading,
  body,
  children,
  reversed = false,
}: {
  label?: string;
  heading: string;
  body: string;
  children?: ReactNode;
  reversed?: boolean;
}) {
  const { ref: tiltRef, handleMouseMove, handleMouseLeave } = useTilt();

  return (
    <section className="w-full">
      <div
        className={`flex flex-col gap-10 lg:gap-[80px] items-start lg:items-center ${
          reversed ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        <div className="flex flex-col gap-[28px] flex-1">
          {label && <SectionLabel>{label}</SectionLabel>}
          <h2
            className="text-[#fccf9a] leading-[1.2]"
            style={{ fontSize: "clamp(24px, 2.5vw, 36px)", fontFamily: "var(--font-overused-grotesk)", fontWeight: 300 }}
          >
            {heading}
          </h2>
          <p
            className="text-[#fff5ed] text-[18px] leading-[1.8] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            {body}
          </p>
        </div>
        <div
          ref={tiltRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="flex-1 w-full min-w-0"
          style={{ transition: "transform 0.3s ease-out" }}
        >
          {children ?? <ImagePlaceholder className="aspect-[4/3]" style={imageRadius} />}
        </div>
      </div>
    </section>
  );
}

export function Quote({
  text,
  attribution,
}: {
  text: string;
  attribution: string;
}) {
  return (
    <div className="flex flex-col gap-[20px] border-l-2 border-[#fccf9a]/40 pl-[32px] py-[8px]">
      <p
        className="text-[#fff5ed] leading-[1.7] font-light"
        style={{ fontFamily: "var(--font-nyght-serif)", fontSize: "clamp(20px, 2.5vw, 28px)" }}
      >
        {text}
      </p>
      <p
        className="text-[#fccf9a]/70 text-[14px] tracking-[1px]"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        {attribution}
      </p>
    </div>
  );
}

export function ProcessStep({
  heading,
  body,
  imageSrc,
  imageAlt,
  iconSrc,
  iconAlt,
}: {
  heading: string;
  body: string;
  imageSrc?: string;
  imageAlt?: string;
  iconSrc?: string;
  iconAlt?: string;
}) {
  const { ref: imgRef, handleMouseMove, handleMouseLeave } = useTilt();

  return (
    <div className="flex flex-col gap-[24px]">
      {iconSrc ? (
        <Image
          src={iconSrc}
          alt={iconAlt ?? ""}
          width={80}
          height={80}
          unoptimized
          className="w-[80px] h-auto shrink-0"
        />
      ) : (
        <div className="w-[48px] h-[48px] rounded-[12px] bg-[#fccf9a]/10 border border-[#fccf9a]/20 flex items-center justify-center shrink-0">
          <div className="w-[20px] h-[20px] rounded-full border border-[#fccf9a]/40" />
        </div>
      )}
      <h3
        className="text-[#fccf9a] leading-[1.3]"
        style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 300, fontSize: "clamp(18px, 1.8vw, 24px)" }}
      >
        {heading}
      </h3>
      <p
        className="text-[#fff5ed] text-[16px] leading-[1.8] font-light"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        {body}
      </p>
      {imageSrc && (
        <div
          ref={imgRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative aspect-[4/3] w-full overflow-hidden"
          style={{ ...imageRadius, transition: "transform 0.3s ease-out" }}
        >
          <LightboxImage src={imageSrc} alt={imageAlt ?? heading} fill className="object-cover" />
        </div>
      )}
    </div>
  );
}

// ─── Prop types ───────────────────────────────────────────────────────────────

export interface CaseStudyLayoutV2Props {
  // Hero: background, logo and mockup with their Figma sizes and positions
  hero: CaseStudyHero;

  // Metadata / title
  title: string;
  date: string;

  // Intro
  description: string;
  craftTags?: string[];
  skillsTags?: string[];
  briefLabel?: string;
  brief?: string;

  // Body: each child is a section; the wrapper sets the gaps between them
  children?: ReactNode;

  // Next project CTA
  nextProjectTitle?: string;
  nextProjectHref?: string;
}

// ─── CaseStudyLayoutV2 ────────────────────────────────────────────────────────

export default function CaseStudyLayoutV2({
  hero,
  title,
  date,
  description,
  craftTags = [],
  skillsTags = [],
  briefLabel = "Brief",
  brief,
  children,
  nextProjectTitle,
  nextProjectHref = "#",
}: CaseStudyLayoutV2Props) {
  return (
    <div className="bg-[#00030c] text-[#fff5ed] min-h-screen">

      <Nav />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      <Hero hero={hero} />

      <div className="cs-body">
        <Intro title={title} date={date} description={description} craftTags={craftTags} skillsTags={skillsTags}>
          {brief && <InfoItem label={briefLabel} body={brief} />}
        </Intro>

        {children}

        {nextProjectTitle && <NextProject title={nextProjectTitle} href={nextProjectHref} />}
      </div>

      </main>

      <Footer />
    </div>
  );
}
