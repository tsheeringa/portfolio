import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
export const metadata: Metadata = pageMetadata({
  title: "Circuiti",
  description: "Supporting circular economy solution procurement to eliminate waste and reduce emissions.",
  path: "/case-study/circuiti",
});


import CaseStudyLayoutV1, {
  type ScreenCardData,
  type WorkSectionData,
} from "../components/CaseStudyLayoutV1";

const screenCards: ScreenCardData[] = [];

const workSections: WorkSectionData[] = [
  {
    heading: "Identifying the market gap and user needs",
    body: "I led desktop research, competitor analysis, and user persona development to identify market gaps and validate product direction. Domain expert conversations and a structured sitemap session defined the product's core functionality.",
    imageLabel: "RESEARCH & DISCOVERY",
    imageBg: "#1a1a1a",
    imageSrc: "/images/circuiti/research_discovery.webp",
  },
  {
    heading: "Whiteboarding, prototyping and testing towards high-fidelity",
    body: "Starting with low-fidelity wireframes, I tested early to validate user flows before moving to high-fidelity prototypes. Iterative user testing surfaced friction points and usability improvements, resulting in an intuitive, polished experience.",
    imageLabel: "PROTOTYPE",
    imageBg: "#1a1a1a",
    imageSrc: "/images/circuiti/prototyping.webp",
  },
  {
    heading: "Building a functional MVP and shipping quickly using no code in Bubble.io",
    body: "To transition from prototype to a functional MVP, I analysed potential tools and selected Bubble.io for its balance of flexibility and speed. Prioritising features was key as only the most essential elements were carried over to align with project goals and grant requirements. The development phase focused on efficient build and deployment.",
    imageLabel: "MVP BUILD",
    imageBg: "#1a1a1a",
    imageSrc: "/images/circuiti/mvp_build.webp",
  },
  {
    heading: "Demonstrating business development for Circuiti",
    body: "The MVP met key grant requirements and investor presentations were well received. This contributed to a successful funding round that brought additional capital into the business. The product showcased Circuiti's vision and potential, reinforcing confidence in the company's direction.",
    imageLabel: "OUTCOMES",
    imageBg: "#1a1a1a",
    imageSrc: "/images/circuiti/outcome.webp",
  },
];

export default function CircuitiPage() {
  return (
    <CaseStudyLayoutV1
      heroBgSrc="/images/circuiti/circuiti-background.webp"
      heroBgColor="#0d1f0d"
      heroLogoSrc="/images/circuiti/circuiti_hero_logo.webp"
      heroLogoAlt="Circuiti"
      heroLogoWidth={747}
      heroLogoHeight={203}
      heroLogoLeft="clamp(40px, 16.5vw, 316px)"
      heroLogoWidthStyle="clamp(200px, 25.3vw, 486px)"
      heroMockupSrc="/images/circuiti/circuiti_hero_image.webp"
      heroMockupAlt="Circuiti platform on a laptop, showing a welcome screen with a founding member badge for the Circular Economy Exchange."
      heroMockupWidth={1132}
      heroMockupHeight={723}
      heroMockupDesktopLeft="clamp(300px, 48.3vw, 928px)"
      heroMockupDesktopWidthStyle="clamp(400px, 41.25vw, 792px)"
      heroMockupMobileHeightStyle="clamp(200px, 36vh, 576px)"
      title="Circuiti"
      date="2025"
      briefLabel="Problem"
      description="A digital platform supporting circular economy procurement, connecting solution providers with corporate needs through an intuitive matchmaking process and allowing for the measurement of waste diversion and emissions reduction."
      craftTags={[
        "Figma", "Wireframing", "Prototyping", "User testing",
        "User research", "No code", "Bubble.io",
      ]}
      skillsTags={[
        "Design discovery", "Design thinking",
        "Product strategy", "Stakeholder management",
      ]}
      brief="Circular economy startups struggle to make business connections with corporates, who also struggle to procure new sustainable suppliers efficiently. Circuiti existed to solve this, and we needed a digital MVP tool to support our work with clients and customers, meet grant needs, and showcase to investors and stakeholders."
      process="I initiated market and product discovery before designing and deploying a live MVP. I led everything from 0 to 1. I conducted competitor analysis and user research. I developed low to high fidelity prototypes in Figma and then built the MVP in Bubble.io."
      outcome="The MVP contributed to a successful funding round that brought additional capital into the business. The product's development showcased Circuiti's vision and potential, reinforcing confidence in the company's direction."
      reflection="Leading a product from zero to one as a sole designer taught me to be adaptable. The biggest challenge was balancing stakeholder expectations, timeline, budget and business focus. If I were to do it again, I'd advocate to the Circuiti leadership to get early users onto the platform earlier."
      screenCards={screenCards}
      beforeWorkSections={
        <iframe
          src="https://www.youtube.com/embed/VQ77hkaDRZs"
          title="Circuiti product overview video"
          width="100%"
          style={{ aspectRatio: "16/9", border: "none" }}
          allowFullScreen
        />
      }
      workSections={workSections}
      nextProjectTitle="Thrive By Five"
      nextProjectHref="/case-study/thrive-by-five"
    />
  );
}
