import { createFileRoute } from "@tanstack/react-router";
import { Today } from "@/components/learnly/today";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/today")({
  head: () => ({
    meta: [
      { title: `Today — ${brand.name}` },
      { name: "description", content: "A gentle daily learning rhythm for your family." },
      { property: "og:title", content: `Today — ${brand.name}` },
      { property: "og:description", content: "A gentle daily learning rhythm for your family." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Today,
});
