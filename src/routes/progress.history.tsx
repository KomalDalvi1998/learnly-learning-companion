import { createFileRoute } from "@tanstack/react-router";
import { ProgressScreen } from "@/components/learnly/progress";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/progress/history")({
  head: () => ({
    meta: [
      { title: `Progress History — ${brand.name}` },
      {
        name: "description",
        content: "Progress History: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Progress History — ${brand.name}` },
      {
        property: "og:description",
        content: "Progress History: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgressScreen,
});
