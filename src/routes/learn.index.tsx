import { createFileRoute } from "@tanstack/react-router";
import { Learn } from "@/components/learnly/learning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/learn/")({
  head: () => ({
    meta: [
      { title: `Learn — ${brand.name}` },
      { name: "description", content: "Explore subjects and age-appropriate learning skills." },
      { property: "og:title", content: `Learn — ${brand.name}` },
      {
        property: "og:description",
        content: "Explore subjects and age-appropriate learning skills.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Learn,
});
