import CaseStudyLayoutV2 from "../components/CaseStudyLayoutV2";

export default function MablePage() {
  return (
    <CaseStudyLayoutV2
      title="Mable"
      client="Mable"
      year="2024"
      workplace="Placeholder"
      description="Placeholder project description"
      tags={["Product Design", "UX Research", "Mobile"]}
      challengeHeading="Content coming soon"
      challengeBody="Content coming soon"
      processHeading="Content coming soon"
      processBody="Content coming soon"
      solutionHeading="Content coming soon"
      solutionBody="Content coming soon"
      outcomeHeading="Content coming soon"
      stats={[
        { value: "—", label: "Placeholder metric" },
        { value: "—", label: "Placeholder metric" },
        { value: "—", label: "Placeholder metric" },
      ]}
      nextProjectTitle="Next Project Title"
    />
  );
}
