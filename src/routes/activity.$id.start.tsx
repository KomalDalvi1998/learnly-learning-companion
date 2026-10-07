import { createFileRoute } from "@tanstack/react-router";
import { ActivityScreen } from "@/components/learnly/activity";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/activity/$id/start")({
  head: () => ({
    meta: [
      { title: `Activity Detail Start — ${brand.name}` },
      {
        name: "description",
        content: "Activity Detail Start: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Activity Detail Start — ${brand.name}` },
      {
        property: "og:description",
        content: "Activity Detail Start: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActivityScreen,
});
