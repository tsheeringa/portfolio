import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import CaseStudyLayoutV1, {
  type ScreenCardData,
  type WorkSectionData,
} from "../components/CaseStudyLayoutV1";
import WireframeStrip from "./WireframeStrip";
import styles from "./translucia.module.css";

const screenCards: ScreenCardData[] = [];

const workSections: WorkSectionData[] = [
  {
    heading: "Leading UX from concept to delivery.",
    body: "Being responsible for UX decision making from the beginning to the end enabled me to maintain a constant and reassuring design presence for the team while also providing space to observe and learn. I led UX by creating all low fidelity wireframes, analysing other metaverse platforms and concepting early iterations of website designs and user flows such as a wallet signup and character creation experience.",
    imageSrc: "/images/translucia/translucia-wireframes.webp",
    imageBg: "#1a1a1a",
  },
  {
    heading: "Maintaining clarity through a source of truth for client and developers.",
    body: "As the product developed, managing a sitemap and source of truth became crucial to providing a sense of clarity and order across a stakeholder map of our internal team, the client and their multiple partners. In an ever changing product, an up to date outline of screens and their connections proved invaluable to keeping the sense of direction, and meant developers could work freely knowing the designs they were following were correct.",
    imageSrc: "/images/translucia/translucia-sourceoftruth.webp",
    imageBg: "#1a1a1a",
  },
  {
    heading: "Bringing the world to life through audio, video and motion.",
    body: "I also supported the product by flexing my skills in content creation. I created original video and audio to deliver the vision of the website prototype, and I worked on motion design in the icons and transitions used in the final website.",
    imageSrc: "/images/translucia/translucia-focus.webp",
    imageLabel: "Focus Lab app interface",
    imageBg: "#1a1a1a",
  },
];


export const metadata: Metadata = pageMetadata({
  title: "Translucia",
  description: "A universe on a scale like no other — UX design for Translucia's metaverse entertainment platform.",
  path: "/case-study/translucia",
});

export default function TransluciaPage() {
  return (
    <div className={styles.wrapper}>
    <CaseStudyLayoutV1
      heroBgSrc="/images/translucia/translucia-bg.webp"
      heroBgColor="#040e31"
      heroLogoSrc="/images/translucia/translucia-logo.webp"
      heroLogoAlt="Translucia"
      heroLogoWidth={419}
      heroLogoHeight={184}
      heroLogoLeft="clamp(40px, 17.55vw, 337px)"
      heroLogoWidthStyle="clamp(180px, 21.82vw, 419px)"
      heroMockupSrc="/images/translucia/translucia-hero-mockup.webp"
      heroMockupAlt="Translucia website on a laptop, showing the illustrated Sky Island world with links to explore the platform."
      heroMockupWidth={620}
      heroMockupHeight={793}
      heroMockupDesktopWidthStyle="clamp(280px, 32.29vw, 620px)"
      heroMockupMobileHeightStyle="clamp(160px, 30vh, 400px)"
      heroMockupDesktopBottomAnchor
      heroMockupMobileBottomAnchor
      heroOverflow="visible"
      title="Translucia"
      date="2022–23"
      description="A metaverse universe on a scale like no other, Translucia aims to be the next frontier in digital entertainment through its expansive universe and bold storytelling."
      craftTags={[
        "User flows",
        "Prototyping",
        "Wireframing",
        "Game design",
        "Audio & Video",
        "User experience",
      ]}
      skillsTags={[
        "Adobe creative suite",
        "Ableton live",
        "Figma",
      ]}
      briefLabel="Brief"
      brief="An interactive website experience showcasing the scale and grandeur of the Translucia universe, allowing a sense of exploration while making heads and tails of the metaverse."
      process="Lead all user experience throughout the project · Conducted wireframing, user flows and sitemapping from whiteboard to hi-fi · Maintained an up to date source of truth for use by the client and the team's developers · Created motion, audio and video assets during the prototype and for the final product"
      screenCards={screenCards}
      beforeWorkSections={<WireframeStrip />}
      workSections={workSections}
      nextProjectTitle="Ecosystem by Farmwall"
      nextProjectHref="/case-study/ecosystem"
    />
    </div>
  );
}
