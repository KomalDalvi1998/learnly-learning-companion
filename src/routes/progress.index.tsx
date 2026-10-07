import { createFileRoute } from "@tanstack/react-router";
import { ProgressScreen } from "@/components/learnly/progress";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/progress/")({
  head: () => ({
    meta: [
      { title: `Progress — ${brand.name}` },
      { name: "description", content: "Celebrate learning moments, skills and growth." },
      { property: "og:title", content: `Progress — ${brand.name}` },
      { property: "og:description", content: "Celebrate learning moments, skills and growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgressScreen,
});
