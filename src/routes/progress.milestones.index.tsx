import { createFileRoute } from "@tanstack/react-router";
import { ProgressScreen } from "@/components/learnly/progress";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/progress/milestones/")({
  head: () => ({
    meta: [
      { title: `Progress Milestones — ${brand.name}` },
      {
        name: "description",
        content: "Progress Milestones: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Progress Milestones — ${brand.name}` },
      {
        property: "og:description",
        content: "Progress Milestones: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgressScreen,
});
