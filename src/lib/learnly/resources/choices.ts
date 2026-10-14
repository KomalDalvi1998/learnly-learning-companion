import { printableResources } from "./catalog";
import type { AgeBandId } from "../ages";
export type TopicChoice = { value: string; skills: string[] };
export function materialChoices(
  age: AgeBandId,
  subject: string,
  language: string,
  type: string,
): TopicChoice[] {
  const resources = printableResources.filter(
    (r) =>
      r.ageBandId === age &&
      r.subject === subject &&
      r.language === language &&
      r.type !== "Multi-page workbook",
  );
  const filtered =
    type === "Tracing sheet"
      ? resources.filter((r) => r.activityPages.some((p) => p.kind === "tracing"))
      : type === "Colouring sheet"
        ? resources.filter((r) => r.activityPages.some((p) => p.pictures?.length))
        : type === "Matching activity" || type === "Flashcards"
          ? resources.filter((r) => r.activityPages.some((p) => p.pictures?.length))
          : type === "Science activity" || type === "Experiment sheet"
            ? resources.filter((r) =>
                ["science", "paste", "drawing", "diagram"].includes(r.activityPages[0]?.kind ?? ""),
              )
            : type === "Story activity"
              ? resources.filter((r) => r.activityPages.some((p) => p.passage))
              : resources;
  const result = filtered.map((r) => ({
    value: r.title,
    skills: [
      r.skill,
      ...(type === "Tracing sheet" ? ["Guided formation", "Independent practice"] : []),
    ],
  }));
  if (type === "Tracing sheet" && ["1-2", "2-3"].includes(age))
    result.push({
      value: language === "English" ? "Wide pre-writing paths" : "बड़ी रेखाएँ",
      skills: ["Supervised finger movement", "Pre-writing coordination"],
    });
  if (subject === "Language" && type === "Tracing sheet" && !["1-2", "2-3"].includes(age)) {
    if (language === "English")
      for (const letter of ["A", "B", "C", "D", "E"])
        result.push({
          value: `Letter ${letter}`,
          skills: ["Letter recognition", "Letter tracing", "Letter formation"],
        });
    else
      for (const letter of ["अ", "आ", "इ", "ई", "उ", "क", "म"])
        result.push({ value: `अक्षर ${letter}`, skills: ["अक्षर पहचान", "अक्षर लेखन"] });
  }
  if (subject === "Math" && type === "Tracing sheet" && !["1-2", "2-3"].includes(age))
    for (const n of ["1", "2", "3", "4", "5"])
      result.push({ value: `Number ${n}`, skills: ["Number recognition", "Number formation"] });
  return result;
}
export function compatibleSkill(topic: string, skill: string, choices: TopicChoice[]) {
  return choices.find((c) => c.value === topic)?.skills.includes(skill) ?? false;
}
