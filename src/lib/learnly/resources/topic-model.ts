import type { AgeBandId } from "../ages";

export type TopicMode = "visual" | "match" | "story" | "investigate" | "project" | "trace";
export type CatalogueTopic = { value: string; skills: string[]; modes: TopicMode[] };
export type AgeTopics = Record<AgeBandId, CatalogueTopic[]>;

// One reviewed row per topic: title | three or more specific skills | relevant formats.
// General worksheets, workbooks and revision packs accept all topics.
export function topics(rows: string): CatalogueTopic[] {
  return rows.trim().split("\n").map((row) => {
    const [value = "", skills = "", modes = ""] = row.trim().split("|");
    return { value: value.trim(), skills: skills.split(";").map((s) => s.trim()),
      modes: modes.split(",").filter(Boolean).map((m) => m.trim() as TopicMode) };
  });
}