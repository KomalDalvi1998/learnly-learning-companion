import { createFileRoute } from "@tanstack/react-router";
import { LearningDetail } from "@/components/learnly/learning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/learn/subject/$subjectId")({
  head: () => ({
    meta: [
      { title: `Learn Subject Subject — ${brand.name}` },
      {
        name: "description",
        content: "Learn Subject Subject: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Learn Subject Subject — ${brand.name}` },
      {
        property: "og:description",
        content: "Learn Subject Subject: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningDetail,
});
