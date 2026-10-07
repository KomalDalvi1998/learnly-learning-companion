import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/add-child")({
  head: () => ({
    meta: [
      { title: `Add Child — ${brand.name}` },
      { name: "description", content: "Add Child: parent-led learning in your family workspace." },
      { property: "og:title", content: `Add Child — ${brand.name}` },
      {
        property: "og:description",
        content: "Add Child: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
