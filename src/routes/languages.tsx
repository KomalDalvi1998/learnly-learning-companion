import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/languages")({
  head: () => ({
    meta: [
      { title: `Languages — ${brand.name}` },
      { name: "description", content: "Languages: parent-led learning in your family workspace." },
      { property: "og:title", content: `Languages — ${brand.name}` },
      {
        property: "og:description",
        content: "Languages: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
