import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import CaseStudyLayoutV1, {
  type ScreenCardData,
  type WorkSectionData,
} from "../components/CaseStudyLayoutV1";
import WireframeStrip from "./WireframeStrip";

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
    <CaseStudyLayoutV1
      hero={{
        gradient: "Translucia",
        logo: { src: "/images/translucia/translucia-logo-trimmed.webp", alt: "Translucia", width: 629, height: 267 },
        mockup: {
          src: "/images/translucia/translucia-hero-mockup-trimmed.webp",
          alt: "Translucia website on a laptop, showing the illustrated Sky Island world with links to explore the platform.",
          width: 1109,
          height: 947,
        },
        // Figma: Translucia / Mobile, / Desktop (laptop) and / Large desktop heroes
        frames: {
          mobile: { h: 300, mockup: { left: 56.8, top: 64, w: 276.4 } },
          laptop: { h: 400, logo: { left: 239, top: 136, w: 314.2 }, mockup: { left: 801.3, top: 53.6, w: 405.4 } },
          large: { h: 540, logo: { left: 305.5, top: 181.1, w: 418.9 }, mockup: { left: 1074.5, top: 79, w: 541 } },
        },
      }}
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
  );
}
