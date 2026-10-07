import { createFileRoute } from "@tanstack/react-router";
import { CoPilot } from "@/components/learnly/copilot";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/ai/teach")({
  head: () => ({
    meta: [
      { title: `Ai Teach — ${brand.name}` },
      { name: "description", content: "Ai Teach: parent-led learning in your family workspace." },
      { property: "og:title", content: `Ai Teach — ${brand.name}` },
      {
        property: "og:description",
        content: "Ai Teach: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CoPilot,
});
