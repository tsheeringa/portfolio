import Nav from "../../components/Nav";

// ─── Shared primitives ────────────────────────────────────────────────────────

function ImagePlaceholder({
  className = "",
  label = "Image placeholder",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`bg-[#1a1a1a] border border-[#fccf9a]/20 rounded-[16px] flex items-center justify-center ${className}`}
    >
      <span
        className="text-[#fff5ed]/30 text-[13px] tracking-[2px] uppercase"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        {label}
      </span>
    </div>
  );
}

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
  return <div className="h-px bg-[#fccf9a]/20" />;
}

// ─── Reusable text + image row ────────────────────────────────────────────────

function ContentRow({
  label,
  heading,
  body,
  reversed = false,
}: {
  label: string;
  heading: string;
  body: string;
  reversed?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-10 lg:gap-[80px] items-start lg:items-center ${
        reversed ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      {/* Text */}
      <div className="flex flex-col gap-[28px] flex-1">
        <SectionLabel>{label}</SectionLabel>
        <h2
          className="text-[#fccf9a] font-light leading-[1.1]"
          style={{
            fontSize: "clamp(28px, 3.5vw, 48px)",
            fontFamily: "var(--font-nyght-serif)",
          }}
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

      {/* Image — 4:3 from Figma card proportions */}
      <div className="flex-1 w-full min-w-0">
        <ImagePlaceholder className="aspect-[4/3]" />
      </div>
    </div>
  );
}

// ─── Metadata item ────────────────────────────────────────────────────────────

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-[8px]">
      <p
        className="text-[#fccf9a]/50 text-[12px] tracking-[3px] uppercase"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        {label}
      </p>
      <p
        className="text-[#fff5ed] text-[16px]"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        {value}
      </p>
    </div>
  );
}

// ─── Results stat ─────────────────────────────────────────────────────────────

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-[12px] items-center text-center">
      <p
        className="text-[#fccf9a] font-light leading-[1]"
        style={{
          fontFamily: "var(--font-nyght-serif)",
          fontSize: "clamp(48px, 6vw, 96px)",
        }}
      >
        {value}
      </p>
      <p
        className="text-[#fff5ed]/50 text-[15px] tracking-[1px]"
        style={{ fontFamily: "var(--font-overused-grotesk)" }}
      >
        {label}
      </p>
    </div>
  );
}

// ─── Footer (mirrors homepage) ────────────────────────────────────────────────

function CaseStudyFooter() {
  return (
    <footer
      id="contact"
      className="flex flex-col items-center gap-5 pt-28 pb-12 px-16"
    >
      <div className="flex gap-8">
        <a
          href="mailto:tsheeringa@gmail.com"
          className="text-[#fccf9a] text-[18px] hover:underline"
        >
          Email
        </a>
        <a href="#" className="text-[#fccf9a] text-[18px] hover:underline">
          LinkedIn
        </a>
        <a href="#" className="text-[#fccf9a] text-[18px] hover:underline">
          Resume
        </a>
      </div>
      <p className="text-[#fccf9a] text-[14px] opacity-60">
        © Tobias Heeringa 2026
      </p>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div className="bg-[#00030c] text-[#fff5ed] min-h-screen">

      {/* ── HERO ─────────────────────────────────────────────────────────────
          Background: #000b26, purple soft-light glow — exact Figma values.
          Nav padding: px-[42px] py-[36px] (Nav component handles this internally).
      ─────────────────────────────────────────────────────────────────────── */}
      <section className="relative h-[500px] md:h-[720px] bg-[#000b26] overflow-hidden">
        {/* Purple soft-light overlay — from Figma node 2547:4039 */}
        <div className="absolute inset-0 bg-[#ff4afc] mix-blend-soft-light opacity-50" />

        {/* Nav — shared component, sits above the overlay */}
        <Nav />

        {/* Product image placeholder — centred, portrait phone ratio */}
        <div className="absolute inset-0 flex items-center justify-center">
          <ImagePlaceholder
            className="w-[160px] h-[290px] md:w-[260px] md:h-[470px]"
            label="Hero image"
          />
        </div>

        {/* Project title — anchored bottom-left */}
        <div className="absolute bottom-8 left-6 md:bottom-[80px] md:left-[80px] flex flex-col gap-[12px]">
          <p
            className="text-[#fccf9a]/60 text-[11px] md:text-[13px] tracking-[4px] uppercase"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Case study
          </p>
          <h1
            className="text-[#fccf9a] font-light leading-[1.05]"
            style={{
              fontFamily: "var(--font-nyght-serif)",
              fontSize: "clamp(32px, 5vw, 80px)",
            }}
          >
            {title}
          </h1>
        </div>
      </section>

      {/* ── PROJECT INTRO ─────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 pt-[80px] pb-[60px]">
        <div className="flex flex-col gap-[36px] max-w-[800px]">
          <p
            className="text-[#fff5ed] text-[20px] leading-[1.8] font-light"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            Placeholder — a one-paragraph overview of the project goes here.
            Describe the product, the problem space, and the designer&apos;s
            role at a glance.
          </p>
          <div className="flex flex-wrap gap-[12px]">
            {["Product Design", "UX Research", "Mobile"].map((tag) => (
              <span
                key={tag}
                className="border border-[#fccf9a]/40 text-[#fccf9a] text-[12px] tracking-[2px] uppercase px-[16px] py-[8px] rounded-[6px]"
                style={{ fontFamily: "var(--font-overused-grotesk)" }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── METADATA ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[60px]">
        <Divider />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[40px] py-[60px]">
          <MetaItem label="Client" value="Client Name" />
          <MetaItem label="Year" value="2024" />
          <MetaItem label="Role" value="Product Designer" />
          <MetaItem label="Platform" value="iOS & Android" />
        </div>
        <Divider />
      </section>

      {/* ── CHALLENGE ─────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[100px]">
        <ContentRow
          label="The Challenge"
          heading="Placeholder heading for the challenge section"
          body="Placeholder body copy — describe the core user problem, business context, constraints, or research insights that shaped the brief. Replace with real copy when available."
        />
      </section>

      {/* ── PROCESS — text above, full-width image below ───────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[100px]">
        <div className="flex flex-col gap-[60px]">
          <div className="flex flex-col gap-[24px] max-w-[680px]">
            <SectionLabel>The Process</SectionLabel>
            <h2
              className="text-[#fccf9a] font-light leading-[1.1]"
              style={{
                fontSize: "clamp(28px, 3.5vw, 48px)",
                fontFamily: "var(--font-nyght-serif)",
              }}
            >
              Placeholder heading for the process section
            </h2>
            <p
              className="text-[#fff5ed] text-[18px] leading-[1.8] font-light"
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
            >
              Placeholder body copy — describe the research methods, ideation,
              prototyping, and iteration approach used throughout the project.
              Replace with real copy when available.
            </p>
          </div>
          {/* 16:7 wide format — matches process/flow diagram proportions */}
          <ImagePlaceholder
            className="w-full aspect-[16/7]"
            label="Process overview image"
          />
        </div>
      </section>

      {/* ── SOLUTION — image left, text right ─────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[100px]">
        <ContentRow
          label="The Solution"
          heading="Placeholder heading for the solution section"
          body="Placeholder body copy — describe the key design decisions, the reasoning behind them, and how the solution addresses the original challenge. Replace with real copy when available."
          reversed
        />
      </section>

      {/* ── RESULTS ───────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[100px]">
        <div className="flex flex-col gap-[80px]">
          <div className="flex flex-col gap-[24px] items-center text-center">
            <SectionLabel>The Outcome</SectionLabel>
            <h2
              className="text-[#fccf9a] font-light leading-[1.1]"
              style={{
                fontSize: "clamp(28px, 3.5vw, 48px)",
                fontFamily: "var(--font-nyght-serif)",
              }}
            >
              Measurable impact
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[60px]">
            <StatItem value="00%" label="Placeholder metric label" />
            <StatItem value="0×" label="Placeholder metric label" />
            <StatItem value="+00" label="Placeholder metric label" />
          </div>
          {/* 16:7 — same as process image for visual consistency */}
          <ImagePlaceholder
            className="w-full aspect-[16/7]"
            label="Results / final screens image"
          />
        </div>
      </section>

      {/* ── NEXT PROJECT CTA ──────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 pt-[60px] pb-[120px]">
        <Divider />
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
              style={{
                fontFamily: "var(--font-nyght-serif)",
                fontSize: "clamp(28px, 3vw, 48px)",
              }}
            >
              Next Project Title
            </h2>
          </div>
          <a
            href="#"
            className="bg-[rgba(252,207,154,0.1)] border border-[#fccf9a] px-[24px] py-[12px] rounded-[8px] text-[#fccf9a] text-[16px] tracking-[2.4px] uppercase hover:bg-[rgba(252,207,154,0.2)] transition-colors whitespace-nowrap"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            View Case Study
          </a>
        </div>
      </section>

      <CaseStudyFooter />
    </div>
  );
}
