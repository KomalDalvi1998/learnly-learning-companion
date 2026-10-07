import { createFileRoute } from "@tanstack/react-router";
import { SearchScreen } from "@/components/learnly/family";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search["q"] === "string" ? search["q"] : "",
  }),
  head: () => ({
    meta: [
      { title: `Search — ${brand.name}` },
      { name: "description", content: "Search family learning activities, skills, and resources." },
      { property: "og:title", content: `Search — ${brand.name}` },
      { property: "og:description", content: "Find your next little discovery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});
function SearchPage() {
  const { q } = Route.useSearch();
  return <SearchScreen query={q} />;
}
