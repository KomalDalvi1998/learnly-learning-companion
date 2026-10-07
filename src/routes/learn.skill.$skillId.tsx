import { createFileRoute } from "@tanstack/react-router";
import { LearningDetail } from "@/components/learnly/learning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/learn/skill/$skillId")({
  head: () => ({
    meta: [
      { title: `Learn Skill Skill — ${brand.name}` },
      {
        name: "description",
        content: "Learn Skill Skill: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Learn Skill Skill — ${brand.name}` },
      {
        property: "og:description",
        content: "Learn Skill Skill: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningDetail,
});
