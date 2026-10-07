import { createFileRoute } from "@tanstack/react-router";
import { LearningDetail } from "@/components/learnly/learning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/learn/collection/$collectionId")({
  head: () => ({
    meta: [
      { title: `Learn Collection Collection — ${brand.name}` },
      {
        name: "description",
        content: "Learn Collection Collection: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Learn Collection Collection — ${brand.name}` },
      {
        property: "og:description",
        content: "Learn Collection Collection: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningDetail,
});
