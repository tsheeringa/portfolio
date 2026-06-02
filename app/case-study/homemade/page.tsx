import type { Metadata } from "next";
import LightboxImage from "../../components/LightboxImage";

export const metadata: Metadata = {
  title: "Homemade",
  description: "Redesigning the Homemade customer portal to help older Australians understand their Support at Home funding.",
};
import CaseStudyLayoutV2, {
  SectionLabel,
  ContentRow,
  Quote,
  ProcessStep,
} from "../components/CaseStudyLayoutV2";

export default function HomemadePage() {
  return (
    <CaseStudyLayoutV2
      title="Homemade"
      heroBgSrc="/images/homemade/hm-hero-background.webp"
      heroLogoSrc="/images/homemade/hm_logo.webp"
      heroLogoLeft="clamp(16px, 15.7vw, 301px)"
      heroLogoWidthStyle="clamp(180px, 32vw, 613px)"
      heroMockupSrc="/images/homemade/HM_mockup.webp"
      heroMockupWidth={743}
      heroMockupHeight={452}
      heroMockupDesktopLeft="calc(50% + clamp(20px, 2vw, 40px))"
      heroMockupDesktopWidthStyle="clamp(320px, 38.7vw, 743px)"
      heroMockupMobileHeightStyle="clamp(140px, 22vh, 300px)"
      date="2026"
      client="Homemade"
      description="Solving users platform comprehension and unblocking design for Homemade, a Support at Home provider connecting older Australians with flexible, in-home care."
      craftTags={[
        "Desktop / Web",
        "UX/UI",
        "AI-assisted design",
        "Figma",
        "Claude Code",
        "Wire-framing",
        "Prototyping",
        "Research",
        "Information architecture",
      ]}
      skillsTags={[
        "Health tech",
        "Research synthesis",
        "Design communication",
        "Cross-functional collaboration",
        "Stakeholder management",
      ]}
      nextProjectTitle="Mable"
      nextProjectHref="/case-study/mable"
    >

      {/* ── Problem ── */}
      <ContentRow
        label="Problem"
        heading="Users didn't understand their funding streams or how they were spent"
        body="The value proposition of Homemade is to help older Australians and their representatives access Support at Home funding. But users couldn't understand what funding they had or where it was going through the existing customer portal, generating avoidable failure demand for the business. Senior stakeholders were also misaligned on how to solve for it, causing an impact to the business. My task was to redesign the portal's information architecture to resolve the user confusion and unblock the team."
        lightboxSrc="/images/homemade/hm_problem.webp"
        lightboxAlt="Older woman using laptop"
      >
        <div className="relative w-full rounded-[16px] overflow-hidden" style={{ aspectRatio: "603 / 401" }}>
          <LightboxImage
            src="/images/homemade/hm_problem.webp"
            alt="Older woman using laptop"
            fill
            className="object-cover"
          />
        </div>
      </ContentRow>

      {/* ── Process — 3-column grid ── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[100px] flex flex-col gap-[60px]">
        <SectionLabel>Process</SectionLabel>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[48px] lg:gap-[60px]">
          <ProcessStep
            iconSrc="/images/homemade/process_1.svg"
            heading="Understanding the problem space"
            body="To design with confidence I had to first research with breadth; reading government documentation, dissecting existing Homemade user research and interviewing internal SMEs. This groundwork meant every decision was traceable back to a real user or business need."
          />
          <ProcessStep
            iconSrc="/images/homemade/process_2.svg"
            heading="Rapid concepting with support from AI"
            body="I developed AI workflows through Claude and Figma Make for rapid iteration, exploratory concepting for discussion. I built fully functional prototypes from my designs to present to senior stakeholders, which made it significantly easier to communicate design vision and rationale in review sessions."
          />
          <ProcessStep
            iconSrc="/images/homemade/process_3.svg"
            heading="Creating alignment with stakeholders"
            body="Collaborating with the Homemade stakeholders was just as important as the design work itself. I used storytelling frameworks, grounded in evidence and clear in rationale, to present decisions in a way that brought others along the journey. This kept the team focused on delivery and leadership on board."
          />
        </div>
      </section>

      {/* ── Solution ── */}
      <ContentRow
        label="Solution"
        heading="A clearer architecture to answer user's key questions"
        body={`The solution centred on restructuring how funding information was surfaced and communicated throughout the platform, reducing cognitive load for users and putting the answers to the questions "How much funding do I have left?" and "Where is it being spent?" front and centre. Working from low to high fidelity, I developed a concept through multiple iterations and validation with senior stakeholders and internal SMEs.`}
        lightboxSrc="/images/homemade/hm_budget_summary_HiFi_v0.3.webp"
        lightboxAlt="Budget summary hi-fi screen"
      >
        <div className="flex flex-col gap-[16px]">
          <div className="relative w-full rounded-[16px] overflow-hidden" style={{ aspectRatio: "600 / 664" }}>
            <LightboxImage
              src="/images/homemade/hm_budget_summary_HiFi_v0.3.webp"
              alt="Budget summary hi-fi screen"
              fill
              className="object-cover object-top"
            />
          </div>
          <p
            className="text-[#fff5ed]/50 text-[13px] text-center tracking-[1px]"
            style={{ fontFamily: "var(--font-overused-grotesk)" }}
          >
            New budget screen showing overall funding streams
          </p>
        </div>
      </ContentRow>

      {/* ── Design comparison ── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[100px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px]">
          {[
            { src: "/images/homemade/hm_exisiting_design.webp", caption: "Existing product" },
            { src: "/images/homemade/hm_lofi_v0.1.webp", caption: "Lo-fi redesign" },
            { src: "/images/homemade/hm_hifi_v0.3.webp", caption: "Hi-fi dev ready" },
          ].map(({ src, caption }) => (
            <div key={caption} className="flex flex-col gap-[16px]">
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
          ))}
        </div>
      </section>

      {/* ── Outcome — text left, quote right ── */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-[100px]">
        <div className="flex flex-col lg:flex-row gap-[60px] lg:gap-[100px] items-center">
          <div className="flex flex-col gap-[24px] flex-1">
            <SectionLabel>Outcome</SectionLabel>
            <h2
              className="text-[#fccf9a] leading-[1.2]"
              style={{ fontSize: "clamp(24px, 2.5vw, 36px)", fontFamily: "var(--font-overused-grotesk)", fontWeight: 300 }}
            >
              Clarity for users and confidence for stakeholders
            </h2>
            <p
              className="text-[#fff5ed] text-[18px] leading-[1.8] font-light"
              style={{ fontFamily: "var(--font-overused-grotesk)" }}
            >
              By resolving key user problems that had blocked progress, I enabled senior stakeholders to move forward with high-level product decisions. The completed designs received sign-off and were handed to development, ready to build, bringing clearer, more transparent Support at Home budget management one step closer to the older Australians who need it.
            </p>
          </div>
          <div className="flex-1 flex items-center">
            <Quote
              text={"“The fact we’re even able to discuss this part of the problem is a testament to the work you’ve done Tobias.”"}
              attribution="Katie - Senior Homemade stakeholder"
            />
          </div>
        </div>
      </section>

      {/* ── Reflection — text left, mockup right ── */}
      <ContentRow
        label="Reflection"
        heading="Designing within constraints"
        body="This project demanded strong design conviction. As well as having to learn the complexities of the Support at Home scheme, the project's direction and priorities shifted frequently. Despite efforts to get user research on the agenda, it wasn't given the green light during the design phase. The experience sharpened how I'd advocate for research: earlier, and with a clearer case for the risk of skipping it."
        lightboxSrc="/images/homemade/hm_ongoing_services_reconcilled_hifi_v0.3.webp"
        lightboxAlt="Ongoing services reconciliation hi-fi screen"
      >
        <div className="relative w-full rounded-[16px] overflow-hidden" style={{ aspectRatio: "616 / 428" }}>
          <LightboxImage
            src="/images/homemade/hm_ongoing_services_reconcilled_hifi_v0.3.webp"
            alt="Ongoing services reconciliation hi-fi screen"
            fill
            className="object-cover object-top"
          />
        </div>
      </ContentRow>

    </CaseStudyLayoutV2>
  );
}
