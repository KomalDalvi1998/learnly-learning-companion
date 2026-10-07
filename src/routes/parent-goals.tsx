import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/parent-goals")({
  head: () => ({
    meta: [
      { title: `Parent Goals — ${brand.name}` },
      {
        name: "description",
        content: "Parent Goals: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Parent Goals — ${brand.name}` },
      {
        property: "og:description",
        content: "Parent Goals: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
