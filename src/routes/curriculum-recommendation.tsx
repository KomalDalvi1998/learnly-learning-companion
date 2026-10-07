import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/curriculum-recommendation")({
  head: () => ({
    meta: [
      { title: `Curriculum Recommendation — ${brand.name}` },
      {
        name: "description",
        content: "Curriculum Recommendation: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Curriculum Recommendation — ${brand.name}` },
      {
        property: "og:description",
        content: "Curriculum Recommendation: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
