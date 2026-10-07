import { createFileRoute } from "@tanstack/react-router";
import { ProgressScreen } from "@/components/learnly/progress";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/progress/skills")({
  head: () => ({
    meta: [
      { title: `Progress Skills — ${brand.name}` },
      {
        name: "description",
        content: "Progress Skills: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Progress Skills — ${brand.name}` },
      {
        property: "og:description",
        content: "Progress Skills: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgressScreen,
});
