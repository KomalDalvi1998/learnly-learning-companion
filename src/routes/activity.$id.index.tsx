import { createFileRoute } from "@tanstack/react-router";
import { ActivityScreen } from "@/components/learnly/activity";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/activity/$id/")({
  head: () => ({
    meta: [
      { title: `Activity Detail — ${brand.name}` },
      {
        name: "description",
        content: "Activity Detail: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Activity Detail — ${brand.name}` },
      {
        property: "og:description",
        content: "Activity Detail: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActivityScreen,
});
