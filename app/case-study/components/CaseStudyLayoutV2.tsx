"use client";
import { type ReactNode, useRef, useCallback, useState } from "react";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Image from "next/image";
import Lightbox from "../../components/Lightbox";

function useTilt(multiplier = 6) {
  const ref = useRef<HTMLDivElement>(null);
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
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

// ─── Tag ──────────────────────────────────────────────────────────────────────

function Tag({ label, gold = false }: { label: string; gold?: boolean }) {
  return (
    <span
      className={`border px-[15px] py-[5px] rounded-[20px] text-[14px] md:text-[16px] whitespace-nowrap ${
        gold ? "border-[#fccf9a] text-[#fccf9a]" : "border-[#f2f2f2] text-[#f2f2f2]"
      }`}
      style={{ fontFamily: "var(--font-raleway)" }}
    >
      {label}
    </span>
  );
}

// ─── CategoriesContainer ──────────────────────────────────────────────────────

function CategoriesContainer({
  craftTags,
  skillsTags,
}: {
  craftTags: string[];
  skillsTags: string[];
}) {
  return (
    <div className="flex flex-col gap-[16px] items-start w-full">
      <div
        className="flex items-start gap-[1rem] w-full"
        style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
      >
        <p className="text-[#fccf9a] text-[20px] leading-normal shrink-0" style={{ width: "60px" }}>Craft</p>
        <div className="flex flex-wrap gap-[12px] items-start">
          {craftTags.map((t) => <Tag key={t} label={t} gold />)}
        </div>
      </div>
      <div
        className="flex items-start gap-[1rem] w-full"
        style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
      >
        <p className="text-white text-[20px] leading-normal shrink-0" style={{ width: "60px" }}>Skills</p>
        <div className="flex flex-wrap gap-[12px] items-start">
          {skillsTags.map((t) => <Tag key={t} label={t} />)}
        </div>
      </div>
    </div>
  );
}

// ─── InfoPanel ────────────────────────────────────────────────────────────────

function InfoPanel({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex flex-col gap-[8px] items-start">
      <p
        className="text-[#fccf9a] text-[20px] leading-normal"
        style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 500 }}
      >
        {label}
      </p>
      <p
        className="text-[#f2f2f2] text-[20px] leading-[1.74]"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        {body}
      </p>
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
  lightboxSrc,
  lightboxAlt = "",
}: {
  label?: string;
  heading: string;
  body: string;
  children?: ReactNode;
  reversed?: boolean;
  lightboxSrc?: string;
  lightboxAlt?: string;
}) {
  const { ref: tiltRef, handleMouseMove, handleMouseLeave } = useTilt();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[100px]">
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
          onClick={() => lightboxSrc && setLightboxOpen(true)}
          className="flex-1 w-full min-w-0"
          style={{ transition: "transform 0.3s ease-out", cursor: lightboxSrc ? "zoom-in" : "default" }}
        >
          {children ?? <ImagePlaceholder className="aspect-[4/3] rounded-[16px]" />}
        </div>
      </div>
      {lightboxOpen && lightboxSrc && <Lightbox src={lightboxSrc} alt={lightboxAlt} onClose={() => setLightboxOpen(false)} />}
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
  const [lightboxOpen, setLightboxOpen] = useState(false);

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
          onClick={() => setLightboxOpen(true)}
          className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden"
          style={{ transition: "transform 0.3s ease-out", cursor: "zoom-in" }}
        >
          <Image src={imageSrc} alt={imageAlt ?? heading} fill unoptimized className="object-cover" />
        </div>
      )}
      {lightboxOpen && imageSrc && <Lightbox src={imageSrc} alt={imageAlt ?? heading} onClose={() => setLightboxOpen(false)} />}
    </div>
  );
}

// ─── Prop types ───────────────────────────────────────────────────────────────

export interface CaseStudyLayoutV2Props {
  // Hero — background
  heroBgSrc?: string;
  heroBgColor?: string;

  // Hero — logo (hidden on mobile)
  heroLogoSrc?: string;
  heroLogoAlt?: string;
  heroLogoLeft?: string;
  heroLogoWidthStyle?: string;

  // Hero — mockup (no tilt)
  heroMockupSrc?: string;
  heroMockupAlt?: string;
  heroMockupWidth?: number;
  heroMockupHeight?: number;
  heroMockupDesktopLeft?: string;
  heroMockupDesktopWidthStyle?: string;
  heroMockupMobileHeightStyle?: string;
  heroMockupDesktopBottomAnchor?: boolean;
  heroMockupMobileBottomAnchor?: boolean;
  heroMockupDesktopTransform?: string;
  heroOverflow?: string;

  // Metadata / title
  title: string;
  date: string;
  client?: string;
  workplace?: string;

  // Intro
  description: string;
  craftTags?: string[];
  skillsTags?: string[];
  briefLabel?: string;
  brief?: string;

  // Body
  children?: ReactNode;

  // Next project CTA
  nextProjectTitle?: string;
  nextProjectHref?: string;
}

// ─── CaseStudyLayoutV2 ────────────────────────────────────────────────────────

export default function CaseStudyLayoutV2({
  heroBgSrc,
  heroBgColor = "#ff4afc",
  heroMockupSrc,
  heroMockupAlt = "",
  heroMockupWidth = 260,
  heroMockupHeight = 470,
  heroMockupDesktopLeft = "calc(50% + clamp(160px, 18vw, 361px))",
  heroMockupDesktopWidthStyle,
  heroMockupMobileHeightStyle = "clamp(200px, 36vh, 576px)",
  heroMockupDesktopTransform,
  heroMockupDesktopBottomAnchor = false,
  heroMockupMobileBottomAnchor = false,
  heroOverflow = "hidden",
  heroLogoSrc,
  heroLogoAlt = "",
  heroLogoLeft = "clamp(40px, 17vw, 333px)",
  heroLogoWidthStyle,
  title,
  date,
  client,
  workplace,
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
    <div className="bg-[#00030c] text-[#f2f2f2] min-h-screen">

      {/* ── Hero section ────────────────────────────────────────────────── */}
      <section
        className="relative bg-[#000b26]"
        style={{ minHeight: "clamp(250px, 45vh, 720px)", overflow: heroOverflow }}
      >
        {heroBgSrc ? (
          <Image
            src={heroBgSrc}
            alt=""
            fill
            unoptimized
            priority
            className="object-cover object-center"
          />
        ) : (
          <div
            className="absolute inset-0 mix-blend-soft-light opacity-50"
            style={{ backgroundColor: heroBgColor }}
          />
        )}

        <Nav />

        {/* Mobile: mockup only */}
        <div className={heroMockupMobileBottomAnchor ? "absolute bottom-0 left-1/2 -translate-x-1/2 md:hidden" : "absolute inset-0 flex items-center justify-center md:hidden"}>
          {heroMockupSrc ? (
            <Image
              src={heroMockupSrc}
              alt={heroMockupAlt}
              width={heroMockupWidth}
              height={heroMockupHeight}
              unoptimized
              priority
              style={{ height: heroMockupMobileHeightStyle, width: "auto", ...(heroMockupMobileBottomAnchor ? {} : { objectFit: "contain" }) }}
            />
          ) : (
            <ImagePlaceholder
              className="rounded-[32px]"
              style={{ height: "clamp(200px, 36vh, 576px)", aspectRatio: `${heroMockupWidth} / ${heroMockupHeight}`, width: "auto" }}
            />
          )}
        </div>

        {/* Desktop: mockup (right col), centred within max-width container */}
        <div className="absolute inset-0 hidden md:flex items-center justify-center">
          <div className="grid grid-cols-2 w-full max-w-[1920px] px-[5vw] h-full">

            {/* Left col — empty or logo if provided */}
            <div className="flex items-center justify-center">
              {heroLogoSrc && (
                <Image
                  src={heroLogoSrc}
                  alt={heroLogoAlt}
                  width={613}
                  height={117}
                  unoptimized
                  priority
                  style={{ width: heroLogoWidthStyle ?? "auto", height: "auto" }}
                />
              )}
            </div>

            {/* Right col — mockup, centred or bottom-anchored */}
            <div className={`flex justify-center ${heroMockupDesktopBottomAnchor ? "items-end" : "items-center"}`}>
              {heroMockupSrc ? (
                <Image
                  src={heroMockupSrc}
                  alt={heroMockupAlt}
                  width={heroMockupWidth}
                  height={heroMockupHeight}
                  unoptimized
                  priority
                  style={{
                    width: heroMockupDesktopWidthStyle ?? heroMockupWidth,
                    height: "auto",
                    ...(heroMockupDesktopTransform ? { transform: heroMockupDesktopTransform, transformOrigin: "center center" } : {}),
                  }}
                />
              ) : (
                <ImagePlaceholder
                  className="rounded-[32px]"
                  style={{ width: heroMockupWidth, height: heroMockupHeight }}
                />
              )}
            </div>

          </div>
        </div>
      </section>

      {/* ── Title / intro section ────────────────────────────────────────── */}
      <div className="flex flex-col gap-[80px] lg:gap-[160px] items-center w-full pt-[40px] pb-[80px] md:py-[80px] lg:py-[160px] max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[72px]">
        <div className="flex flex-col gap-[32px] md:gap-[64px] items-start w-full">

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-[18px] md:gap-[36px] w-full">
            <h1
              className="text-[#fccf9a] font-light shrink-0"
              style={{
                fontFamily: "var(--font-nyght-serif)",
                fontSize: "clamp(32px, 4vw, 48px)",
                lineHeight: 1.4,
              }}
            >
              {title}
            </h1>

            <div
              className="flex flex-wrap justify-start gap-[16px] md:gap-x-[36px] items-start py-[16px] pr-[16px]"
              style={{ fontFamily: "var(--font-overused-grotesk)", fontWeight: 300 }}
            >
              {workplace && (
                <div className="flex flex-col items-start">
                  <p className="text-white text-[12px] leading-[22px]">Workplace</p>
                  <p className="text-[#fccf9a] text-[16px] leading-[22px]">{workplace}</p>
                </div>
              )}
              {client && (
                <div className="flex flex-col items-start">
                  <p className="text-white text-[12px] leading-[22px]">Client</p>
                  <p className="text-[#fccf9a] text-[16px] leading-[22px]">{client}</p>
                </div>
              )}
              <div className="flex flex-col items-start">
                <p className="text-white text-[12px] leading-[22px]">Date</p>
                <p className="text-[#fccf9a] text-[16px] leading-[22px]">{date}</p>
              </div>
            </div>
          </div>

          <p
            className="text-[#f2f2f2] leading-[1.6] w-full"
            style={{
              fontFamily: "var(--font-overused-grotesk)",
              fontWeight: 300,
              fontSize: "clamp(24px, 3vw, 36px)",
            }}
          >
            {description}
          </p>

          {(craftTags.length > 0 || skillsTags.length > 0) && (
            <CategoriesContainer craftTags={craftTags} skillsTags={skillsTags} />
          )}

          {brief && <InfoPanel label={briefLabel} body={brief} />}
        </div>
      </div>

      {/* ── Body children ────────────────────────────────────────────────── */}
      {children}

      {/* ── Next Project CTA ─────────────────────────────────────────────── */}
      {nextProjectTitle && (
        <section className="max-w-[1440px] mx-auto px-8 md:px-16 pt-[60px] pb-[120px]">
          <div className="h-px bg-[#fccf9a]/20" />
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-[40px] pt-[80px]">
            <div className="flex flex-col gap-[16px]">
              <p
                className="text-[#fccf9a]/60 text-[13px] tracking-[4px] uppercase"
                style={{ fontFamily: "var(--font-overused-grotesk)" }}
              >
                Next project
              </p>
              <h2
                className="text-[#fccf9a] font-light"
                style={{ fontFamily: "var(--font-nyght-serif)", fontSize: "clamp(28px, 3vw, 48px)" }}
              >
                {nextProjectTitle}
              </h2>
            </div>
            <a
              href={nextProjectHref}
              className="bg-[rgba(252,207,154,0.1)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[rgba(252,207,154,0.2)] transition-colors whitespace-nowrap"
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
            >
              View Case Study
            </a>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
