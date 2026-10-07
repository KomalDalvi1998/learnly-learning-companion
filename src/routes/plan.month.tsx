import { createFileRoute } from "@tanstack/react-router";
import { Plan } from "@/components/learnly/planning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/plan/month")({
  head: () => ({
    meta: [
      { title: `Plan Month — ${brand.name}` },
      { name: "description", content: "Plan Month: parent-led learning in your family workspace." },
      { property: "og:title", content: `Plan Month — ${brand.name}` },
      {
        property: "og:description",
        content: "Plan Month: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Plan,
});
