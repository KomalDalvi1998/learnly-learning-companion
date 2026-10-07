import { createFileRoute } from "@tanstack/react-router";
import { Plan } from "@/components/learnly/planning";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/plan/")({
  head: () => ({
    meta: [
      { title: `Plan — ${brand.name}` },
      { name: "description", content: "Plan learning around real family life." },
      { property: "og:title", content: `Plan — ${brand.name}` },
      { property: "og:description", content: "Plan learning around real family life." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Plan,
});
