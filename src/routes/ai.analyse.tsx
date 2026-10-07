import { createFileRoute } from "@tanstack/react-router";
import { CoPilot } from "@/components/learnly/copilot";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/ai/analyse")({
  head: () => ({
    meta: [
      { title: `Ai Analyse — ${brand.name}` },
      { name: "description", content: "Ai Analyse: parent-led learning in your family workspace." },
      { property: "og:title", content: `Ai Analyse — ${brand.name}` },
      {
        property: "og:description",
        content: "Ai Analyse: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoPilot,
});
