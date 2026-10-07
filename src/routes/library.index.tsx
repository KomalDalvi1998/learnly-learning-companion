import { createFileRoute } from "@tanstack/react-router";
import { LibraryScreen } from "@/components/learnly/library";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/library/")({
  head: () => ({
    meta: [
      { title: `Library — ${brand.name}` },
      { name: "description", content: "Find learning resources and printable materials." },
      { property: "og:title", content: `Library — ${brand.name}` },
      { property: "og:description", content: "Find learning resources and printable materials." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LibraryScreen,
});
