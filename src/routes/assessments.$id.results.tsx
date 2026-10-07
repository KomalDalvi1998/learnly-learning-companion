import { createFileRoute } from "@tanstack/react-router";
import { AssessmentsScreen } from "@/components/learnly/assessments";
import { brand } from "@/lib/learnly/config";
export const Route = createFileRoute("/assessments/$id/results")({
  head: () => ({
    meta: [
      { title: `Assessments Detail Results — ${brand.name}` },
      {
        name: "description",
        content: "Assessments Detail Results: parent-led learning in your family workspace.",
      },
      { property: "og:title", content: `Assessments Detail Results — ${brand.name}` },
      {
        property: "og:description",
        content: "Assessments Detail Results: parent-led learning in your family workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AssessmentsScreen,
});
