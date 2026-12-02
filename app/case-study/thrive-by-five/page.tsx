import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import CaseStudyLayout, {
  type ScreenCardData,
  type WorkSectionData,
} from "../components/CaseStudyLayoutV1";

export const metadata: Metadata = pageMetadata({
  title: "Thrive By Five",
  description: "Providing culturally relevant educational resources for parents of infant children.",
  path: "/case-study/thrive-by-five",
});

const screenCards: ScreenCardData[] = [
  {
    label: "Splash / loading",
    caption: "The opening screen establishes tone and intention before a single interaction.",
    width: 295,
    height: 640,
    bg: "#311c7e",
    borderRadius: "16px",
    xlWidthClass: "md:w-[23.1%]",
    imageSrc: "/images/thrive-by-five/splash.webp",
  },
  {
    label: "Focus selection / tablet",
    caption: "Caregivers choose their focus areas in onboarding, so the app feels relevant from day one.",
    width: 480,
    height: 640,
    bg: "#f3f5f9",
    borderRadius: "8px",
    xlWidthClass: "md:w-[37.5%]",
    imageSrc: "/images/thrive-by-five/caregiver-name typing - Tablet.webp",
  },
  {
    label: "Activity context card",
    caption: "Before each activity, the app explains the developmental science behind it.",
    width: 296,
    height: 640,
    bg: "#f3f6ff",
    borderRadius: "16px",
    xlWidthClass: "md:w-[23.1%]",
    imageSrc: "/images/thrive-by-five/first-big-why.webp",
  },
];

const workSections: WorkSectionData[] = [
  {
    heading: "Exercising a strong understanding of Figma's prototyping tools to aid crucial user research",
    body: "I led the design of an extensive Figma prototype in 4 different languages for testing in 4 countries. This was to test the new onboarding UX and breakout into multiple user pathways, and featured an endlessly swipeable home screen carousel. The prototype was well received by caregivers and client, tested very positively and laid the groundwork the following stages of development.",
    imageLabel: "Prototyping screenshot",
    imageBg: "#1a1a1a",
    imageSrc: "/images/thrive-by-five/tb5-prototyping.webp",
  },
  {
    heading: "Unblocking my team through motion design leadership",
    body: "When a technical implementation for the app's animation blocked the team and client, I was responsible for finding a solution. I developed a motion design processing workflow to create visually appealing and technically lightweight animations. The workflow suited all parties needs, resulting in alignment and unblocking.",
    imageLabel: "Motion design image",
    imageBg: "#1a1a1a",
    videoSrc: "/images/thrive-by-five/mfh-english.mp4",
  },
  {
    heading: "Speccing UX and UI decisions for development",
    body: "I led the speccing of onboarding, homepage and activity wireframes into a state ready for build. User flows, feature sets, tablet screens and information architecture were all improved, polished and presented with clarity. My ability as a design communicator was crucial in bridging client requirements, design intentions, and development needs.",
    imageLabel: "Dev specs image",
    imageBg: "#1a1a1a",
    imageSrc: "/images/thrive-by-five/tb5-dev.webp",
  },
  {
    heading: "Devising a copy strategy to align external contributors",
    headingSize: 32,
    body: "Facing an issue of external partners creating unsuitable activity copy and content, the client needed a unified approach to align tone, brand and product intention. So I led the creation of a copy strategy document, functioning as a reference for every section of copy in the app. The copy strategy was adopted by the client as a reference for onboarding external contributors.",
    imageLabel: "Copy strategy mockup",
    imageBg: "linear-gradient(to bottom, #704f98, #a53485)",
    imageSrc: "/images/thrive-by-five/tb5-mockup.webp",
  },
];

export default function ThriveByFivePage() {
  return (
    <CaseStudyLayout
      // Hero
      hero={{
        gradient: "Thrive By Five",
        logo: { src: "/images/thrive-by-five/tb5-logo-trimmed.webp", alt: "Thrive by Five", width: 961, height: 459 },
        mockup: {
          src: "/images/thrive-by-five/tb5-hero-mockup-trimmed.webp",
          alt: "Thrive By Five app on a phone, showing a completed “Nutritious meal times” activity with related topics such as caregiver health and relationships.",
          width: 1574,
          height: 1057,
        },
        // Figma: Thrive By Five / Mobile, / Desktop (laptop) and / Large desktop heroes
        frames: {
          mobile: { h: 300, mockup: { left: 40, top: 61, w: 310 } },
          laptop: { h: 400, logo: { left: 215.1, top: 113.9, w: 359.9 }, mockup: { left: 724.5, top: 52, w: 441 } },
          large: { h: 540, logo: { left: 315.1, top: 155.2, w: 479.8 }, mockup: { left: 1011, top: 72.6, w: 588 } },
        },
      }}
      // Metadata
      title="Thrive By Five"
      date="2023"
      // Content
      description="Re-designing the culturally adaptive parenting app Thrive by Five through onboarding UX, prototype development, motion design and product copywriting strategy"
      craftTags={[
        "Prototyping", "Wireframing", "Copywriting", "App & Mobile",
        "Interface design", "Motion design", "Digital Accessibility",
      ]}
      skillsTags={[
        "Content strategy", "Stakeholder management", "Cross-functional collaboration",
      ]}
      brief="Launch the app in new countries through a V2. The app needed new personalisation UX and UI for new educational activities, requiring accessible UI supporting language adaptability. The experience had to equip caregivers with science based, culturally adaptive activities for infant children."
      process="We created new UI experiences for activities. Supported by updated homepage interactions, onboarding personalisation pathways and a multilingual Figma prototype for Minderoo to test with. I led decision making on motion design and copywriting strategies, plus prepping designs for dev handoff on a sprint cadence."
      outcome="Meaningful interaction improvements for caregivers. The personalised onboarding tested positively across all four research markets. My copy strategy was adopted by the client as a reference for onboarding external contributors."
      reflection="I had strong ownership of specific work streams but limited visibility into the broader product strategy. In hindsight, I'd have pushed harder to understand the research findings upstream, not just to execute better, but to bring more consideration to the decisions I was already influencing."
      screenCards={screenCards}
      workSections={workSections}
      nextProjectTitle="Translucia"
      nextProjectHref="/case-study/translucia"
    />
  );
}
