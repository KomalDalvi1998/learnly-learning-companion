import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/child-interests")({
  head: () => ({
    meta: [
      { title: `Child Interests — ${brand.name}` },
      {
        name: "description",
        content: "Child Interests: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Child Interests — ${brand.name}` },
      {
        property: "og:description",
        content: "Child Interests: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
