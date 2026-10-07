import { createFileRoute } from "@tanstack/react-router";
import { LearningPath } from "@/components/learnly/learning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/learning-path/")({
  head: () => ({
    meta: [
      { title: `Learning Path — ${brand.name}` },
      { name: "description", content: "A flexible skill-based learning journey." },
      { property: "og:title", content: `Learning Path — ${brand.name}` },
      { property: "og:description", content: "A flexible skill-based learning journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningPath,
});
