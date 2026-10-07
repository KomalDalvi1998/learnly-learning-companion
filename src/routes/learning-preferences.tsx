import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/learning-preferences")({
  head: () => ({
    meta: [
      { title: `Learning Preferences — ${brand.name}` },
      {
        name: "description",
        content: "Learning Preferences: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Learning Preferences — ${brand.name}` },
      {
        property: "og:description",
        content: "Learning Preferences: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
