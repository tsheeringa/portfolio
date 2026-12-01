"use client";

import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Image from "next/image";
import { useRef, useCallback, useEffect, useState } from "react";
import Lightbox from "../../components/Lightbox";
import { useReducedMotion } from "framer-motion";
import { prefersReducedMotion } from "../../lib/motion";
import { Hero, Intro, InfoItem, NextProject, imageRadius, type CaseStudyHero } from "./parts";

// ─── useTilt hook ─────────────────────────────────────────────────────────────

function useTilt(multiplier = 8) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      if (prefersReducedMotion()) return;
      if (window.innerWidth < 768) return;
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
  const reducedMotion = useReducedMotion();
  // "auto" follows the reduced-motion setting until the visitor presses play/pause
  const [choice, setChoice] = useState<"auto" | "play" | "pause">("auto");
  const [inView, setInView] = useState(false);
  const playing = choice === "play" || (choice === "auto" && !reducedMotion);
  // Only animate while playing and on screen; the loop resumes where it left off
  const active = playing && inView;
  const loop = useRef({ direction: 1 as 1 | -1, phase: 0 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Scrubs forward through the video, holds for 2s, scrubs back, holds, repeats
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active) return;

    video.muted = true;
    video.playsInline = true;

    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;
    const FPS = 60;
    const BASE_STEP = Math.PI / (2 * FPS);

    const tick = () => {
      if (stopped) return;
      const state = loop.current;
      state.phase = Math.min(1, state.phase + 1 / (FPS * video.duration));
      const step = BASE_STEP * Math.sin(state.phase * Math.PI);
      video.currentTime =
        state.direction === 1
          ? Math.min(video.duration, video.currentTime + step)
          : Math.max(0, video.currentTime - step);
      if (state.phase >= 1) {
        video.currentTime = state.direction === 1 ? video.duration : 0;
        state.phase = 0;
        state.direction = state.direction === 1 ? -1 : 1;
        timeoutId = setTimeout(() => { rafId = requestAnimationFrame(tick); }, 2000);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const start = () => { rafId = requestAnimationFrame(tick); };
    if (video.readyState >= 1) start();
    else video.addEventListener("loadedmetadata", start, { once: true });

    return () => {
      stopped = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      video.removeEventListener("loadedmetadata", start);
    };
  }, [active]);

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        preload="auto"
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <button
        onClick={() => setChoice(playing ? "pause" : "play")}
        aria-label={playing ? "Pause animation" : "Play animation"}
        className="absolute bottom-3 right-3 flex items-center justify-center w-[36px] h-[36px] rounded-full border border-[#fccf9a] bg-[rgba(0,3,12,0.6)] text-[#fccf9a] hover:bg-[rgba(0,3,12,0.8)] transition-colors"
      >
        {playing ? (
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <rect x="1.5" y="1" width="3" height="10" rx="0.5" />
            <rect x="7.5" y="1" width="3" height="10" rx="0.5" />
          </svg>
        ) : (
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <path d="M2.5 1.2v9.6a.5.5 0 0 0 .77.42l7.4-4.8a.5.5 0 0 0 0-.84l-7.4-4.8a.5.5 0 0 0-.77.42Z" />
          </svg>
        )}
      </button>
    </>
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
  borderRadius = "var(--radius-image)",
  xlWidthClass = "xl:w-auto",
  imageSrc,
}: ScreenCardData) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`flex flex-col items-center w-full ${xlWidthClass}`}
      style={{ gap: "clamp(1rem, 3vw, 3rem)", transition: "transform 0.3s ease-out" }}
    >
      <button
        onClick={() => imageSrc && setLightboxOpen(true)}
        style={{ cursor: imageSrc ? "zoom-in" : "default", display: "block", width: "100%", maxWidth: width, aspectRatio: `${width} / ${height}`, background: bg, borderRadius, position: "relative", border: "none", padding: 0 }}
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
            className="absolute inset-0 flex items-center justify-center text-[#fff5ed]/40 text-[12px] tracking-[2px] uppercase text-center px-4"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Image placeholder
          </span>
        )}
      </button>
      <div
        className="flex flex-col items-center text-center leading-[1.7] w-full"
        style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "clamp(13px, 1.25vw, 16px)" }}
      >
        <p className="text-[#fccf9a]">{label}</p>
        <p className="text-[#fff5ed]">{caption}</p>
      </div>
      {lightboxOpen && imageSrc && <Lightbox src={imageSrc} alt={label} onClose={() => setLightboxOpen(false)} />}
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
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-[48px] lg:gap-[clamp(40px,5vw,110px)] w-full">
      <div className="flex flex-col gap-[36px] w-full lg:flex-1 min-w-0">
        <h2
          className="text-[#fccf9a] leading-[1.5] font-light"
          style={{
            fontFamily: "var(--font-overused-grotesk)",
            fontWeight: 300,
            fontSize: `clamp(24px, ${headingSize / 16}rem, ${headingSize}px)`,
          }}
        >
          {heading}
        </h2>
        <p
          className="text-[#fff5ed] text-[20px] leading-[1.6]"
          style={{ fontFamily: "var(--font-overused-grotesk)" }}
        >
          {body}
        </p>
      </div>
      <div
        ref={imageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full lg:w-[440px] lg:shrink-0 overflow-hidden"
        style={{
          ...imageRadius,
          background: imageBg ?? "#1a1a1a",
          ...imageStyle,
          aspectRatio: "1 / 1",
          transition: "transform 0.3s ease-out",
          position: "relative",
          cursor: imageSrc && !videoSrc ? "zoom-in" : "default",
        }}
      >
        {videoSrc ? (
          <VideoPlayer src={videoSrc} />
        ) : imageSrc ? (
          <>
            <Image src={imageSrc} alt={heading} fill unoptimized className="object-cover" />
            <button
              onClick={() => setLightboxOpen(true)}
              aria-label={`View full size: ${heading}`}
              style={{ position: "absolute", inset: 0, cursor: "zoom-in", background: "transparent", border: "none" }}
            />
          </>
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
      {lightboxOpen && imageSrc && <Lightbox src={imageSrc} alt={heading} onClose={() => setLightboxOpen(false)} />}
    </div>
  );
}


// ─── Prop types ───────────────────────────────────────────────────────────────

export interface CaseStudyLayoutProps {
  // Hero: background, logo and mockup with their Figma sizes and positions
  hero: CaseStudyHero;

  // Metadata
  title: string;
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
  hero,
  title,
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
  return (
    <div className="bg-[#00030c] text-[#fff5ed] min-h-screen">

      <Nav />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      <Hero hero={hero} />

      <div className="cs-body">
        <Intro title={title} date={date} description={description} craftTags={craftTags} skillsTags={skillsTags}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[36px] w-full">
            <InfoItem label={briefLabel} body={brief} />
            <InfoItem label="Process" body={process} />
            {outcome && <InfoItem label="Outcome" body={outcome} />}
            {reflection && <InfoItem label="Reflection" body={reflection} />}
          </div>
        </Intro>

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

        {nextProjectTitle && <NextProject title={nextProjectTitle} href={nextProjectHref} />}
      </div>

      </main>

      <Footer />
    </div>
  );
}
