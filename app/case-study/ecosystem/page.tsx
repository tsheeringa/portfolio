import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import CaseStudyLayoutV1, {
  type ScreenCardData,
  type WorkSectionData,
} from "../components/CaseStudyLayoutV1";

const screenCards: ScreenCardData[] = [];

const workSections: WorkSectionData[] = [
  {
    heading: "Responding to economic instability through product innovation",
    body: "Due to the pandemic, Farmwall had to undergo a strategic transition. I played a pivotal role in crafting a new product concept, leveraging tools such as business model canvasing and structured prototyping to do so. The concept became an urban farming course named Ecosystem. Participants received a physical kit comprising aquaponic, hydroponic supplies, then learnt how to establish these systems through educational materials and support from an online community.",
    imageSrc: "/images/ecosystem/ecosystem-farmwall.webp",
  },
  {
    heading: "Leading the production of an entire educational program from scratch",
    body: "I strategised, planned, and executed weekly educational content production, including scripting, shooting, and editing three videos per week. I featured as an educator in these videos and edited written materials to complement the content. Additionally, I created weekly EDMs, organised and hosted live streams for content review, Q&A sessions, and guest interviews. I also facilitated engagement within the online community with scheduled content and through initiating discussions.",
    imageSrc: "/images/ecosystem/ecosystem-schedule.webp",
  },
  {
    heading: "Understanding the audience with ongoing user research",
    body: "When signing up to the Ecosystem pilot, users understood they were helping develop the concept to a marketable public product. I would regularly conduct surveys and interviews to understand what was working and how we could enhance the product. This culminated with multiple long form user interviews, giving valuable insights into developing the next iteration of the product. The overall response to the pilot program was very positive and Farmwall felt confident in taking the product further.",
    imageSrc: "/images/ecosystem/ecosystem-quote.webp",
  },
  {
    heading: "Developing the prototype into a market ready product",
    body: "I played a crucial role in helping develop Ecosystem into a fully fledged, market ready product. It now plays a central role in Farmwall's mission. Ecosystem also enables partnerships with institutions like schools and workplaces, offering workshops and urban farming experiences. This network has the potential to significantly boost the adoption of urban farming and regenerative agriculture in Australian cities.",
    imageSrc: "/images/ecosystem/ecosystem-product.webp",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Ecosystem by Farmwall",
  description: "Connecting people to nature through educational urban farming and regenerative agriculture content.",
  path: "/case-study/ecosystem",
});

export default function EcosystemPage() {
  return (
    <CaseStudyLayoutV1
      hero={{
        gradient: "Ecosystem",
        logo: { src: "/images/ecosystem/ecosystem-logo-trimmed.webp", alt: "Ecosystem by Farmwall", width: 346, height: 674 },
        mockup: {
          src: "/images/ecosystem/ecosystem%20hero%20image.webp",
          alt: "Ecosystem by Farmwall app on a phone, showing the community home page with an indoor growing setup and menu.",
          width: 582,
          height: 894,
        },
        // Figma: Ecosystem by Farmwall / Mobile, / Desktop (laptop) and / Large desktop heroes
        frames: {
          mobile: { h: 300, mockup: { left: 116, top: 57, w: 158 } },
          laptop: { h: 400, logo: { left: 340.9, top: 56.7, w: 148.3 }, mockup: { left: 810, top: 47, w: 230 } },
          large: { h: 540, logo: { left: 491.1, top: 77.8, w: 197.7 }, mockup: { left: 1136.7, top: 69.3, w: 306.7 } },
        },
      }}
      title="Ecosystem by Farmwall"
      date="2020"
      description="Connecting people to nature at home, school or work through an online community of educational urban farming and regenerative agriculture content."
      craftTags={[
        "Content direction",
        "Copywriting",
        "Videography",
        "Graphic design",
        "Adobe",
      ]}
      skillsTags={["User research", "Marketing"]}
      briefLabel="Brief"
      brief="Devise a new business model for ag-tech startup Farmwall to continue its mission of promoting urban farming in Australia."
      process="Leading the creation of a 9 week educational program · Leading the production of graphic, video and written assets · Contributed to developing the business model of the product · Conducted ongoing user research and other UX methodology · Assisted in the marketing of the product"
      screenCards={screenCards}
      workSections={workSections}
      nextProjectTitle="Homemade"
      nextProjectHref="/case-study/homemade"
    />
  );
}
