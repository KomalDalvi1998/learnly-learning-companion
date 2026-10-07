import { createFileRoute } from "@tanstack/react-router";
import { CoPilot } from "@/components/learnly/copilot";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/ai/chat/$id")({
  head: () => ({
    meta: [
      { title: `Ai Chat Detail — ${brand.name}` },
      {
        name: "description",
        content: "Ai Chat Detail: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Ai Chat Detail — ${brand.name}` },
      {
        property: "og:description",
        content: "Ai Chat Detail: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoPilot,
});
