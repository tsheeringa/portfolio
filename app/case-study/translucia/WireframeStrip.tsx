"use client";

import LightboxImage from "../../components/LightboxImage";
import { useRef, useCallback } from "react";
import { prefersReducedMotion } from "../../lib/motion";

function useTilt(multiplier = 8) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      if (prefersReducedMotion()) return;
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

function TiltCard({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt();
  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ ...style, transition: "transform 0.3s ease-out" }}
    >
      {children}
    </div>
  );
}

export default function WireframeStrip() {
  return (
    <div className="flex flex-col w-full gap-2">
      <TiltCard className="w-full overflow-hidden rounded-[8px] bg-[#1a1a1a]">
        <LightboxImage
          src="/images/translucia/translucia-splash.webp"
          alt="Translucia splash screen wireframe"
          width={1280}
          height={827}
          style={{ width: "100%", height: "auto", display: "block" }}
          wrapStyle={{ width: "100%", display: "block" }}
        />
      </TiltCard>
      <div className="flex gap-2 w-full">
        <TiltCard className="flex-1 overflow-hidden rounded-[8px] bg-[#1a1a1a]" style={{ aspectRatio: "628/410" }}>
          <LightboxImage
            src="/images/translucia/translucia-arc-lf.webp"
            alt="Translucia Arc map view wireframe"
            width={628}
            height={410}
            style={{ width: "100%", height: "auto", display: "block" }}
            wrapStyle={{ width: "100%", display: "block" }}
          />
        </TiltCard>
        <TiltCard className="flex-1 overflow-hidden rounded-[8px] bg-[#1a1a1a]" style={{ aspectRatio: "628/410" }}>
          <LightboxImage
            src="/images/translucia/translucia-arc-hf.webp"
            alt="Translucia Arc hi-fi scene wireframe"
            width={628}
            height={410}
            style={{ width: "100%", height: "auto", display: "block" }}
            wrapStyle={{ width: "100%", display: "block" }}
          />
        </TiltCard>
      </div>
    </div>
  );
}
