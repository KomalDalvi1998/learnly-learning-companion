import type { AgeBandId } from "../ages";
export type TaskKind =
  | "colouring"
  | "matching"
  | "paste"
  | "drawing"
  | "tracing"
  | "counting"
  | "reading"
  | "math"
  | "science"
  | "diagram"
  | "project"
  | "vocabulary";
export type Illustration =
  "leaf" | "cat" | "fish" | "bird" | "apple" | "circle" | "square" | "triangle" | "flower" | "sun";
export type ActivityPage = {
  title: string;
  instruction: string;
  kind: TaskKind;
  pictures?: Illustration[];
  prompts?: string[];
  passage?: string;
  trace?: string[];
  answers?: string[];
};
export type PrintableResource = {
  id: string;
  title: string;
  description: string;
  type: string;
  subject: string;
  ageBandId: AgeBandId;
  minAgeMonths: number;
  maxAgeMonths: number | null;
  skill: string;
  difficulty: string;
  language: string;
  pages: number;
  activityPages: ActivityPage[];
  parentGuidance: string;
  tags: string[];
  formats: readonly ["pdf", "docx"];
  template: "a4";
  childId?: string;
  topic?: string;
  includeIllustrations?: boolean;
};
export const materialTypes = [
  "Worksheet",
  "Multi-page workbook",
  "Tracing sheet",
  "Colouring sheet",
  "Matching activity",
  "Flashcards",
  "Story activity",
  "Science activity",
  "Experiment sheet",
  "Test",
  "Quiz",
  "Revision pack",
  "Project sheet",
] as const;
