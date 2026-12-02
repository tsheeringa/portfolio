import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import CaseStudyLayoutV2, {
  SectionLabel,
  ContentRow,
  Quote,
  ProcessStep,
} from "../components/CaseStudyLayoutV2";
import LightboxImage from "../../components/LightboxImage";

export const metadata: Metadata = pageMetadata({
  title: "Mable",
  description: "Designing an inclusive component for capturing diagnoses, conditions or disabilities in the Mable onboarding and job post creation flow.",
  path: "/case-study/mable",
});

export default function MablePage() {
  return (
    <CaseStudyLayoutV2
      title="Mable"
      hero={{
        gradient: "Mable",
        logo: { src: "/images/mable/mable-logo-trimmed.webp", alt: "", width: 671, height: 187 },
        mockup: {
          src: "/images/mable/mable-hero-mockup-trimmed.webp",
          alt: "Mable on a phone, showing the “Diagnoses, conditions or disabilities” step with a search field and selectable condition tags.",
          width: 589,
          height: 895,
        },
        // Figma: Mable / Mobile, / Desktop (laptop) and / Large desktop heroes
        frames: {
          mobile: { h: 300, mockup: { left: 104, top: 56.8, w: 181.9 } },
          laptop: { h: 400, logo: { left: 235.5, top: 147.3, w: 379 }, mockup: { left: 807.9, top: 36.5, w: 294.2 } },
          large: { h: 540, logo: { left: 347.3, top: 199.7, w: 505.3 }, mockup: { left: 1123.9, top: 52, w: 392.2 } },
        },
      }}
      date="2025"
      description="Designing an inclusive component for capturing diagnoses, conditions or disabilities in the Mable onboarding and job post creation flow, improving user retention."
      craftTags={[
        "Component design",
        "Usability testing",
        "Design systems",
        "Interaction design",
        "Accessibility",
        "Mobile & Web",
      ]}
      skillsTags={[
        "Health tech",
        "Disability care",
        "Research synthesis",
        "Cross-functional collaboration",
        "Stakeholder management",
      ]}
      nextProjectTitle="Circuiti"
      nextProjectHref="/case-study/circuiti"
    >

      {/* ── Problem ── */}
      <ContentRow
        label="Problem"
        heading="Users couldn't set diagnoses, conditions or disabilities on their profile"
        body="Up until this point, Mable users had shared diagnoses in free text fields in job posts to support workers. But there was a need to set these directly on their profile, to reduce user input, and to create a richer data model for the matching algorithm. My role was to design and test the best way to implement this component for our squad and for our users."
      >
        <Quote
          text={"“This is a really important feature...there shouldn’t be any ambiguity about the care I need”"}
          attribution="Gabby — Mable user"
        />
      </ContentRow>

      {/* ── Process — 3-column grid ── */}
      <section className="w-full flex flex-col gap-[60px]">
        <SectionLabel>Process</SectionLabel>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[48px] lg:gap-[60px]">
          <ProcessStep
            iconSrc="/images/mable/process_1.svg"
            heading="Component exploration in Figma"
            body="I explored multiple component UX and UI options. I used Figma Make to explore the interactions, and received input from other designers in the CX team."
          />
          <ProcessStep
            iconSrc="/images/mable/process_2.svg"
            heading="Validating with usability testing"
            body="I conducted usability testing on how users perceived sharing this sensitive information on their profile and in job posts, which provided crucial validation for the design direction."
          />
          <ProcessStep
            iconSrc="/images/mable/process_3.svg"
            heading="Collaborating with engineering"
            body="I worked with the devs to understand the technical consequences of adding this component and how to reduce impact on other parts of the product."
          />
        </div>
      </section>

      {/* ── Solution ── */}
      <ContentRow
        label="Solution"
        heading="Simple component, big impact"
        body="The component allowed users to select their diagnoses, conditions or disabilities to show on their profile and display in job posts. Testing indicated that a simple list of chips would work best for users, with the ability to search working well for users who experience overwhelm. The feature was accessible and worked within the existing design system, making it easy to implement."
      >
        <div className="relative w-full overflow-hidden" style={{ borderRadius: "var(--radius-image)", aspectRatio: "615 / 460" }}>
          <LightboxImage
            src="/images/mable/mable-solution.webp"
            alt="Mable diagnoses component in the web app"
            fill
            className="object-cover object-top"
          />
        </div>
      </ContentRow>

      {/* ── Outcome ── */}
      <section className="w-full">
        <div className="flex flex-col gap-[60px]">
          <SectionLabel>Outcome</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px]">
            {[
              { value: "91%", label: "Jobs posted with diagnoses included" },
              { value: "2.8%", label: "Increase in job post completion" },
              { value: "4/4", label: "Positive user sentiment during testing" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-[16px] items-center text-center">
                <p
                  className="text-[#fccf9a] font-light leading-[1]"
                  style={{ fontFamily: "var(--font-nyght-serif)", fontSize: "clamp(48px, 6vw, 96px)" }}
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
            ))}
          </div>
        </div>
      </section>

      {/* ── Reflection ── */}
      <ContentRow
        label="Reflection"
        heading="Knowing when to compromise"
        body="The component that was built didn't include all aspects of the design. While it could have been made even better for users, there was a business case for delivering quickly and moving on to the next issue. Learning to understand this compromise and prioritise the most important aspects of the design was a valuable skill I developed during this project."
      >
        <div className="relative w-full overflow-hidden" style={{ borderRadius: "var(--radius-image)", aspectRatio: "615 / 447" }}>
          <LightboxImage
            src="/images/mable/mable-reflection.webp"
            alt="Mable diagnoses component — partial implementation"
            fill
            className="object-cover object-top"
          />
        </div>
      </ContentRow>

    </CaseStudyLayoutV2>
  );
}
