import type { AgeBandId } from "./ages";
export type QuestionType = "Multiple choice" | "True/false" | "Short answer" | "Written response";
export type TestQuestion = {
  id: string;
  type: QuestionType;
  prompt: string;
  options: string[];
  answer: string;
  marks: number;
};
export type LearningTest = {
  id: string;
  childId: string;
  title: string;
  subject: string;
  ageBandId: AgeBandId;
  topics: string;
  difficulty: string;
  duration: number;
  type: "Test" | "Quiz";
  questions: TestQuestion[];
};
export type TestAttempt = {
  id: string;
  testId: string;
  childId: string;
  date: string;
  test: LearningTest;
  responses: Record<string, string>;
  manual: Record<string, number>;
  feedback: string;
};
export function scoreAttempt(a: TestAttempt) {
  const results = a.test.questions.map((q) => {
    const objective = q.type === "Multiple choice" || q.type === "True/false";
    const response = a.responses[q.id] ?? "";
    const awarded = objective
      ? response.trim().toLowerCase() === q.answer.trim().toLowerCase() && !!q.answer.trim()
        ? q.marks
        : 0
      : a.manual[q.id] === undefined
        ? null
        : Math.max(0, Math.min(q.marks, a.manual[q.id] ?? 0));
    return { q, response, awarded, objective };
  });
  const total = results.reduce((s, r) => s + r.q.marks, 0),
    obtained = results.reduce((s, r) => s + (r.awarded ?? 0), 0);
  return {
    results,
    total,
    obtained,
    percentage: total ? Math.round((obtained / total) * 100) : 0,
    pending: results.some((r) => r.awarded === null),
  };
}
export function nextSuggestion<T extends { id: string }>(items: T[], seen: string[]) {
  return items.find((i) => !seen.includes(i.id));
}
