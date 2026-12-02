"use client";

// Shared case study building blocks. Each one matches a component in the Figma
// "Components" frame (decision register §13), so design and code change in one place.

import Link from "next/link";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import ResponsiveImage from "../../components/ResponsiveImage";
import GradientBackground from "../../components/GradientBackground";
import type { GradientName } from "../../lib/gradients";

const grotesk = { fontFamily: "var(--font-overused-grotesk)" } as const;

// ─── Hero ─────────────────────────────────────────────────────────────────────
// Values come from the Figma heroes (decision register §12): desktop is designed at a
// 400px-tall hero with a 648px-wide column per side; mobile at 390 × 300.

export interface HeroImage {
  src: string;
  alt: string;
  /** Intrinsic file size */
  width: number;
  height: number;
}

export interface CaseStudyHero {
  /** Figma Gradient/<Page> component */
  gradient: GradientName;
  logo: HeroImage & {
    /** Width on desktop at a 400px hero. The logo is centred in the left column. */
    w: number;
  };
  mockup: HeroImage & {
    /** Desktop, at a 400px hero: left edge from the right column's left edge, width, gap below */
    desktop: { left: number; w: number; bottom: number };
    /** Mobile (390 × 300 hero): width and gap below; always centred */
    mobile: { w: number; bottom: number };
  };
  /** Framed heroes: exact Figma positions at three sizes (replaces the scaled layout above) */
  frames?: HeroFrames;
}

/** An image's box inside the hero, in Figma px: left and top edge, width (height follows the file) */
export interface HeroBox {
  left: number;
  top: number;
  w: number;
}

/** Figma hero frames: mobile (390 wide), laptop (1440 wide) and large desktop (1920 wide) */
export interface HeroFrames {
  mobile: { h: number; mockup: HeroBox };
  laptop: { h: number; logo: HeroBox; mockup: HeroBox };
  large: { h: number; logo: HeroBox; mockup: HeroBox };
}

// Sizes follow the hero's own width (container query units, so the scrollbar doesn't
// count): mobile values below 768; the laptop frame scaled in proportion from 768 to
// 1440; a straight blend from the laptop to the large-desktop frame from 1440 to 1920;
// the large-desktop frame above that (the box stops growing at 1920, centred).
function framesCss(cls: string, f: HeroFrames) {
  const scale = (v: number) => `calc(${v} * 100cqw / 1440)`;
  const blend = (l: number, xl: number) => `calc(${l}px + ${+(xl - l).toFixed(3)} * (100cqw - 1440px) / 480)`;
  const box = (sel: string, b: HeroBox, fn: (k: keyof HeroBox) => string) =>
    `.${cls} ${sel}{left:${fn("left")};top:${fn("top")};width:${fn("w")}}`;
  const L = f.laptop, XL = f.large;
  return (
    `.${cls}{container:${cls}/inline-size;position:relative;max-width:1920px;margin-inline:auto}` +
    `.${cls} .hf-h{height:${f.mobile.h}px}` +
    `.${cls} .hf-img{position:absolute}` +
    `.${cls} .hf-logo{display:none}` +
    `.${cls} .hf-mock{left:50%;transform:translateX(-50%);top:${f.mobile.mockup.top}px;width:${f.mobile.mockup.w}px}` +
    `@container ${cls} (min-width:768px){` +
    `.${cls} .hf-h{height:${scale(L.h)}}.${cls} .hf-logo{display:block}.${cls} .hf-mock{transform:none}` +
    box(".hf-logo", L.logo, (k) => scale(L.logo[k])) +
    box(".hf-mock", L.mockup, (k) => scale(L.mockup[k])) +
    `}` +
    `@container ${cls} (min-width:1440px){` +
    `.${cls} .hf-h{height:${blend(L.h, XL.h)}}` +
    box(".hf-logo", L.logo, (k) => blend(L.logo[k], XL.logo[k])) +
    box(".hf-mock", L.mockup, (k) => blend(L.mockup[k], XL.mockup[k])) +
    `}`
  );
}

function FramedHero({ hero, frames }: { hero: CaseStudyHero; frames: HeroFrames }) {
  const cls = `hf-${hero.gradient.replace(/\W/g, "").toLowerCase()}`;
  const { logo, mockup } = hero;
  return (
    <section className="relative overflow-hidden bg-[#000b26]">
      <GradientBackground name={hero.gradient} />
      <style>{framesCss(cls, frames)}</style>
      <div className={cls}>
        <div className="hf-h" />
        <Image
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          unoptimized
          priority
          className="hf-img hf-logo max-w-none h-auto"
        />
        <div className="hf-img hf-mock">
          <ResponsiveImage
            src={mockup.src}
            alt={mockup.alt}
            width={mockup.width}
            height={mockup.height}
            unoptimized
            priority
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      </div>
    </section>
  );
}

const u = (n: number) => `calc(${n} * var(--u))`;

export function Hero({ hero }: { hero: CaseStudyHero }) {
  if (hero.frames) return <FramedHero hero={hero} frames={hero.frames} />;
  const { logo, mockup } = hero;
  // Centre of the mockup relative to the centre of its 648px column
  const centreOffset = mockup.desktop.left + mockup.desktop.w / 2 - 324;
  return (
    <section className="cs-hero relative overflow-hidden bg-[#000b26]">
      <GradientBackground name={hero.gradient} />

      {/* Mobile: mockup only, centred */}
      <div
        className="absolute left-1/2 -translate-x-1/2 md:hidden"
        style={{ bottom: mockup.mobile.bottom, width: mockup.mobile.w }}
      >
        <ResponsiveImage
          src={mockup.src}
          alt={mockup.alt}
          width={mockup.width}
          height={mockup.height}
          unoptimized
          priority
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      {/* Desktop: logo centred in the left column, mockup placed in the right column */}
      <div className="absolute inset-0 hidden md:flex justify-center">
        <div className="grid grid-cols-2 w-full max-w-[1920px] px-[5vw] h-full">
          <div className="relative">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              unoptimized
              priority
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 max-w-none"
              style={{ width: u(logo.w), height: "auto" }}
            />
          </div>
          <div className="relative">
            <div
              className="absolute -translate-x-1/2"
              style={{
                left: `calc(50% + ${u(centreOffset)})`,
                bottom: u(mockup.desktop.bottom),
                width: u(mockup.desktop.w),
              }}
            >
              <ResponsiveImage
                src={mockup.src}
                alt={mockup.alt}
                width={mockup.width}
                height={mockup.height}
                unoptimized
                priority
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Back link ────────────────────────────────────────────────────────────────

export function BackLink() {
  return (
    <Link
      href="/#projects"
      className="self-start inline-block py-[4px] -my-[4px] text-[#fccf9a]/60 text-[13px] leading-[19.5px] tracking-[4px] uppercase hover:text-[#fccf9a] transition-colors"
      style={grotesk}
    >
      ← All case studies
    </Link>
  );
}

// ─── Tags ─────────────────────────────────────────────────────────────────────
// Tab-shaped pills: tags 2 / 20 / 20 / 2, titles mirrored. Padding 4 / 12 / 5 / 12.

type TagStyle = "craft" | "skills";

const tagColours: Record<TagStyle, { line: string; titleFill: string }> = {
  craft: { line: "#fccf9a", titleFill: "rgba(252, 207, 154, 0.2)" },
  skills: { line: "#fff5ed", titleFill: "rgba(255, 245, 237, 0.2)" },
};

const tagText = "text-[14px] leading-[21px] tracking-[1px] md:text-[16px] md:leading-[24px] md:tracking-normal";

export function Tag({ label, kind }: { label: string; kind: TagStyle }) {
  const c = tagColours[kind];
  return (
    <span
      className={`inline-block border pt-[4px] pb-[5px] px-[12px] rounded-[2px_20px_20px_2px] whitespace-nowrap ${tagText}`}
      style={{ ...grotesk, fontWeight: 400, borderColor: c.line, color: c.line }}
    >
      {label}
    </span>
  );
}

export function TitleTag({ label, kind }: { label: string; kind: TagStyle }) {
  const c = tagColours[kind];
  return (
    <span
      className={`inline-block shrink-0 border pt-[4px] pb-[5px] px-[12px] rounded-[20px_2px_2px_20px] whitespace-nowrap text-center md:w-[60px] md:px-0 ${tagText}`}
      style={{ ...grotesk, fontWeight: 700, borderColor: c.line, color: c.line, background: c.titleFill }}
    >
      {label}
    </span>
  );
}

function TagRow({ title, tags, kind }: { title: string; tags: string[]; kind: TagStyle }) {
  return (
    // Mobile: the title is the first item in the wrapping row (12 / 12).
    // Desktop: the title sits in its own 60px column, 20px gap, tags wrap at 10 / 10.
    <div className="flex flex-wrap md:flex-nowrap gap-[12px] md:gap-[20px] items-start w-full">
      <TitleTag label={title} kind={kind} />
      <div className="contents md:flex md:flex-wrap md:gap-[10px] md:flex-1 md:min-w-0">
        {tags.map((t) => (
          <Tag key={t} label={t} kind={kind} />
        ))}
      </div>
    </div>
  );
}

export function TagGroups({ craftTags, skillsTags }: { craftTags: string[]; skillsTags: string[] }) {
  if (!craftTags.length && !skillsTags.length) return null;
  return (
    <div className="flex flex-col gap-[16px] w-full">
      {craftTags.length > 0 && <TagRow title="Craft" tags={craftTags} kind="craft" />}
      {skillsTags.length > 0 && <TagRow title="Skills" tags={skillsTags} kind="skills" />}
    </div>
  );
}

// ─── Info item (brief panel) ──────────────────────────────────────────────────

export function InfoItem({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex flex-col gap-[8px] items-start">
      <p className="text-[#fccf9a] text-[20px] leading-normal" style={{ ...grotesk, fontWeight: 400 }}>
        {label}
      </p>
      <p className="text-[#fff5ed] text-[20px] leading-[1.74]" style={grotesk}>
        {body}
      </p>
    </div>
  );
}

// ─── Intro: back link, title + year, description, tags, optional brief ───────

export function Intro({
  title,
  date,
  description,
  craftTags,
  skillsTags,
  children,
}: {
  title: string;
  date: string;
  description: string;
  craftTags: string[];
  skillsTags: string[];
  children?: ReactNode;
}) {
  return (
    <section className="flex flex-col w-full" style={{ gap: "var(--intro-gap)" }}>
      <BackLink />
      <div className="flex flex-col items-start w-full" style={{ gap: "var(--intro-block-gap)" }}>
        <div className="flex flex-col items-start">
          <h1
            className="text-[#fccf9a] font-light text-[32px] leading-[48px] md:text-[48px] md:leading-[1.4]"
            style={{ fontFamily: "var(--font-nyght-serif)" }}
          >
            {title}
          </h1>
          <p className="text-[#fccf9a] text-[16px] leading-[24px] md:text-[20px]" style={{ ...grotesk, fontWeight: 300 }}>
            {date}
          </p>
        </div>
        <p
          className="text-[#fff5ed] w-full"
          style={{ ...grotesk, fontWeight: 300, fontSize: "clamp(20px, 2.5vw, 36px)", lineHeight: 1.4 }}
        >
          {description}
        </p>
        <TagGroups craftTags={craftTags} skillsTags={skillsTags} />
        {children}
      </div>
    </section>
  );
}

// ─── Next project ─────────────────────────────────────────────────────────────

export function NextProject({ title, href }: { title: string; href: string }) {
  return (
    <section className="pb-[120px]">
      <div className="h-px bg-[#fccf9a]/20" />
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-[40px] pt-[80px]">
        <div className="flex flex-col gap-[16px]">
          <p className="text-[#fccf9a]/60 text-[13px] tracking-[4px] uppercase" style={grotesk}>
            Next project
          </p>
          <h2
            className="text-[#fccf9a] font-light"
            style={{ fontFamily: "var(--font-nyght-serif)", fontSize: "clamp(28px, 3vw, 48px)" }}
          >
            {title}
          </h2>
        </div>
        <Link
          href={href}
          className="bg-[var(--button-fill)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[var(--button-fill-hover)] transition-colors whitespace-nowrap"
          style={grotesk}
        >
          View Case Study<span className="sr-only">: {title}</span>
        </Link>
      </div>
    </section>
  );
}

// ─── Image corner radius (Figma radius/image: 16 desktop, 8 mobile) ──────────

export const imageRadius: CSSProperties = { borderRadius: "var(--radius-image)" };
