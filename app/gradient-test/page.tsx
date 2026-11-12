import type { Metadata } from "next";
import { homemadeGradient } from "../lib/gradients";

// Temporary comparison page for the SVG gradient test. Not linked anywhere.
export const metadata: Metadata = { title: "Gradient test", robots: { index: false, follow: false } };

const withGrain = (grain: string): React.CSSProperties => ({
  backgroundImage: `url("/gradients/${grain}.svg"), ${homemadeGradient}`,
  backgroundSize: "200px 200px, cover",
  backgroundRepeat: "repeat, no-repeat",
  backgroundPosition: "0 0, center",
});

const variants: [string, React.CSSProperties][] = [
  ["Live image (.webp)", { backgroundImage: 'url("/images/homemade/hm-hero-background.webp")', backgroundSize: "cover", backgroundPosition: "center" }],
  ["SVG + grey grain", withGrain("grain-grey")],
  ["SVG + subtle colour grain", withGrain("grain-subtle")],
  ["SVG + Figma multitone grain", withGrain("grain-multitone")],
];

const label = "text-[#fccf9a] text-[13px] tracking-[2px] uppercase mb-[8px]";

export default function GradientTest() {
  return (
    <main className="bg-[#00030c] text-[#fff5ed] min-h-screen px-6 md:px-16 py-[60px] flex flex-col gap-[56px]" style={{ fontFamily: "var(--font-overused-grotesk)" }}>
      <h1 className="text-[#fccf9a] text-[28px]" style={{ fontFamily: "var(--font-nyght-serif)" }}>Homemade gradient: live image vs SVG + grain options</h1>

      <section className="flex flex-col gap-[16px]">
        <p className={label}>Card size (600 × 378)</p>
        <div className="flex flex-wrap gap-[24px]">
          {variants.map(([name, style]) => (
            <div key={name} className="flex flex-col gap-[8px]">
              <div data-test={"card " + name} className="rounded-[16px] w-[600px] max-w-full" style={{ ...style, aspectRatio: "600 / 378" }} />
              <p className="text-[14px] text-[#fff5ed]/70">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-[16px]">
        <p className={label}>Case study hero (full width)</p>
        {variants.map(([name, style]) => (
          <div key={name} className="flex flex-col gap-[8px]">
            <div data-test={"hero " + name} className="w-full" style={{ ...style, height: "clamp(250px, 45vh, 720px)" }} />
            <p className="text-[14px] text-[#fff5ed]/70">{name}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
