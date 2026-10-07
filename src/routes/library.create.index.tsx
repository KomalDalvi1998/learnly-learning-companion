import { createFileRoute } from "@tanstack/react-router";
import { LibraryScreen } from "@/components/learnly/library";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/library/create/")({
  head: () => ({
    meta: [
      { title: `Library Create — ${brand.name}` },
      {
        name: "description",
        content: "Library Create: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Library Create — ${brand.name}` },
      {
        property: "og:description",
        content: "Library Create: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LibraryScreen,
});
