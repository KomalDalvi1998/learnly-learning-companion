import { createFileRoute } from "@tanstack/react-router";
import { Onboarding } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: `Welcome — ${brand.name}` },
      { name: "description", content: "Welcome: parent-led learning in your family workspace." },
      { property: "og:title", content: `Welcome — ${brand.name}` },
      {
        property: "og:description",
        content: "Welcome: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
