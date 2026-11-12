import type { Metadata } from "next";
import { homemadeGradient } from "../lib/gradients";

// Temporary comparison page for the SVG gradient test. Not linked anywhere.
export const metadata: Metadata = { title: "Gradient test", robots: { index: false, follow: false } };

const IMAGE = 'url("/images/homemade/hm-hero-background.webp")';
const FIGMA = 'url("/_test/hm_figma.png")';

const label = "text-[#fccf9a] text-[13px] tracking-[2px] uppercase mb-[8px]";
const cover = { backgroundSize: "cover", backgroundPosition: "center" } as const;

export default function GradientTest() {
  return (
    <main className="bg-[#00030c] text-[#fff5ed] min-h-screen px-6 md:px-16 py-[60px] flex flex-col gap-[56px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
      <h1 className="text-[#fccf9a] text-[28px]" style={{ fontFamily: "var(--font-nyght-serif)" }}>Homemade gradient: Figma vs SVG vs live image</h1>

      <section className="flex flex-col gap-[16px]">
        <p className={label}>Card size (600 × 378)</p>
        <div className="flex flex-wrap gap-[24px]">
          {[["Figma frame (now)", FIGMA], ["SVG (code)", homemadeGradient], ["Live image (.webp, older export)", IMAGE]].map(([name, bg]) => (
            <div key={name} className="flex flex-col gap-[8px]">
              <div data-test={name} className="rounded-[16px] w-[600px] max-w-full" style={{ ...cover, backgroundImage: bg, aspectRatio: "600 / 378" }} />
              <p className="text-[14px] text-[#fff5ed]/70">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-[16px]">
        <p className={label}>Case study hero (full width)</p>
        {[["Figma frame (now)", FIGMA], ["SVG (code)", homemadeGradient], ["Live image (.webp, older export)", IMAGE]].map(([name, bg]) => (
          <div key={name} className="flex flex-col gap-[8px]">
            <div data-test={"hero " + name} className="w-full" style={{ ...cover, backgroundImage: bg, height: "clamp(250px, 45vh, 720px)" }} />
            <p className="text-[14px] text-[#fff5ed]/70">{name}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
