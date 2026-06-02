import type { Metadata } from "next";
import CaseStudyLayoutV2, { ContentRow } from "../components/CaseStudyLayoutV2";

export const metadata: Metadata = {
  title: "Mable",
  description: "Customer experience design for disability support platform Mable.",
};

export default function MablePage() {
  return (
    <CaseStudyLayoutV2
      title="Mable"
      date="2024"
      client="Mable"
      workplace="Mable"
      description="Placeholder project description"
      craftTags={["Product Design", "UX Research", "Mobile"]}
      skillsTags={["Figma"]}
      brief="Placeholder brief — full case study content coming soon."
      nextProjectTitle="Circuiti"
      nextProjectHref="/case-study/circuiti"
    >
      <ContentRow
        label="Challenge"
        heading="Placeholder heading"
        body="Full case study content coming soon."
      />
      <ContentRow
        label="Solution"
        heading="Placeholder heading"
        body="Full case study content coming soon."
        reversed
      />
    </CaseStudyLayoutV2>
  );
}
