import { createFileRoute } from "@tanstack/react-router";
import { ProgressScreen } from "@/components/learnly/progress";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/progress/activities")({
  head: () => ({
    meta: [
      { title: `Progress Activities — ${brand.name}` },
      {
        name: "description",
        content: "Progress Activities: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Progress Activities — ${brand.name}` },
      {
        property: "og:description",
        content: "Progress Activities: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgressScreen,
});
