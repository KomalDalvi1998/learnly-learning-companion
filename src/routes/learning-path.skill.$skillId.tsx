import { createFileRoute } from "@tanstack/react-router";
import { LearningDetail } from "@/components/learnly/learning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/learning-path/skill/$skillId")({
  head: () => ({
    meta: [
      { title: `Learning Path Skill Skill — ${brand.name}` },
      {
        name: "description",
        content: "Learning Path Skill Skill: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Learning Path Skill Skill — ${brand.name}` },
      {
        property: "og:description",
        content: "Learning Path Skill Skill: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningDetail,
});
