import { createFileRoute } from "@tanstack/react-router";
import { Plan } from "@/components/learnly/planning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/plan/activity/$id")({
  head: () => ({
    meta: [
      { title: `Plan Activity Detail — ${brand.name}` },
      {
        name: "description",
        content: "Plan Activity Detail: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Plan Activity Detail — ${brand.name}` },
      {
        property: "og:description",
        content: "Plan Activity Detail: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Plan,
});
