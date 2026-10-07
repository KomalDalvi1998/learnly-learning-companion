import { createFileRoute } from "@tanstack/react-router";
import { ProgressScreen } from "@/components/learnly/progress";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/progress/subjects")({
  head: () => ({
    meta: [
      { title: `Progress Subjects — ${brand.name}` },
      {
        name: "description",
        content: "Progress Subjects: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Progress Subjects — ${brand.name}` },
      {
        property: "og:description",
        content: "Progress Subjects: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgressScreen,
});
