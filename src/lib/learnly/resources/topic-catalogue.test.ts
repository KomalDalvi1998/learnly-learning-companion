import { describe, it, expect } from "vitest";
import { ageBands } from "../ages";
import { languages } from "../config";
import { materialChoices, compatibleSkill } from "./choices";
import { materialSubjects } from "./topic-catalogue";

describe("Age-appropriate topic catalogue", () => {
  for (const { id } of ageBands) {
    for (const subject of materialSubjects) {
      for (const language of languages) {
        it(`${id} / ${subject} / ${language}: at least six topics, each with three skills`, () => {
          const options = materialChoices(id, subject, language, "Worksheet");
          expect(options.length).toBeGreaterThanOrEqual(6);
          expect(new Set(options.map((o) => o.value)).size).toBe(options.length);
          for (const option of options) {
            expect(new Set(option.skills).size).toBeGreaterThanOrEqual(3);
            expect(option.skills.every((s) => s.trim().length > 0)).toBe(true);
          }
        });
      }
    }
  }
  it("keeps argument analysis out of toddler language and picture recognition out of teen defaults", () => {
    const toddler = materialChoices("1-2", "Language", "English", "Worksheet");
    const teen = materialChoices("15+", "Language", "English", "Worksheet");
    expect(toddler.some((o) => o.value === "Argument analysis")).toBe(false);
    expect(teen.some((o) => o.value === "Shared picture books")).toBe(false);
    expect(teen.find((o) => o.value === "Academic argument")?.skills).toContain("Refine a defensible thesis");
  });
  it("changes language curricula, not just their labels", () => {
    const en = materialChoices("8-10", "Language", "English", "Worksheet");
    const hi = materialChoices("8-10", "Language", "Hindi", "Worksheet");
    const sa = materialChoices("8-10", "Language", "Sanskrit", "Worksheet");
    expect(en.find((o) => o.value === "Grammar in context")?.skills).toContain("Identify clauses");
    expect(hi.find((o) => o.value === "काल और क्रिया")?.skills).toContain("वाक्य का काल बदलना");
    expect(sa.find((o) => o.value === "धातु और लट् लकार")?.skills).toContain("पुरुष और वचन पहचानना");
    expect(hi.flatMap((o) => o.skills)).not.toEqual(sa.flatMap((o) => o.skills));
  });
  it("restricts experiment choices to investigations and excludes unsuitable subject tracing", () => {
    const all = materialChoices("8-10", "Science", "English", "Worksheet");
    const experiment = materialChoices("8-10", "Science", "English", "Experiment sheet");
    expect(experiment.find((o) => o.value === "Fair tests")?.skills).toContain("Keep conditions constant");
    expect(experiment.length).toBeLessThanOrEqual(all.length);
    expect(materialChoices("3-5", "Science", "English", "Experiment sheet").some((o) => o.value === "Living and non-living")).toBe(false);
    expect(experiment.some((o) => o.value === "Food chains and ecosystems")).toBe(true);
    expect(materialChoices("3-5", "Social Studies", "English", "Tracing sheet")).toEqual([]);
  });
  it("retains a compatible skill and rejects a skill belonging to a different topic", () => {
    const options = materialChoices("8-10", "Math", "English", "Worksheet");
    expect(compatibleSkill("Area and perimeter", "Calculate rectangle area", options)).toBe(true);
    expect(compatibleSkill("Data and graphs", "Calculate rectangle area", options)).toBe(false);
  });
  it("supports conventional domain names without changing existing subject identities", () => {
    expect(materialChoices("12-15", "Mathematics", "English", "Worksheet")).toEqual(materialChoices("12-15", "Math", "English", "Worksheet"));
    expect(materialChoices("3-5", "Creative Arts", "English", "Worksheet")).toEqual(materialChoices("3-5", "Creativity", "English", "Worksheet"));
  });
});