import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ageBands, ageMonths, calculatedAge, bandForMonths } from "../ages";
import { printableResources } from "./catalog";
import { buildResource } from "./builder";
import { outputPages } from "./export";
import { DemoProvider, useDemo } from "../store";
describe("Calculated ages and minimum learning age", () => {
  it("preserves the requested DOB and computes 11 months on 11 October 2026", () =>
    expect(calculatedAge("2025-11-11", new Date("2026-10-11T12:00:00Z"))).toBe("11 months"));
  it("turns one only on 11 November 2026", () => {
    expect(ageMonths("2025-11-11", new Date("2026-11-10T12:00:00Z"))).toBe(11);
    expect(calculatedAge("2025-11-11", new Date("2026-11-11T12:00:00Z"))).toBe("1 year");
  });
  it("supports exactly the requested eight bands starting at 12 months", () => {
    expect(ageBands.map((b) => b.id)).toEqual([
      "1-2",
      "2-3",
      "3-5",
      "5-8",
      "8-10",
      "10-12",
      "12-15",
      "15+",
    ]);
    expect(ageBands[0].min).toBe(12);
    expect(bandForMonths(96).id).toBe("8-10");
  });
});
describe("Complete age-organised materials", () => {
  it.each(ageBands)("has distinct tasks and a coherent workbook for $label", (b) => {
    const rs = printableResources.filter((r) => r.ageBandId === b.id);
    expect(rs.length).toBeGreaterThanOrEqual(8);
    expect(
      new Set(
        rs
          .filter((r) => r.type !== "Multi-page workbook")
          .map((r) => JSON.stringify(r.activityPages)),
      ).size,
    ).toBeGreaterThanOrEqual(8);
    const workbook = rs.find((r) => r.type === "Multi-page workbook");
    expect(workbook?.pages).toBeGreaterThanOrEqual(4);
    expect(new Set(workbook?.activityPages.map((p) => p.title)).size).toBe(workbook?.pages);
    expect(rs.every((r) => r.activityPages.length === r.pages)).toBe(true);
    expect(new Set(rs.map((r) => r.language))).toEqual(new Set(["English", "Hindi", "Sanskrit"]));
  });
  it("omits parent guidance and answer keys from default child output", () => {
    const r = printableResources.find((r) => r.id === "everyday-discoveries");
    if (!r) throw Error("Missing leaf resource");
    expect(outputPages(r)).toHaveLength(1);
    expect(outputPages(r, true).at(-1)?.title).toBe("FOR THE PARENT");
    expect(r.parentGuidance).toContain("No unknown plants");
  });
  it("uses wide paths rather than handwriting for a one-year-old tracing sheet", () => {
    const r = buildResource({
      ageBandId: "1-2",
      subject: "Language",
      topic: "Paths",
      skill: "Finger movement",
      type: "Tracing sheet",
      language: "English",
      difficulty: "Gentle",
      pages: 1,
      illustrations: true,
      answerKey: false,
      parentGuidance: true,
    });
    expect(r.activityPages[0]?.trace).toEqual(["line", "curve", "zigzag"]);
  });
  it("creates actual Hindi tracing guides", () => {
    const r = buildResource({
      ageBandId: "3-5",
      subject: "Language",
      topic: "अक्षर",
      skill: "अ",
      type: "Tracing sheet",
      language: "Hindi",
      difficulty: "Gentle",
      pages: 1,
      illustrations: true,
      answerKey: false,
      parentGuidance: true,
    });
    expect(r.activityPages[0]?.trace).toEqual(["अ", "आ", "इ"]);
  });
});
function IsolationHarness() {
  const s = useDemo();
  return (
    <>
      <span data-testid="dob">{s.child.dob}</span>
      <span data-testid="history">{JSON.stringify(s.history)}</span>
      <span data-testid="band">{s.exploreAgeBand}</span>
      <button onClick={() => s.setExploreAgeBand("15+")}>Explore older</button>
      <button onClick={() => s.setSelectedId("aarav")}>Switch</button>
      <button onClick={() => s.setSelectedId("anvi")}>Return</button>
    </>
  );
}
it("exploration never changes DOB or history and stays child-scoped", () => {
  render(
    <DemoProvider demoSeed>
      <IsolationHarness />
    </DemoProvider>,
  );
  const dob = screen.getByTestId("dob").textContent;
  const history = screen.getByTestId("history").textContent;
  fireEvent.click(screen.getByText("Explore older"));
  expect(screen.getByTestId("band").textContent).toBe("15+");
  expect(screen.getByTestId("dob").textContent).toBe(dob);
  expect(screen.getByTestId("history").textContent).toBe(history);
  fireEvent.click(screen.getByText("Switch"));
  expect(screen.getByTestId("band").textContent).toBe("8-10");
  fireEvent.click(screen.getByText("Return"));
  expect(screen.getByTestId("band").textContent).toBe("15+");
});
