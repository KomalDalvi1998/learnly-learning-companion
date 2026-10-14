import { printableResources } from "./catalog";
import { bandById, type AgeBandId } from "../ages";
import type { PrintableResource, ActivityPage } from "./types";
export type BuildOptions = {
  ageBandId: AgeBandId;
  subject: string;
  topic: string;
  skill: string;
  type: string;
  language: string;
  difficulty: string;
  pages: number;
  illustrations: boolean;
  answerKey: boolean;
  parentGuidance: boolean;
};
export function buildResource(o: BuildOptions): PrintableResource {
  const band = bandById(o.ageBandId);
  const pool = printableResources.filter(
    (r) => r.ageBandId === o.ageBandId && r.type !== "Multi-page workbook",
  );
  const sameLanguage = pool.filter((r) => r.language === o.language);
  const candidates = (sameLanguage.length ? sameLanguage : pool).filter(
    (r) => r.subject === o.subject,
  );
  const base =
    candidates.find((r) => r.title.toLowerCase() === o.topic.toLowerCase()) ??
    candidates.find((r) =>
      (r.title + " " + r.skill).toLowerCase().includes(o.topic.toLowerCase()),
    ) ??
    candidates.find((r) => r.type === o.type) ??
    candidates[0] ??
    sameLanguage[0] ??
    pool[0];
  if (!base || !base.activityPages[0]) throw new Error("No suitable curated resource available");
  const task = structuredClone(base.activityPages[0]);
  const young = band.min < 36;
  let page: ActivityPage = task;
  if (o.type === "Colouring sheet")
    page = {
      title: o.topic.toUpperCase(),
      instruction:
        o.language === "Hindi"
          ? "चित्र में रंग भरो।"
          : o.language === "Sanskrit"
            ? "चित्रं पश्य।"
            : "Colour the pictures. Add your own details.",
      kind: "colouring",
      pictures: task.pictures ?? ["cat", "fish", "bird"],
    };
  if (o.type === "Tracing sheet")
    page = {
      title: o.topic.toUpperCase(),
      instruction: young
        ? "Follow these wide paths with your finger."
        : o.language === "Hindi"
          ? "अक्षरों पर लिखो।"
          : o.language === "Sanskrit"
            ? "पठ। लिख।"
            : "Trace each guide. Practise in the boxes.",
      kind: "tracing",
      trace: young
        ? ["line", "curve", "zigzag"]
        : o.language === "Hindi"
          ? o.topic.match(/(?:अक्षर\s+)([अआइईउकम])/u)?.[1]
            ? Array(3).fill(o.topic.match(/(?:अक्षर\s+)([अआइईउकम])/u)?.[1])
            : ["अ", "आ", "इ"]
          : o.language === "Sanskrit"
            ? o.topic.match(/(?:अक्षर\s+)([अआइईउकम])/u)?.[1]
              ? Array(3).fill(o.topic.match(/(?:अक्षर\s+)([अआइईउकम])/u)?.[1])
              : ["अ", "आ", "इ"]
            : /number|count/i.test(o.topic)
              ? Array(3).fill(o.topic.match(/\d/)?.[0] ?? "1")
              : /letter\s+([A-Za-z])/i.test(o.topic)
                ? Array(3).fill((o.topic.match(/letter\s+([A-Za-z])/i)?.[1] ?? "A").toUpperCase())
                : ["A", "B", "C"],
    };
  if (o.type === "Matching activity")
    page = {
      title: o.topic.toUpperCase(),
      instruction:
        o.language === "Hindi"
          ? "एक जैसे चित्र मिलाओ।"
          : o.language === "Sanskrit"
            ? "चित्रं पश्य।"
            : "Join each picture to its matching target.",
      kind: "matching",
      pictures: task.pictures ?? ["cat", "fish", "flower"],
    };
  if (o.type === "Flashcards")
    page = {
      ...task,
      kind: "vocabulary",
      pictures: task.pictures ?? ["flower", "fish", "leaf"],
      prompts:
        o.language === "Hindi"
          ? ["फूल", "मछली", "पत्ता"]
          : o.language === "Sanskrit"
            ? ["पुष्पम्", "मत्स्यः", "पत्रम्"]
            : ["flower", "fish", "leaf"],
    };
  if (o.type === "Project sheet" && !young)
    page = {
      title: o.topic.toUpperCase(),
      instruction: "Develop your project using specific examples and reliable sources.",
      kind: "project",
      prompts: [
        `Question: what do you want to find out about ${o.topic}?`,
        "Plan: materials, sources and safe steps",
        "Evidence: record results and explain what they show",
        "Review: limitations and a possible next investigation",
      ],
    };
  if (o.type === "Experiment sheet" && !young)
    page = {
      title: o.topic.toUpperCase(),
      instruction:
        "Use supplied data or a safe adult-approved observation. Do not mix unknown chemicals.",
      kind: "science",
      passage: task.passage ?? "",
      prompts: [
        "Question and prediction",
        "Variables and method",
        "Results: table or labelled drawing",
        "Conclusion supported by evidence",
      ],
    };
  if (o.type === "Science activity" && young)
    page = {
      title: o.topic.toUpperCase(),
      instruction: "Look with a grown-up. Draw or paste adult-prepared pictures.",
      kind: "paste",
      pictures: ["leaf"],
      prompts: ["What I see", "Another discovery", "My favourite find"],
    };
  if ((o.type === "Test" || o.type === "Quiz") && young)
    page = {
      ...task,
      kind: "matching",
      pictures: ["cat", "fish", "flower"],
      instruction: "Point to the same picture with a grown-up. There is no score.",
    };
  const count = Math.max(1, Math.min(8, o.pages));
  const pages: ActivityPage[] = [{ ...page, title: o.topic || page.title }];
  const extras = (candidates.length ? candidates : sameLanguage)
    .flatMap((r) => r.activityPages)
    .filter((p) => p.title !== task.title);
  for (let i = 1; i < count; i++) {
    const extra = extras[i - 1];
    pages.push(
      extra
        ? structuredClone(extra)
        : {
            title: `${o.topic}: apply and extend ${i}`,
            instruction: young
              ? "Draw or paste a picture with a grown-up."
              : "Apply your learning to a new example.",
            kind: young ? "drawing" : "project",
            prompts: young
              ? ["A new picture", "My own marks"]
              : [
                  `Create a new example about ${o.topic}.`,
                  `Explain how ${o.skill} helps you solve it.`,
                  "Check your work and describe an improvement.",
                ],
          },
    );
  }
  if (o.difficulty === "More challenging" && !young && pages[0])
    pages[0] = {
      ...pages[0],
      instruction: pages[0].instruction + " Explain your reasoning and check using another method.",
    };
  if (!o.answerKey) pages.forEach((p) => delete p.answers);
  const fingerprint = JSON.stringify(o);
  const hash =
    Array.from(fingerprint).reduce(
      (h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619),
      2166136261,
    ) >>> 0;
  const id = `built-${o.ageBandId}-${hash.toString(36)}`;
  return {
    ...base,
    id,
    title: o.topic || base.title,
    skill: o.skill || base.skill,
    topic: o.topic,
    subject: o.subject,
    includeIllustrations: o.illustrations,
    type: o.type,
    language: o.language,
    difficulty: o.difficulty,
    pages: pages.length,
    activityPages: pages,
    description: `${o.skill} · ${band.label}`,
    parentGuidance: o.parentGuidance ? base.parentGuidance : "",
    tags: [o.topic, o.skill, o.subject],
  };
}
