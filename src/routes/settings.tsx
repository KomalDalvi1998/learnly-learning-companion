import { createFileRoute } from "@tanstack/react-router";
import { SettingsScreen } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: `Settings — ${brand.name}` },
      { name: "description", content: "Manage family learning preferences." },
      { property: "og:title", content: `Settings — ${brand.name}` },
      { property: "og:description", content: "Manage family learning preferences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsScreen,
});
