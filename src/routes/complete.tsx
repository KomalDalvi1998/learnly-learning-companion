import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/complete")({
  head: () => ({
    meta: [
      { title: `Complete — ${brand.name}` },
      { name: "description", content: "Complete: parent-led learning in your family workspace." },
      { property: "og:title", content: `Complete — ${brand.name}` },
      {
        property: "og:description",
        content: "Complete: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
