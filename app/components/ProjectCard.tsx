"use client";
import Link from "next/link";
import Image from "next/image";
import GradientBackground from "./GradientBackground";
import type { GradientName } from "../lib/gradients";
import { useRef, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { prefersReducedMotion } from "../lib/motion";

function useTilt(multiplier = 5) {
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

export interface ProjectCardProps {
  name: string;
  description: string;
  href: string;
  gradient?: GradientName;
  mockupSrc?: string;
  mockupBottomAnchor?: boolean;
  mockupInset?: string;
  /** Optional size tweak for the mockup inside the card (1 = fit the box) */
  mockupScale?: number;
}

export default function ProjectCard({ name, description, href, gradient, mockupSrc, mockupBottomAnchor, mockupInset = "5%", mockupScale = 1 }: ProjectCardProps) {
  const router = useRouter();
  const { ref: tiltRef, handleMouseMove, handleMouseLeave: handleTiltLeave } = useTilt();
  const [pressed, setPressed] = useState(false);

  return (
    <div
      className="flex flex-col lg:flex-row gap-10 lg:gap-[100px] items-start lg:items-center w-full cursor-pointer"
      style={{ transform: pressed ? "scale(0.98)" : "scale(1)", transition: "transform 0.15s ease" }}
      onClick={() => router.push(href)}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
    >
      {gradient ? (
        <div
          ref={tiltRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleTiltLeave}
          className="relative rounded-[32px] overflow-hidden shrink-0 w-full lg:w-[600px] h-[250px] lg:h-[378px]"
          style={{ transition: "transform 0.3s ease-out" }}
        >
          <GradientBackground name={gradient} />
          {mockupSrc && (
            mockupBottomAnchor ? (
              <div className="absolute inset-x-[5%] bottom-0 top-[5%]" style={{ transform: `scale(${mockupScale})`, transformOrigin: "bottom center" }}>
                <Image src={mockupSrc} alt="" fill unoptimized className="object-contain object-bottom" />
              </div>
            ) : (
              <div className="absolute" style={{ inset: mockupInset, transform: `scale(${mockupScale})` }}>
                <Image src={mockupSrc} alt="" fill unoptimized className="object-contain" />
              </div>
            )
          )}
        </div>
      ) : (
        <div className="bg-[#717171] rounded-[32px] shrink-0 w-full lg:w-[600px] h-[250px] lg:h-[378px]" />
      )}
      <div className="flex flex-col gap-[48px] items-start flex-1 min-w-0">
        <div className="flex flex-col gap-[16px] items-start w-full">
          <h3
            className="text-[#fccf9a] text-[32px] leading-normal font-light"
            style={{ fontFamily: "var(--font-nyght-serif)" }}
          >
            {name}
          </h3>
          <p
            className="text-[#fff5ed] text-[28px] lg:text-[40px] leading-[1.4] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            {description}
          </p>
        </div>
        <Link
          href={href}
          onClick={(e) => e.stopPropagation()}
          className="bg-[var(--button-fill)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[var(--button-fill-hover)] transition-colors whitespace-nowrap"
          style={{ fontFamily: "var(--font-overused-grotesk)" }}
        >
          View Case Study<span className="sr-only">: {name}</span>
        </Link>
      </div>
    </div>
  );
}
