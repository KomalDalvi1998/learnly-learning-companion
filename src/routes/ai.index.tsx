import { createFileRoute } from "@tanstack/react-router";
import { CoPilot } from "@/components/learnly/copilot";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/ai/")({
  head: () => ({
    meta: [
      { title: `Learning Co-Pilot — ${brand.name}` },
      { name: "description", content: "Explore parent-reviewed demo learning recommendations." },
      { property: "og:title", content: `Learning Co-Pilot — ${brand.name}` },
      {
        property: "og:description",
        content: "Explore parent-reviewed demo learning recommendations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoPilot,
});
