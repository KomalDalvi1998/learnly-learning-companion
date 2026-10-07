import { createFileRoute } from "@tanstack/react-router";
import { ProgressScreen } from "@/components/learnly/progress";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/progress/reports")({
  head: () => ({
    meta: [
      { title: `Progress Reports — ${brand.name}` },
      {
        name: "description",
        content: "Progress Reports: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Progress Reports — ${brand.name}` },
      {
        property: "og:description",
        content: "Progress Reports: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgressScreen,
});
