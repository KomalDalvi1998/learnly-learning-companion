import { createFileRoute } from "@tanstack/react-router";
import { ChildProfile } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/child-profile")({
  head: () => ({
    meta: [
      { title: `Child Profile — ${brand.name}` },
      { name: "description", content: "Learning context, interests, languages and goals." },
      { property: "og:title", content: `Child Profile — ${brand.name}` },
      { property: "og:description", content: "Learning context, interests, languages and goals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChildProfile,
});
