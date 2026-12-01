import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "../lib/metadata";
import Image from "next/image";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata: Metadata = pageMetadata({
  title: "How I Rebuilt My Portfolio With Claude",
  description: "From a WordPress site to a high-fidelity portfolio built in Figma, coded with Claude and shipped on Cloudflare.",
  path: "/how-i-built-this",
});

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[#fccf9a] text-[13px] tracking-[4px] uppercase"
      style={{ fontFamily: "var(--font-overused-grotesk)" }}
    >
      {children}
    </p>
  );
}

function Divider() {
  return <div className="h-px bg-[#fccf9a]/20 w-full" />;
}

function ToolBadge({ label }: { label: string }) {
  return (
    <span
      className="border border-[#fccf9a]/40 text-[#fccf9a]/80 px-[14px] py-[6px] rounded-[20px] text-[14px] whitespace-nowrap"
      style={{ fontFamily: "var(--font-overused-grotesk)" }}
    >
      {label}
    </span>
  );
}

export default function HowIBuiltThisPage() {
  return (
    <div className="bg-[#00030c] text-[#fff5ed] min-h-screen">
      <Nav />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="max-w-[860px] mx-auto px-[var(--page-margin)] pt-[140px] pb-[80px]">
        <div className="flex flex-col gap-[32px]">
          <SectionLabel>Behind the build</SectionLabel>
          <h1
            className="text-[#fccf9a] font-light leading-[1.3]"
            style={{
              fontFamily: "var(--font-nyght-serif)",
              fontSize: "clamp(36px, 5vw, 64px)",
            }}
          >
            Why I Rebuilt My Portfolio With Claude
          </h1>
          <div
            className="flex flex-col gap-[20px] text-[#fff5ed] leading-[1.75] font-light"
            style={{
              fontFamily: "var(--font-overused-grotesk)",
              fontSize: "clamp(18px, 2vw, 22px)",
            }}
          >
            <p>
              For the last few years I've maintained my design portfolio on WordPress. It served me well. It helped me find work and I learnt about web development through building it. Yet it has always frustrated me. Despite my best efforts, it could never represent the same fidelity I could achieve in my Figma designs. It also loaded slowly and was frustrating to update. This year I've also been adopting Claude's coding capabilities to bring Figma designs and product ideas to life, and have been equally amazed and wary of its ability.
            </p>
            <p>
              So when I sat down to refresh my portfolio, I decided to use the rebuild as a proper experiment: could I produce something with genuine fidelity to the design, with Claude as my coding partner? This site is the outcome, and here's why I couldn't be happier with it.
            </p>
          </div>

          {/* Tool strip */}
          <div className="flex flex-wrap gap-[10px] pt-[8px]">
            <ToolBadge label="Figma" />
            <ToolBadge label="Claude Code" />
            <ToolBadge label="Next.js + TypeScript" />
            <ToolBadge label="Tailwind CSS" />
            <ToolBadge label="GitHub" />
            <ToolBadge label="Cloudflare Pages" />
          </div>
        </div>
      </section>

      <div className="max-w-[860px] mx-auto px-[var(--page-margin)]">
        <Divider />
      </div>

      {/* ── Body ─────────────────────────────────────────────────────────── */}
      <article className="max-w-[860px] mx-auto px-[var(--page-margin)] py-[80px] flex flex-col gap-[80px]">

        {/* 1 — Rebuild */}
        <section className="flex flex-col gap-[28px]">
          <SectionLabel>Rebuild</SectionLabel>
          <h2
            className="text-[#fccf9a] font-light leading-[1.3]"
            style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "clamp(22px, 2.5vw, 32px)" }}
          >
            How I improved the portfolio by migrating it
          </h2>
          <div
            className="flex flex-col gap-[20px] text-[#fff5ed] leading-[1.85] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "18px" }}
          >
            <p>
              I started with the homepage. I had a refreshed Figma design and my existing portfolio content. I fed both to Claude Code as context. The brief was simple: build this in Next.js with TypeScript and Tailwind, match the design as closely as possible.
            </p>
            <p>
              The result was remarkable. The fidelity was better than anything I'd produced in WordPress after weeks of effort, and it came together in a single session. The design tokens mapped directly to CSS custom properties and Tailwind config. And exporting assets from Figma into the project folder was seamless. What had felt beyond my capabilities in WordPress felt possible here.
            </p>
            <p>
              From there, the rest of the site followed the same pattern. For each page, I'd bring in the refreshed Figma screens alongside the equivalent WordPress page, using the live site as a content and structure reference, and have Claude translate both into the new codebase. The Figma file drove the visual direction. The WordPress page ensured no content or context was lost.
            </p>
          </div>
        </section>

        {/* Process image */}
        <div className="w-full rounded-[16px] overflow-hidden border border-[#fccf9a]/10">
          <Image
            src="/images/how-i-built-this/process.webp"
            alt="Claude Code open alongside the Figma file during the portfolio rebuild"
            width={1400}
            height={900}
            unoptimized
            className="w-full h-auto"
          />
          <p
            className="px-[20px] py-[14px] text-[#fff5ed]/40 text-[13px] leading-[1.6]"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Claude Code open alongside the Figma file — a typical working state throughout the rebuild.
          </p>
        </div>

        <Divider />

        {/* 2 — Deepen */}
        <section className="flex flex-col gap-[28px]">
          <SectionLabel>Deepen</SectionLabel>
          <h2
            className="text-[#fccf9a] font-light leading-[1.3]"
            style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "clamp(22px, 2.5vw, 32px)" }}
          >
            Building consistency and depth across the whole site
          </h2>
          <div
            className="flex flex-col gap-[20px] text-[#fff5ed] leading-[1.85] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "18px" }}
          >
            <p>
              Once the foundations were in place, Claude became the tool I used to iterate. When I wanted a second case study layout with more narrative flow, I built a new template alongside the existing one. I brought this new page into Figma, specified the content for new case studies, and then presented those designs back to Claude to build. Claude ensured the shared components (nav, footer, spacing system, type scale) stayed consistent across both.
            </p>
            <p>
              The same applied to interaction design. Page transitions, scroll animations, the tilt effect on images, the hover states on project cards — each was conceived, specified, and implemented in the same conversational loop. I'd describe the intended behaviour in design terms, Claude would produce the implementation, I'd review it in the browser and refine. The gap between idea and running code collapsed to the point where I'd often ship a change the same hour I thought of it.
            </p>
            <p>
              One of the frustrations with the old WordPress setup was that the cost of making a change was high enough that I'd defer small improvements indefinitely. With this setup, the effort is low enough that I just do them.
            </p>
          </div>
        </section>

        <Divider />

        {/* 3 — Ship */}
        <section className="flex flex-col gap-[28px]">
          <SectionLabel>Ship</SectionLabel>
          <h2
            className="text-[#fccf9a] font-light leading-[1.3]"
            style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "clamp(22px, 2.5vw, 32px)" }}
          >
            Fast deploys, fast site, future proof.
          </h2>
          <div
            className="flex flex-col gap-[20px] text-[#fff5ed] leading-[1.85] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "18px" }}
          >
            <p>
              The deployment setup is a push to GitHub, which triggers a Cloudflare Pages build hooked into my custom domain. There's no CMS to log into, no plugin to worry about, no cache to clear. I make the change in Claude, review it in the browser, push it, and it's done. Making further design improvements to the portfolio has become so much easier, which is very exciting!
            </p>
            <p>
              The speed of the site itself has been the most gratifying improvement. Cloudflare's edge network serves the portfolio from close to wherever the visitor is so the loading experience is much faster compared to the old WordPress setup. For a designer trying to make a good impression, having a portfolio that loads instantly is a meaningful detail that I was glad to solve.
            </p>
          </div>
        </section>

        <Divider />

        {/* 4 — Reflection */}
        <section className="flex flex-col gap-[28px]">
          <SectionLabel>Reflection</SectionLabel>
          <h2
            className="text-[#fccf9a] font-light leading-[1.3]"
            style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "clamp(22px, 2.5vw, 32px)" }}
          >
            What I'd take into any product build from here
          </h2>
          <div
            className="flex flex-col gap-[20px] text-[#fff5ed] leading-[1.85] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "18px" }}
          >
            <p>
              This project taught me how to work effectively in the AI design-to-development loop and I'm genuinely comfortable using it to ship websites now. The key insight is that the quality of the output scales directly with the quality of the design input. Good Figma files, clear token systems, and precise feedback produce good code. Vague inputs produce vague results.
            </p>
            <p>
              I've also developed a clearer sense of where Claude excels (system consistency, implementing specified interactions, refactoring) and where I need to stay hands-on (visual fidelity at fine grain, layout edge cases on unusual viewports, animation timing). That division makes the process efficient.
            </p>
            <p>
              If you're a recruiter or hiring manager reading this: what you're looking at is what it looks like when a designer learns to own the full stack of their own work. I designed this site, directed its construction, and shipped it. I'd bring that same disposition to any product team.
            </p>
          </div>
        </section>

        <Divider />

        {/* CTA */}
        <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-[32px]">
          <div className="flex flex-col gap-[12px]">
            <p
              className="text-[#fccf9a]/60 text-[13px] tracking-[4px] uppercase"
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
            >
              See the work
            </p>
            <p
              className="text-[#fff5ed] leading-[1.6] font-light max-w-[400px]"
              style={{ fontFamily: "var(--font-overused-grotesk)", fontSize: "18px" }}
            >
              The case studies show the design thinking behind the products I've built for clients.
            </p>
          </div>
          <Link
            href="/#projects"
            className="bg-[var(--button-fill)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[var(--button-fill-hover)] transition-colors whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            View case studies
          </Link>
        </section>

      </article>

      </main>

      <Footer />
    </div>
  );
}
