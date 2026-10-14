import { scienceActivities } from "./science";
import { ageBands } from "../ages";
import { earlySeeds } from "./early";
import { academicSeeds } from "./academic";
import type { PrintableResource } from "./types";
export const printableResources: PrintableResource[] = ageBands.flatMap((band) => {
  const seeds = earlySeeds[band.id] ?? academicSeeds[band.id] ?? [];
  const items = seeds.map((seed, i): PrintableResource => ({
    id: band.id === "1-2" && i === 2 ? "everyday-discoveries" : `${band.id}-${i + 1}`,
    title: seed.title,
    description: `${seed.skill} · ${band.label}`,
    type: seed.type,
    subject: seed.subject,
    ageBandId: band.id,
    minAgeMonths: band.min,
    maxAgeMonths: band.max,
    skill: seed.skill,
    difficulty: "Gentle",
    language: seed.language ?? "English",
    pages: 1,
    activityPages: [seed.page],
    parentGuidance:
      seed.guidance ??
      (band.min < 36
        ? "Stay alongside your child. Use large, non-toxic materials; avoid small pieces and supervise closely. Point, name and respond without expecting independent reading or precise writing."
        : "Let the learner attempt the task first. Offer hints, discuss reasoning and adapt the challenge to their abilities."),
    tags: [seed.skill, seed.subject, band.label],
    formats: ["pdf", "docx"],
    template: "a4",
  }));
  items.push(
    ...scienceActivities[band.id].map((page, i): PrintableResource => ({
      id: `${band.id}-science-${i + 1}`,
      title: page.title,
      description: `Scientific observation and reasoning · ${band.label}`,
      type: page.kind === "drawing" ? "Science activity" : "Experiment sheet",
      subject: "Science",
      ageBandId: band.id,
      minAgeMonths: band.min,
      maxAgeMonths: band.max,
      skill: band.min < 60 ? "Observation and recording" : "Evidence, variables and explanation",
      difficulty: band.min >= 120 ? "More challenging" : "A little stretch",
      language: "English",
      pages: 1,
      activityPages: [page],
      parentGuidance:
        band.min < 60
          ? "Stay alongside your child. Use adult-prepared large materials only; no unknown plants, choking hazards or unsupervised water."
          : "Use supplied data or adult-approved observations. No unknown chemicals or unsafe heating.",
      tags: ["science", "nature", "investigation"],
      formats: ["pdf", "docx"],
      template: "a4",
    })),
  );
  const first = items[0];
  if (!first) return [];
  const starter = items.filter((r) => r.language === "English").slice(0, 5);
  return [
    ...items,
    {
      ...first,
      id: `${band.id}-starter`,
      title: `${band.label} Starter Workbook`,
      description:
        "Five connected activities: explore, practise, apply and reflect on your learning.",
      type: "Multi-page workbook",
      pages: starter.length,
      activityPages: starter.flatMap((r) => r.activityPages),
      skill: "Connected foundations",
      tags: ["starter", "workbook", band.label],
    },
  ];
});
