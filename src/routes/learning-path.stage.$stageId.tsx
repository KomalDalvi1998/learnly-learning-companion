import { createFileRoute } from "@tanstack/react-router";
import { LearningPath } from "@/components/learnly/learning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/learning-path/stage/$stageId")({
  head: () => ({
    meta: [
      { title: `Learning Path Stage Stage — ${brand.name}` },
      {
        name: "description",
        content: "Learning Path Stage Stage: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Learning Path Stage Stage — ${brand.name}` },
      {
        property: "og:description",
        content: "Learning Path Stage Stage: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningPath,
});
