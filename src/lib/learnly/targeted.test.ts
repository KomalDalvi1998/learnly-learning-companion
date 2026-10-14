import { describe, it, expect } from "vitest";
import { materialChoices, compatibleSkill } from "./resources/choices";
import { duplicateKind } from "./resources/duplicates";
import { printableResources } from "./resources/catalog";
import { buildResource } from "./resources/builder";
import { scoreAttempt, nextSuggestion, type TestAttempt } from "./assessment-model";
describe("Targeted material rules", () => {
  it("offers different topics across ages and subjects", () => {
    const early = materialChoices("1-2", "Language", "English", "Worksheet");
    const older = materialChoices("12-15", "Math", "English", "Worksheet");
    expect(early.map((c) => c.value)).not.toEqual(older.map((c) => c.value));
    expect(older.some((c) => c.value === "Algebra in Action")).toBe(true);
    expect(early.some((c) => c.value === "Algebra in Action")).toBe(false);
  });
  it("clears compatibility when the topic changes", () => {
    const cs = materialChoices("12-15", "Math", "English", "Worksheet");
    expect(compatibleSkill("Algebra in Action", "Linear equations", cs)).toBe(true);
    expect(compatibleSkill("Geometry Challenge", "Linear equations", cs)).toBe(false);
  });
  it("honours selected numeric tracing and saved illustration preferences", () => {
    const r = buildResource({
      ageBandId: "3-5",
      subject: "Math",
      topic: "Number 4",
      skill: "Number formation",
      type: "Tracing sheet",
      language: "English",
      difficulty: "Gentle",
      pages: 1,
      illustrations: false,
      answerKey: false,
      parentGuidance: false,
    });
    expect(r.activityPages[0]?.trace).toEqual(["4", "4", "4"]);
    expect(r.includeIllustrations).toBe(false);
  });
  it("distinguishes content duplicates from difficulty variants and same-title unrelated tasks", () => {
    const a = printableResources[0];
    if (!a) throw Error("Missing seed");
    expect(duplicateKind(a, { ...a, id: "copy" })).toBe("exact");
    expect(duplicateKind(a, { ...a, difficulty: "More challenging" })).toBe("similar");
    expect(duplicateKind(a, { ...a, skill: "Unrelated", activityPages: [] })).toBe(null);
  });
  it("adds two genuinely distinct science investigations per band", () => {
    for (const age of ["1-2", "2-3", "3-5", "5-8", "8-10", "10-12", "12-15", "15+"]) {
      const rs = printableResources.filter((r) => r.id.startsWith(age + "-science-"));
      expect(rs).toHaveLength(2);
      expect(new Set(rs.map((r) => JSON.stringify(r.activityPages))).size).toBe(2);
    }
  });
});
describe("Assessment scoring and suggestion rules", () => {
  const attempt: TestAttempt = {
    id: "attempt1",
    testId: "test1",
    childId: "anvi",
    date: "2026-10-14",
    responses: { a: "True", b: "B", c: "Explanation" },
    manual: {},
    feedback: "",
    test: {
      id: "test1",
      childId: "anvi",
      title: "Test",
      subject: "Science",
      ageBandId: "10-12",
      topics: "Evidence",
      difficulty: "Gentle",
      duration: 15,
      type: "Quiz",
      questions: [
        { id: "a", type: "True/false", prompt: "Statement", answer: "True", options: [], marks: 2 },
        {
          id: "b",
          type: "Multiple choice",
          prompt: "Choice",
          answer: "A",
          options: ["A", "B"],
          marks: 3,
        },
        {
          id: "c",
          type: "Written response",
          prompt: "Explain",
          answer: "Reasoning",
          options: [],
          marks: 5,
        },
      ],
    },
  };
  it("automatically scores only supported objective responses", () => {
    const s = scoreAttempt(attempt);
    expect(s.obtained).toBe(2);
    expect(s.total).toBe(10);
    expect(s.percentage).toBe(20);
    expect(s.pending).toBe(true);
  });
  it("bounds parent awarded marks and does not change previous attempts", () => {
    const second = { ...attempt, id: "attempt2", manual: { c: 9 } };
    expect(scoreAttempt(second).obtained).toBe(7);
    expect(scoreAttempt(second).pending).toBe(false);
    expect(attempt.manual).toEqual({});
  });
  it("does not repeat suggestions and reports exhaustion", () => {
    const items = [{ id: "a" }, { id: "b" }];
    expect(nextSuggestion(items, ["a"])?.id).toBe("b");
    expect(nextSuggestion(items, ["a", "b"])).toBeUndefined();
  });
});
