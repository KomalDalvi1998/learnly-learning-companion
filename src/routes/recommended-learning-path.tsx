import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/recommended-learning-path")({
  head: () => ({
    meta: [
      { title: `Recommended Learning Path — ${brand.name}` },
      {
        name: "description",
        content: "Recommended Learning Path: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Recommended Learning Path — ${brand.name}` },
      {
        property: "og:description",
        content: "Recommended Learning Path: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
