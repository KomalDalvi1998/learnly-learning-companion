import { createFileRoute } from "@tanstack/react-router";
import { AssessmentsScreen } from "@/components/learnly/assessments";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/assessments/")({
  head: () => ({
    meta: [
      { title: `Assessments — ${brand.name}` },
      { name: "description", content: "Understand learning through gentle check-ins." },
      { property: "og:title", content: `Assessments — ${brand.name}` },
      { property: "og:description", content: "Understand learning through gentle check-ins." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AssessmentsScreen,
});
