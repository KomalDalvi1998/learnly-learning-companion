import { createFileRoute } from "@tanstack/react-router";
import { Plan } from "@/components/learnly/planning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: `Calendar — ${brand.name}` },
      { name: "description", content: "Calendar: parent-led learning in your family workspace." },
      { property: "og:title", content: `Calendar — ${brand.name}` },
      {
        property: "og:description",
        content: "Calendar: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Plan,
});
