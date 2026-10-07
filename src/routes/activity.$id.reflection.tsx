import { createFileRoute } from "@tanstack/react-router";
import { ActivityScreen } from "@/components/learnly/activity";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/activity/$id/reflection")({
  head: () => ({
    meta: [
      { title: `Activity Detail Reflection — ${brand.name}` },
      {
        name: "description",
        content: "Activity Detail Reflection: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Activity Detail Reflection — ${brand.name}` },
      {
        property: "og:description",
        content: "Activity Detail Reflection: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActivityScreen,
});
