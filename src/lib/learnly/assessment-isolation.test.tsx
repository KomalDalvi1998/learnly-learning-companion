import { it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DemoProvider, useDemo } from "./store";
function Harness() {
  const s = useDemo();
  return (
    <>
      <span data-testid="tests">{s.tests.length}</span>
      <span data-testid="attempts">{s.attempts.length}</span>
      <button
        onClick={() => {
          const t = {
            id: "test",
            childId: s.child.id,
            title: "Test",
            subject: "Science",
            ageBandId: "10-12" as const,
            topics: "Evidence",
            difficulty: "Gentle",
            duration: 15,
            type: "Quiz" as const,
            questions: [],
          };
          s.addTest(t);
          s.addAttempt({
            id: "attempt",
            testId: t.id,
            childId: s.child.id,
            date: "2026-10-14",
            test: t,
            responses: {},
            manual: {},
            feedback: "",
          });
        }}
      >
        Create
      </button>
      <button onClick={() => s.setSelectedId("aarav")}>Switch</button>
      <button onClick={() => s.setSelectedId("anvi")}>Return</button>
    </>
  );
}
it("keeps created assessments and attempts isolated by child", () => {
  render(
    <DemoProvider demoSeed>
      <Harness />
    </DemoProvider>,
  );
  fireEvent.click(screen.getByText("Create"));
  expect(screen.getByTestId("tests").textContent).toBe("1");
  expect(screen.getByTestId("attempts").textContent).toBe("1");
  fireEvent.click(screen.getByText("Switch"));
  expect(screen.getByTestId("tests").textContent).toBe("0");
  expect(screen.getByTestId("attempts").textContent).toBe("0");
  fireEvent.click(screen.getByText("Return"));
  expect(screen.getByTestId("attempts").textContent).toBe("1");
});
