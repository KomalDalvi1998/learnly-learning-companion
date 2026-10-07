import { createFileRoute } from "@tanstack/react-router";
import { NotificationsScreen } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: `Notifications — ${brand.name}` },
      {
        name: "description",
        content: "Notifications: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Notifications — ${brand.name}` },
      {
        property: "og:description",
        content: "Notifications: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NotificationsScreen,
});
