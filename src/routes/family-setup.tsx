import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/family-setup")({
  head: () => ({
    meta: [
      { title: `Family Setup — ${brand.name}` },
      {
        name: "description",
        content: "Family Setup: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Family Setup — ${brand.name}` },
      {
        property: "og:description",
        content: "Family Setup: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
