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
  logo: HeroImage;
  mockup: HeroImage;
  /** Exact Figma positions at mobile, laptop and large desktop (decision register §12) */
  frames: HeroFrames;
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
function framesCss(cls: string, f: HeroFrames, mockupRatio: number) {
  const scale = (v: number) => `calc(${v} * 100cqw / 1440)`;
  const blend = (l: number, xl: number) => `calc(${l}px + ${+(xl - l).toFixed(3)} * (100cqw - 1440px) / 480)`;
  // A mockup that ends on the hero's bottom edge in Figma is pinned to it, so sub-pixel
  // rounding can't leave a sliver of background showing underneath.
  const flush = (b: HeroBox, h: number) => Math.abs(h - (b.top + b.w * mockupRatio)) < 1.5;
  const box = (sel: string, b: HeroBox, fn: (k: keyof HeroBox) => string, pinned = false) =>
    `.${cls} ${sel}{left:${fn("left")};width:${fn("w")};${pinned ? "top:auto;bottom:0" : `top:${fn("top")};bottom:auto`}}`;
  const L = f.laptop, XL = f.large;
  const pinMobile = flush(f.mobile.mockup, f.mobile.h);
  const pinLaptop = flush(L.mockup, L.h);
  const pinBoth = pinLaptop && flush(XL.mockup, XL.h);
  return (
    `.${cls}{container:${cls}/inline-size;position:relative;max-width:1920px;margin-inline:auto}` +
    `.${cls} .hf-h{height:${f.mobile.h}px}` +
    `.${cls} .hf-img{position:absolute}` +
    `.${cls} .hf-logo{display:none}` +
    `.${cls} .hf-mock{left:50%;transform:translateX(-50%);${pinMobile ? "bottom:0" : `top:${f.mobile.mockup.top}px`};width:${f.mobile.mockup.w}px}` +
    `@container ${cls} (min-width:768px){` +
    `.${cls} .hf-h{height:${scale(L.h)}}.${cls} .hf-logo{display:block}.${cls} .hf-mock{transform:none}` +
    box(".hf-logo", L.logo, (k) => scale(L.logo[k])) +
    box(".hf-mock", L.mockup, (k) => scale(L.mockup[k]), pinLaptop) +
    `}` +
    `@container ${cls} (min-width:1440px){` +
    `.${cls} .hf-h{height:${blend(L.h, XL.h)}}` +
    box(".hf-logo", L.logo, (k) => blend(L.logo[k], XL.logo[k])) +
    box(".hf-mock", L.mockup, (k) => blend(L.mockup[k], XL.mockup[k]), pinBoth) +
    `}`
  );
}

function FramedHero({ hero, frames }: { hero: CaseStudyHero; frames: HeroFrames }) {
  const cls = `hf-${hero.gradient.replace(/\W/g, "").toLowerCase()}`;
  const { logo, mockup } = hero;
  return (
    <section className="relative overflow-hidden bg-[#000b26]">
      <GradientBackground name={hero.gradient} />
      <style>{framesCss(cls, frames, mockup.height / mockup.width)}</style>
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

export function Hero({ hero }: { hero: CaseStudyHero }) {
  return <FramedHero hero={hero} frames={hero.frames} />;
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
// Figma Tag pill: tab-shaped (tags 2 / 20 / 20 / 2, titles mirrored), padding 4 / 12 / 5 / 12.
// Tags are outlined; the Craft / Skills title is filled with a dark Bold label.

type TagStyle = "craft" | "skills";

const tagColour: Record<TagStyle, string> = { craft: "#fccf9a", skills: "#fff5ed" };

// Tag/Small 12 / 21 on mobile, Tag/Large 14 / 24 from 768
const tagText = "text-[12px] leading-[21px] md:text-[14px] md:leading-[24px]";

export function Tag({ label, kind }: { label: string; kind: TagStyle }) {
  const c = tagColour[kind];
  return (
    <span
      className={`inline-block border pt-[4px] pb-[5px] px-[12px] rounded-[2px_20px_20px_2px] whitespace-nowrap ${tagText}`}
      style={{ ...grotesk, fontWeight: 400, borderColor: c, color: c }}
    >
      {label}
    </span>
  );
}

export function TitleTag({ label, kind }: { label: string; kind: TagStyle }) {
  const c = tagColour[kind];
  return (
    <span
      className={`inline-block shrink-0 border pt-[4px] pb-[5px] px-[12px] rounded-[20px_2px_2px_20px] whitespace-nowrap text-center md:w-[60px] md:px-0 ${tagText}`}
      style={{ ...grotesk, fontWeight: 700, borderColor: c, background: c, color: "#00030c" }}
    >
      {label}
    </span>
  );
}

function TagRow({ title, tags, kind }: { title: string; tags: string[]; kind: TagStyle }) {
  // One wrapping row with the title first: 12 / 12 gaps on mobile, 10 / 10 from 768
  return (
    <div className="flex flex-wrap gap-[12px] md:gap-[10px] items-start w-full">
      <TitleTag label={title} kind={kind} />
      {tags.map((t) => (
        <Tag key={t} label={t} kind={kind} />
      ))}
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
