"use client";

import Nav from "../../components/Nav";
import Image from "next/image";
import { useRef, useCallback, useEffect } from "react";

// ─── useTilt hook ─────────────────────────────────────────────────────────────

function useTilt(multiplier = 8) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      if (window.innerWidth < 1024) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      ref.current.style.transform = `perspective(900px) rotateX(${(y * multiplier).toFixed(2)}deg) rotateY(${(-x * multiplier).toFixed(2)}deg) scale(1.01)`;
    },
    [multiplier]
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}

// ─── VideoPlayer ──────────────────────────────────────────────────────────────
// Forward → 2s hold → reverse → 2s hold → repeat.
// Speed modulated per frame by Math.sin(phase * PI) for ease-in-out.

function VideoPlayer({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current) return;
    const video = videoRef.current;

    video.muted = true;
    video.playsInline = true;

    let rafId: number;
    let timeoutId: ReturnType<typeof setTimeout>;
    let mounted = true;
    const FPS = 60;
    const BASE_STEP = Math.PI / (2 * FPS);

    function startForward() {
      if (!mounted) return;
      let phase = 0;
      const phaseStep = 1 / (FPS * video.duration);
      const tick = () => {
        if (!mounted) return;
        phase = Math.min(1, phase + phaseStep);
        video.currentTime = Math.min(
          video.duration,
          video.currentTime + BASE_STEP * Math.sin(phase * Math.PI)
        );
        if (phase >= 1) {
          video.currentTime = video.duration;
          timeoutId = setTimeout(() => { if (mounted) startReverse(); }, 2000);
        } else {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }

    function startReverse() {
      if (!mounted) return;
      let phase = 0;
      const phaseStep = 1 / (FPS * video.duration);
      const tick = () => {
        if (!mounted) return;
        phase = Math.min(1, phase + phaseStep);
        video.currentTime = Math.max(
          0,
          video.currentTime - BASE_STEP * Math.sin(phase * Math.PI)
        );
        if (phase >= 1) {
          video.currentTime = 0;
          timeoutId = setTimeout(() => { if (mounted) startForward(); }, 2000);
        } else {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }

    const onMetadata = () => { video.currentTime = 0; startForward(); };
    if (video.readyState >= 1) { onMetadata(); }
    else { video.addEventListener("loadedmetadata", onMetadata, { once: true }); }

    return () => { mounted = false; cancelAnimationFrame(rafId); clearTimeout(timeoutId); };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      preload="auto"
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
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

// ─── ScreenCard ───────────────────────────────────────────────────────────────

export interface ScreenCardData {
  label: string;
  caption: string;
  width: number;
  height: number;
  bg: string;
  borderRadius?: string;
  xlWidthClass?: string;
  imageSrc?: string;
}

function ScreenCard({
  label,
  caption,
  width,
  height,
  bg,
  borderRadius = "16px",
  xlWidthClass = "xl:w-auto",
  imageSrc,
}: ScreenCardData) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt();

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`flex flex-col items-center w-full ${xlWidthClass}`}
      style={{ gap: "clamp(1rem, 3vw, 3rem)", transition: "transform 0.3s ease-out" }}
    >
      <div
        className="flex items-center justify-center w-full overflow-hidden"
        style={{
          maxWidth: width,
          aspectRatio: `${width} / ${height}`,
          background: bg,
          borderRadius,
          position: "relative",
        }}
      >
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={label}
            fill
            unoptimized
            className="object-cover"
            style={{ borderRadius }}
          />
        ) : (
          <span
            className="text-[#fff5ed]/40 text-[12px] tracking-[2px] uppercase text-center px-4"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Image placeholder
          </span>
        )}
      </div>
      <div
        className="flex flex-col items-center text-center leading-[1.7] w-full"
        style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "clamp(13px, 1.25vw, 16px)" }}
      >
        <p className="text-[#fccf9a]">{label}</p>
        <p className="text-[#f2f2f2]">{caption}</p>
      </div>
    </div>
  );
}

// ─── WorkRow ──────────────────────────────────────────────────────────────────

export interface WorkSectionData {
  heading: string;
  headingSize?: number;
  body: string;
  imageLabel?: string;
  imageBg?: string;
  imageStyle?: React.CSSProperties;
  imageSrc?: string;
  videoSrc?: string;
  extra?: React.ReactNode;
}

function WorkRow({
  heading,
  headingSize = 36,
  body,
  imageLabel = "Image placeholder",
  imageBg,
  imageStyle,
  imageSrc,
  videoSrc,
  extra,
}: WorkSectionData) {
  const { ref: imageRef, handleMouseMove, handleMouseLeave } = useTilt();

  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-[48px] lg:gap-[clamp(40px,5vw,110px)] w-full">
      <div className="flex flex-col gap-[36px] w-full lg:flex-1 min-w-0">
        <h3
          className="text-[#fccf9a] leading-[1.5] font-light"
          style={{
            fontFamily: "var(--font-overused-grotesk)",
            fontWeight: 300,
            fontSize: `clamp(24px, ${headingSize / 16}rem, ${headingSize}px)`,
          }}
        >
          {heading}
        </h3>
        <p
          className="text-[#f2f2f2] text-[20px] leading-[1.6]"
          style={{ fontFamily: "var(--font-overused-grotesk)" }}
        >
          {body}
        </p>
      </div>
      <div
        ref={imageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full lg:w-[440px] lg:shrink-0 rounded-[16px] overflow-hidden"
        style={{
          background: imageBg ?? "#1a1a1a",
          ...imageStyle,
          aspectRatio: "1 / 1",
          transition: "transform 0.3s ease-out",
          position: "relative",
        }}
      >
        {videoSrc ? (
          <VideoPlayer src={videoSrc} />
        ) : imageSrc ? (
          <Image src={imageSrc} alt={heading} fill unoptimized className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-[#fff5ed]/30 text-[12px] tracking-[2px] uppercase text-center px-4"
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
            >
              {imageLabel}
            </span>
          </div>
        )}
      </div>
      {extra && <div className="w-full mt-[48px]">{extra}</div>}
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="w-full flex items-center justify-center px-8 md:px-[360px] py-[48px]">
      <p
        className="text-[#fccf9a] text-[14px] leading-[1.8]"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        © Tobias Heeringa 2026
      </p>
    </footer>
  );
}

// ─── Prop types ───────────────────────────────────────────────────────────────

export interface CaseStudyLayoutProps {
  // Hero — background
  // When heroBgSrc is provided it replaces the solid overlay entirely.
  // When absent, heroBgColor is used as a soft-light overlay over the dark base.
  heroBgSrc?: string;
  heroBgColor?: string;

  // Hero — logo (hidden on mobile). When heroLogoSrc is absent, an ImagePlaceholder is shown.
  heroLogoSrc?: string;
  heroLogoAlt?: string;
  heroLogoWidth?: number;
  heroLogoHeight?: number;
  heroLogoLeft?: string;              // CSS left value for the outer positioning wrapper
  heroLogoWidthStyle?: string;        // CSS width value applied via inline style on the <Image>
  heroLogoPlaceholderLabel?: string;  // label shown inside the placeholder when no src

  // Hero — phone mockup. When heroMockupSrc is absent, an ImagePlaceholder is shown.
  heroMockupSrc?: string;
  heroMockupAlt?: string;
  heroMockupWidth?: number;
  heroMockupHeight?: number;
  // Desktop positioning and size
  heroMockupDesktopLeft?: string;
  heroMockupDesktopWidthStyle?: string;
  // Mobile height (width: auto, objectFit: contain)
  heroMockupMobileHeightStyle?: string;
  // Optional transform applied to the desktop mockup (e.g. "rotate(-56.54deg)")
  heroMockupDesktopTransform?: string;
  heroMockupPlaceholderLabel?: string; // label shown inside the placeholder when no src
  // When true, anchors the desktop mockup to bottom:0 instead of vertically centering it.
  // Set heroOverflow="visible" alongside this to allow the image to bleed past the hero edges.
  heroMockupDesktopBottomAnchor?: boolean;
  heroMockupMobileBottomAnchor?: boolean;
  // CSS overflow value for the hero <section>. Defaults to "hidden". Set to "visible" when
  // using heroMockupDesktopBottomAnchor so the image can bleed into the section below.
  heroOverflow?: string;
  // CSS max-height for the logo <Image>. Width stays auto so it scales proportionally.
  heroLogoMaxHeight?: string;

  // Metadata
  title: string;
  workplace?: string;
  client?: string;
  date: string;

  // Body content
  description: string;
  craftTags: string[];
  skillsTags: string[];
  briefLabel?: string;  // defaults to "Brief"
  brief: string;
  process: string;
  outcome?: string;
  reflection?: string;

  // Screen cards row — 2 to 4 items
  screenCards: ScreenCardData[];

  // Optional full-width slot rendered between the screen cards row and the first work section
  beforeWorkSections?: React.ReactNode;

  // Work section rows — 2 to 4 items
  workSections: WorkSectionData[];

  // Next project CTA
  nextProjectTitle?: string;
  nextProjectHref?: string;
}

// ─── CaseStudyLayout ─────────────────────────────────────────────────────────

export default function CaseStudyLayout({
  heroBgSrc,
  heroBgColor = "#ff4afc",
  heroLogoSrc,
  heroLogoAlt = "",
  heroLogoWidth = 500,
  heroLogoHeight = 213,
  heroLogoLeft = "clamp(40px, 17vw, 333px)",
  heroLogoWidthStyle,
  heroLogoPlaceholderLabel = "Logo placeholder",
  heroMockupSrc,
  heroMockupAlt = "",
  heroMockupWidth = 260,
  heroMockupHeight = 470,
  heroMockupDesktopLeft = "calc(50% + clamp(160px, 18vw, 361px))",
  heroMockupDesktopWidthStyle,
  heroMockupMobileHeightStyle = "clamp(200px, 36vh, 576px)",
  heroMockupDesktopTransform,
  heroMockupPlaceholderLabel = "Mockup placeholder",
  heroMockupDesktopBottomAnchor = false,
  heroMockupMobileBottomAnchor = false,
  heroOverflow = "hidden",
  heroLogoMaxHeight,
  title,
  workplace,
  client,
  date,
  description,
  craftTags,
  skillsTags,
  briefLabel = "Brief",
  brief,
  process,
  outcome,
  reflection,
  screenCards,
  beforeWorkSections,
  workSections,
  nextProjectTitle,
  nextProjectHref = "#",
}: CaseStudyLayoutProps) {
  const { ref: headerLogoRef, handleMouseMove: headerLogoMove, handleMouseLeave: headerLogoLeave } = useTilt();
  const { ref: headerPhoneRef, handleMouseMove: headerPhoneMove, handleMouseLeave: headerPhoneLeave } = useTilt();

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

        {/* Logo — hidden on mobile */}
        <div
          className="absolute top-1/2 -translate-y-1/2 hidden md:flex"
          style={{ left: heroLogoLeft }}
        >
          <div
            ref={headerLogoRef}
            onMouseMove={headerLogoMove}
            onMouseLeave={headerLogoLeave}
            style={{ transition: "transform 0.3s ease-out" }}
          >
            {heroLogoSrc ? (
              <Image
                src={heroLogoSrc}
                alt={heroLogoAlt}
                width={heroLogoWidth}
                height={heroLogoHeight}
                unoptimized
                priority
                style={{ width: heroLogoWidthStyle ?? heroLogoWidth, height: "auto", ...(heroLogoMaxHeight ? { maxHeight: heroLogoMaxHeight, width: "auto" } : {}) }}
              />
            ) : (
              <ImagePlaceholder
                className="rounded-[8px]"
                style={{ width: heroLogoWidth, height: heroLogoHeight }}
                label={heroLogoPlaceholderLabel}
              />
            )}
          </div>
        </div>

        {/* Mockup — mobile: centred or bottom-anchored */}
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
              style={{
                height: "clamp(200px, 36vh, 576px)",
                aspectRatio: `${heroMockupWidth} / ${heroMockupHeight}`,
                width: "auto",
              }}
              label={heroMockupPlaceholderLabel}
            />
          )}
        </div>

        {/* Mockup — desktop: positioned */}
        <div
          className="absolute hidden md:flex"
          style={{
            left: heroMockupDesktopLeft,
            ...(heroMockupDesktopBottomAnchor
              ? { bottom: 0 }
              : { top: "50%", transform: "translateY(-50%)" }),
          }}
        >
          <div
            ref={headerPhoneRef}
            onMouseMove={headerPhoneMove}
            onMouseLeave={headerPhoneLeave}
            style={{ transition: "transform 0.3s ease-out" }}
          >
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
                style={{
                  width: heroMockupWidth,
                  height: heroMockupHeight,
                  transform: heroMockupDesktopTransform ?? "rotate(-56.54deg)",
                  transformOrigin: "center center",
                }}
                label={heroMockupPlaceholderLabel}
              />
            )}
          </div>
        </div>
      </section>

      {/* ── Section container ────────────────────────────────────────────── */}
      <div className="flex flex-col gap-[80px] lg:gap-[160px] items-center w-full pt-[40px] pb-[80px] md:py-[80px] lg:py-[160px] max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[72px]">

        {/* Title, metadata, description, categories, info panels */}
        <div className="flex flex-col gap-[32px] md:gap-[64px] items-start w-full">

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-[18px] md:gap-[36px] w-full">
            <h1
              className="text-[#fccf9a] font-light shrink-0"
              style={{
                fontFamily: "var(--font-nyght-serif)",
                fontSize: "clamp(32px, 4vw, 48px)",
                lineHeight: "67.2px",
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

          <CategoriesContainer craftTags={craftTags} skillsTags={skillsTags} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[36px] gap-y-[36px] w-full">
            <InfoPanel label={briefLabel} body={brief} />
            <InfoPanel label="Process" body={process} />
            {outcome && <InfoPanel label="Outcome" body={outcome} />}
            {reflection && <InfoPanel label="Reflection" body={reflection} />}
          </div>
        </div>

        {/* Screen cards row */}
        {screenCards.length > 0 && (
          <div className="flex flex-col md:flex-row items-center justify-center gap-[clamp(1rem,3vw,3rem)] md:justify-between md:gap-0 w-full">
            {screenCards.map((card, i) => (
              <ScreenCard key={i} {...card} />
            ))}
          </div>
        )}

        {beforeWorkSections && beforeWorkSections}

        {/* Work section rows */}
        {workSections.map((section, i) => (
          <WorkRow key={i} {...section} />
        ))}
      </div>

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
