import { catalogueChoices } from "./topic-catalogue";
import type { AgeBandId } from "../ages";
export type TopicChoice = { value: string; skills: string[] };
export function materialChoices(
  age: AgeBandId,
  subject: string,
  language: string,
  type: string,
): TopicChoice[] {
  return catalogueChoices(age, subject, language, type).map(({ value, skills }) => ({ value, skills: [...skills] }));
}
export function compatibleSkill(topic: string, skill: string, choices: TopicChoice[]) {
  return choices.find((c) => c.value === topic)?.skills.includes(skill) ?? false;
}
