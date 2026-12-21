import { useState, useEffect } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/learnly/store";
import { ageBands } from "@/lib/learnly/ages";
import { formatTimestampInTz } from "@/lib/learnly/dates";
import { subjects, assessments } from "@/lib/learnly/data";
import {
  scoreAttempt,
  type LearningTest,
  type TestQuestion,
  type QuestionType,
  type TestAttempt,
} from "@/lib/learnly/assessment-model";
import type { PrintableResource } from "@/lib/learnly/resources/types";
import { exportResource, printResource } from "@/lib/learnly/resources/export";
import { SelectField } from "./library";
import { Back, PageHeading, EmptyState } from "./shared";
const types: QuestionType[] = ["Multiple choice", "True/false", "Short answer", "Written response"];
const newQuestion = (): TestQuestion => ({
  id: crypto.randomUUID(),
  type: "Multiple choice",
  prompt: "",
  options: ["Option A", "Option B", "Option C"],
  answer: "Option A",
  marks: 1,
});
function paper(test: LearningTest, key = false): PrintableResource {
  return {
    id: test.id,
    title: test.title + (key ? " — Answer key" : ""),
    subject: test.subject,
    ageBandId: test.ageBandId,
    minAgeMonths: 12,
    maxAgeMonths: null,
    skill: test.topics,
    description: "Assessment paper",
    type: "Test",
    difficulty: test.difficulty,
    language: "English",
    pages: test.questions.length,
    activityPages: test.questions.map((q, i) => ({
      title: `${test.title} · Question ${i + 1}`,
      kind: "reading",
      instruction: key
        ? "Answer key · parent copy"
        : `${q.marks} marks · ${test.duration ? test.duration + " minutes" : "Untimed"}`,
      prompts: [q.prompt],
      passage: key
        ? `${q.type}: ${q.answer || "Parent-scored written response"}`
        : q.type === "Multiple choice"
          ? q.options.map((o, j) => `${String.fromCharCode(65 + j)}. ${o}`).join("   ")
          : q.type === "True/false"
            ? "True / False"
            : "",
    })),
    parentGuidance: "",
    tags: [],
    formats: ["pdf", "docx"],
    template: "a4",
  };
}
export function AssessmentWorkspace() {
  const { child, exploreAgeBand, tests, attempts, addTest, addAttempt, updateAttempt, demoMode } =
    useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname }),
    nav = useNavigate();
  const pieces = path.split("/"),
    id = pieces[2],
    mode = pieces[3];
  const [title, setTitle] = useState(""),
    [subject, setSubject] = useState("Math"),
    [age, setAge] = useState(exploreAgeBand),
    [topics, setTopics] = useState(""),
    [difficulty, setDifficulty] = useState("A little stretch"),
    [duration, setDuration] = useState(15),
    [testType, setTestType] = useState<"Test" | "Quiz">("Quiz");
  const [questions, setQuestions] = useState<TestQuestion[]>([]),
    [preview, setPreview] = useState(false),
    [responses, setResponses] = useState<Record<string, string>>({});
  const [selectedAttempt, setSelectedAttempt] = useState(""),
    [manualDraft, setManualDraft] = useState<Record<string, number>>({}),
    [feedback, setFeedback] = useState<string | null>(null);
  const item = tests.find((t) => t.id === id),
    related = attempts.filter((a) => a.testId === id),
    attempt = related.find((a) => a.id === selectedAttempt) ?? related[0];
  useEffect(() => setAge(exploreAgeBand), [exploreAgeBand]);
  function patch(i: number, p: Partial<TestQuestion>) {
    setQuestions((qs) => qs.map((q, j) => (j === i ? { ...q, ...p } : q)));
  }
  const valid =
    title.trim() &&
    topics.trim() &&
    questions.length > 0 &&
    questions.every(
      (q) =>
        q.prompt.trim() &&
        q.marks > 0 &&
        (!(q.type === "Multiple choice" || q.type === "True/false") || q.answer.trim()),
    );
  const draft: LearningTest = {
    id: "preview",
    childId: child.id,
    title,
    subject,
    ageBandId: age,
    topics,
    difficulty,
    duration,
    type: testType,
    questions,
  };
  async function download(t: LearningTest, key = false) {
    try {
      await exportResource(paper(t, key), "pdf");
      toast.success(key ? "Answer key ready" : "Test paper ready");
    } catch {
      toast.error("Unable to create the assessment download");
    }
  }
  const heading = (
    <div className="demo-disclaimer mb-5">
      {demoMode
        ? "Demo assessments · tests, attempts and marks remain in this session only. Written responses require parent marking."
        : "Observational check-ins & assessments · written responses are reviewed and marked by the parent. Not a diagnostic evaluation."}
    </div>
  );
  function renderPaper(t: LearningTest) {
    return (
      <>
        {t.questions.map((q, i) => (
          <div className="assessment-question" key={q.id}>
            <h3>
              {i + 1}. {q.prompt}
            </h3>
            <p className="small">
              {q.type} · {q.marks} marks
            </p>
            {q.type === "Multiple choice" && <p>{q.options.join(" · ")}</p>}
            {q.type === "True/false" && <p>True / False</p>}
            <div className="border-b border-border my-8" />
          </div>
        ))}
      </>
    );
  }
  if (id === "create")
    return (
      <>
        <Back to="/assessments" />
        <PageHeading
          title="Create an Assessment"
          subtitle={`${child.name} · separate test and quiz papers`}
        />
        {heading}
        <div className="form-grid">
          <label className="field-label">
            Assessment title
            <input
              className="filter-input mt-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <SelectField
            label="Assessment type"
            value={testType}
            onChange={(v) => setTestType(v === "Test" ? "Test" : "Quiz")}
            options={["Quiz", "Test"]}
          />
          <SelectField
            label="Subject"
            value={subject}
            onChange={setSubject}
            options={subjects.map((s) => s.name)}
          />
          <SelectField
            label="Age level"
            value={age}
            onChange={(v) => setAge(v as typeof age)}
            options={ageBands.map((a) => ({ value: a.id, label: a.label }))}
          />
          <label className="field-label">
            Topics
            <input
              className="filter-input mt-2"
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
            />
          </label>
          <SelectField
            label="Difficulty"
            value={difficulty}
            onChange={setDifficulty}
            options={["Gentle", "A little stretch", "More challenging"]}
          />
          <label className="field-label">
            Duration (minutes; 0 for untimed)
            <input
              type="number"
              min={0}
              className="filter-input mt-2"
              value={duration}
              onChange={(e) => setDuration(Math.max(0, +e.target.value || 0))}
            />
          </label>
        </div>
        {["1-2", "2-3"].includes(age) && (
          <p className="info-band my-5">
            At this age, use adult observations and unscored practical play rather than requiring
            independent written answers.
          </p>
        )}
        {questions.map((q, i) => (
          <section key={q.id} className="detail-section">
            <div className="action-row">
              <h3>Question {i + 1}</h3>
              <Button
                variant="ghost"
                onClick={() => setQuestions((qs) => qs.filter((x) => x.id !== q.id))}
              >
                Remove question
              </Button>
            </div>
            <div className="form-grid mt-4">
              <SelectField
                label={`Question ${i + 1} type`}
                value={q.type}
                options={types}
                onChange={(v) =>
                  patch(i, {
                    type: v as QuestionType,
                    answer:
                      v === "True/false"
                        ? "True"
                        : v === "Multiple choice"
                          ? (q.options[0] ?? "")
                          : "",
                  })
                }
              />
              <label className="field-label">
                Question {i + 1} text
                <textarea
                  className="filter-input mt-2"
                  value={q.prompt}
                  onChange={(e) => patch(i, { prompt: e.target.value })}
                />
              </label>
              <label className="field-label">
                Question {i + 1} marks
                <input
                  type="number"
                  min={1}
                  max={100}
                  className="filter-input mt-2"
                  value={q.marks}
                  onChange={(e) =>
                    patch(i, { marks: Math.max(1, Math.min(100, +e.target.value || 1)) })
                  }
                />
              </label>
              {q.type === "Multiple choice" && (
                <label className="field-label">
                  Question {i + 1} options (one per line)
                  <textarea
                    className="filter-input mt-2"
                    value={q.options.join("\n")}
                    onChange={(e) => {
                      const options = e.target.value.split("\n");
                      patch(i, {
                        options,
                        answer: options.includes(q.answer) ? q.answer : (options[0] ?? ""),
                      });
                    }}
                  />
                </label>
              )}
              {["Multiple choice", "True/false"].includes(q.type) ? (
                <SelectField
                  label={`Question ${i + 1} correct answer`}
                  value={q.answer}
                  onChange={(v) => patch(i, { answer: v })}
                  options={q.type === "True/false" ? ["True", "False"] : q.options}
                />
              ) : (
                <label className="field-label">
                  Question {i + 1} marking guidance
                  <textarea
                    className="filter-input mt-2"
                    value={q.answer}
                    onChange={(e) => patch(i, { answer: e.target.value })}
                  />
                </label>
              )}
            </div>
          </section>
        ))}
        <div className="action-row my-5">
          <Button variant="outline" onClick={() => setQuestions((qs) => [...qs, newQuestion()])}>
            Add question
          </Button>
          <Button variant="outline" disabled={!valid} onClick={() => setPreview(!preview)}>
            Preview test
          </Button>
          <Button
            disabled={!valid}
            onClick={() => {
              const t = { ...draft, id: crypto.randomUUID() };
              addTest(t);
              toast.success("Assessment saved for this session");
              nav({ to: "/assessments/$id", params: { id: t.id } });
            }}
          >
            Save assessment
          </Button>
        </div>
        <p className="small">
          Total marks: {questions.reduce((s, q) => s + q.marks, 0)}. Add a title, topics and at
          least one complete question.
        </p>
        {preview && renderPaper(draft)}
      </>
    );
  if (id && item) {
    const score = attempt ? scoreAttempt(attempt) : null;
    return (
      <>
        <Back to="/assessments" />
        <PageHeading
          title={item.title}
          subtitle={`${item.subject} · Ages ${item.ageBandId} · ${item.type} · ${item.topics}`}
        />
        {heading}
        {mode === "take" ? (
          <>
            {item.questions.map((q, i) => (
              <section className="assessment-question" key={q.id}>
                <h3>
                  {i + 1}. {q.prompt}
                </h3>
                <p className="small">{q.marks} marks</p>
                {q.type === "Multiple choice" || q.type === "True/false" ? (
                  <fieldset className="flex flex-col gap-3 mt-4">
                    <legend className="sr-only">Response to question {i + 1}</legend>
                    {(q.type === "True/false" ? ["True", "False"] : q.options).map((o) => (
                      <label className="check-label" key={o}>
                        <input
                          type="radio"
                          name={q.id}
                          value={o}
                          checked={responses[q.id] === o}
                          onChange={() => setResponses((rs) => ({ ...rs, [q.id]: o }))}
                        />
                        {o}
                      </label>
                    ))}
                  </fieldset>
                ) : (
                  <label className="field-label mt-4">
                    Response to question {i + 1}
                    <textarea
                      className="filter-input mt-2 h-28!"
                      value={responses[q.id] ?? ""}
                      onChange={(e) => setResponses((rs) => ({ ...rs, [q.id]: e.target.value }))}
                    />
                  </label>
                )}
              </section>
            ))}
            <Button
              disabled={!Object.values(responses).some((v) => v.trim())}
              onClick={() => {
                const a: TestAttempt = {
                  id: crypto.randomUUID(),
                  testId: item.id,
                  childId: child.id,
                  date: new Date().toISOString(),
                  test: structuredClone(item),
                  responses: { ...responses },
                  manual: {},
                  feedback: "",
                };
                addAttempt(a);
                setSelectedAttempt(a.id);
                setManualDraft({});
                setFeedback(null);
                setResponses({});
                toast.success("New attempt recorded for this session");
                nav({ to: "/assessments/$id/results", params: { id: item.id } });
              }}
            >
              Submit attempt
            </Button>
          </>
        ) : mode === "results" && attempt && score ? (
          <>
            <SelectField
              label="Previous attempt"
              value={attempt.id}
              onChange={(v) => {
                setSelectedAttempt(v);
                setManualDraft({});
                setFeedback(null);
              }}
              options={related.map((a, i) => ({
                value: a.id,
                label: `Attempt ${related.length - i} · ${formatTimestampInTz(a.date)}`,
              }))}
            />
            <h2 className="my-5">
              {score.obtained} / {score.total} marks · {score.percentage}%{" "}
              {score.pending ? "· Awaiting written marking" : ""}
            </h2>
            {score.results.map((r, i) => (
              <section className="assessment-question" key={r.q.id}>
                <h3>
                  {i + 1}. {r.q.prompt}
                </h3>
                <p>Response: {r.response || "No response"}</p>
                <p className="small">
                  {r.objective
                    ? `Correct answer: ${r.q.answer}`
                    : `Marking guidance: ${r.q.answer || "Use parent judgment"}`}
                </p>
                {r.objective ? (
                  <p>
                    {r.awarded} / {r.q.marks} marks
                  </p>
                ) : (
                  <label className="field-label">
                    Marks for question {i + 1}
                    <input
                      className="filter-input mt-2"
                      type="number"
                      min={0}
                      max={r.q.marks}
                      value={manualDraft[r.q.id] ?? attempt.manual[r.q.id] ?? ""}
                      onChange={(e) =>
                        setManualDraft((m) => ({
                          ...m,
                          [r.q.id]: Math.max(0, Math.min(r.q.marks, +e.target.value || 0)),
                        }))
                      }
                    />
                  </label>
                )}
              </section>
            ))}
            <label className="field-label">
              Parent feedback
              <textarea
                className="filter-input mt-2"
                value={feedback ?? attempt.feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </label>
            <div className="action-row my-5">
              <Button
                onClick={() => {
                  updateAttempt(attempt.id, {
                    manual: { ...attempt.manual, ...manualDraft },
                    feedback: feedback ?? attempt.feedback,
                  });
                  setManualDraft({});
                  toast.success("Marking saved to this attempt for the session");
                }}
              >
                Save marking & feedback
              </Button>
              <Button
                variant="outline"
                onClick={async () => {
                  try {
                    const result = paper(attempt.test);
                    result.title += " — Results";
                    result.activityPages = score.results.map((r) => ({
                      title: "Question result",
                      instruction: `${r.awarded ?? "Pending"} / ${r.q.marks} marks`,
                      kind: "reading",
                      passage: r.q.prompt,
                      prompts: [`Response: ${r.response}`, `Feedback: ${attempt.feedback}`],
                    }));
                    await exportResource(result, "pdf");
                  } catch {
                    toast.error("Unable to download results");
                  }
                }}
              >
                Download results
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const result = paper(attempt.test);
                  result.title += " — Results";
                  result.activityPages = score.results.map((r) => ({
                    title: "Question result",
                    instruction: `${r.awarded ?? "Pending"} / ${r.q.marks} marks`,
                    kind: "reading",
                    passage: r.q.prompt,
                    prompts: [`Response: ${r.response}`, `Feedback: ${attempt.feedback}`],
                  }));
                  printResource(result);
                }}
              >
                Print results
              </Button>
            </div>
          </>
        ) : mode === "results" ? (
          <EmptyState text="No attempts yet. Begin this assessment to record responses." />
        ) : (
          <>
            {renderPaper(item)}
            <div className="action-row my-5">
              <Button asChild>
                <Link to="/assessments/$id/take" params={{ id: item.id }}>
                  Begin new attempt
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/assessments/$id/results" params={{ id: item.id }}>
                  View attempts & results
                </Link>
              </Button>
              <Button variant="outline" onClick={() => download(item)}>
                Download test paper
              </Button>
              <Button variant="outline" onClick={() => download(item, true)}>
                Download answer key
              </Button>
              <Button variant="outline" onClick={() => printResource(paper(item))}>
                Print test paper
              </Button>
              <Button variant="outline" onClick={() => printResource(paper(item, true))}>
                Print answer key
              </Button>
            </div>
          </>
        )}
      </>
    );
  }
  return (
    <>
      <PageHeading
        title="Assessments"
        subtitle={`${child.name} · tests, quizzes and recorded attempts`}
      >
        <Button asChild>
          <Link to="/assessments/create">Create Assessment</Link>
        </Button>
      </PageHeading>
      {heading}
      <h2 className="mb-4">Tests and quizzes</h2>
      {tests.map((t) => (
        <div className="record-row" key={t.id}>
          <div className="grow">
            <h3>{t.title}</h3>
            <p className="small">
              {t.subject} · Ages {t.ageBandId} · {t.questions.reduce((s, q) => s + q.marks, 0)}{" "}
              marks
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/assessments/$id" params={{ id: t.id }}>
              Preview assessment
            </Link>
          </Button>
        </div>
      ))}
      {!tests.length && (
        <EmptyState
          text={
            demoMode
              ? "No tests created in this session yet."
              : `No custom check-ins or quizzes created for ${child.name || "your child"} yet.`
          }
        />
      )}
      {demoMode && (
        <>
          <h2 className="mt-8 mb-4">Sample observations and check-ins</h2>
          <p className="small mb-4">
            Original illustrative demo examples, separate from your recorded tests.
          </p>
          {assessments.map((a) => (
            <div className="record-row" key={a.id}>
              <div className="grow">
                <h3>{a.title}</h3>
                <p className="small">
                  Sample · {a.subject} · {a.type}
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link to="/assessments/$id" params={{ id: a.id }}>
                  View sample
                </Link>
              </Button>
            </div>
          ))}
        </>
      )}
      <h2 className="mt-8 mb-4">Assessment history</h2>
      {attempts.map((a) => {
        const s = scoreAttempt(a);
        return (
          <div className="record-row" key={a.id}>
            <div className="grow">
              <h3>{a.test.title}</h3>
              <p className="small">
                {formatTimestampInTz(a.date)} · {a.test.subject} · {s.obtained}/{s.total} ·{" "}
                {s.percentage}% {s.pending ? "(marking pending)" : ""}
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link
                to="/assessments/$id/results"
                params={{ id: a.testId }}
                onClick={() => setSelectedAttempt(a.id)}
              >
                View results
              </Link>
            </Button>
          </div>
        );
      })}
      {!attempts.length && (
        <p className="small">
          {demoMode
            ? "Recorded attempts will appear here in this session."
            : "Completed assessment attempts will appear here."}
        </p>
      )}
    </>
  );
}
