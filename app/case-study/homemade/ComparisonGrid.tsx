"use client";
import { useRef, useCallback } from "react";
import LightboxImage from "../../components/LightboxImage";
import { prefersReducedMotion } from "../../lib/motion";

function useTilt(multiplier = 6) {
  const ref = useRef<HTMLDivElement>(null);
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      if (prefersReducedMotion()) return;
      if (window.innerWidth < 768) return;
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

const items = [
  { src: "/images/homemade/hm_exisiting_design.webp", caption: "Existing product" },
  { src: "/images/homemade/hm_lofi_v0.1.webp", caption: "Lo-fi redesign" },
  { src: "/images/homemade/hm_hifi_v0.3.webp", caption: "Hi-fi dev ready" },
];

function TiltCard({ src, caption }: { src: string; caption: string }) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt();
  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col gap-[16px]"
      style={{ transition: "transform 0.3s ease-out" }}
    >
      <div className="relative w-full rounded-[16px] overflow-hidden" style={{ aspectRatio: "400 / 650" }}>
        <LightboxImage
          src={src}
          alt={caption}
          fill
          className="object-cover object-top"
        />
      </div>
      <p
        className="text-[#fff5ed]/50 text-[13px] text-center tracking-[1px]"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        {caption}
      </p>
    </div>
  );
}

export default function ComparisonGrid() {
  return (
    <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[100px]">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px]">
        {items.map(({ src, caption }) => (
          <TiltCard key={caption} src={src} caption={caption} />
        ))}
      </div>
    </section>
  );
}
