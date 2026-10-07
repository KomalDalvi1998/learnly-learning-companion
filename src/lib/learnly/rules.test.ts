import { describe, it, expect } from "vitest";
import { initialChildren, childActivities, applyRecommendation, type Recommendation } from "./data";
import { languages, stages } from "./config";
const rec: Recommendation = {
  id: "r1",
  childId: "anvi",
  activityId: "story-time",
  title: "Read together",
  why: "Language practice",
  status: "pending",
};
describe("Parent control and learning context", () => {
  it("never applies a recommendation without explicit parent approval", () =>
    expect(applyRecommendation(rec, "anvi", false)).toBeNull());
  it("does not apply another child’s recommendation", () =>
    expect(applyRecommendation(rec, "aarav", true)).toBeNull());
  it("applies an approved pending recommendation only to its child", () =>
    expect(applyRecommendation(rec, "anvi", true)).toMatchObject({
      childId: "anvi",
      activityId: "story-time",
      status: "Planned",
    }));
  it("does not reapply an already applied recommendation", () =>
    expect(applyRecommendation({ ...rec, status: "applied" }, "anvi", true)).toBeNull());
  it("preserves the specified 10-month demo age and birth date", () =>
    expect(initialChildren[0]).toMatchObject({
      name: "Anvi",
      dob: "2025-11-11",
      age: "10 months",
      stage: "Explore",
    }));
  it("supports the three requested initial languages", () =>
    expect(languages).toEqual(["English", "Hindi", "Sanskrit"]));
  it("uses flexible stages instead of school grades", () =>
    expect(stages).toEqual(["Explore", "Build", "Expand", "Grow", "Advance"]));
  it("does not suggest academic number quizzes to the early-exploration child", () =>
    expect(childActivities(initialChildren[0]).some((a) => a.id === "number-detective")).toBe(
      false,
    ));
});
