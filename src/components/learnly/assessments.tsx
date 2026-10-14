import { AssessmentWorkspace } from "./assessment-workspace";
import { useState } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { ClipboardCheck, Plus, ArrowRight, BookOpen, Sprout, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useDemo } from "@/lib/learnly/store";
import { assessments, subjects } from "@/lib/learnly/data";
import { PageHeading, Tabs, SubjectIcon, ProgressBar, Back } from "./shared";
export function AssessmentsScreen() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { tests } = useDemo();
  const id = path.split("/")[2];
  const legacy =
    id &&
    id !== "create" &&
    !tests.some((t) => t.id === id) &&
    assessments.some((a) => a.id === id);
  return legacy ? <LegacyAssessmentScreen /> : <AssessmentWorkspace />;
}
export function LegacyAssessmentScreen() {
  const { child, addHistory, exploreAgeBand } = useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const nav = useNavigate();
  const pieces = path.split("/");
  const id = pieces[2];
  const mode = pieces[3];
  const [tab, setTab] = useState("Overview");
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Language");
  const [type, setType] = useState(child.stage === "Explore" ? "Observation" : "Quiz");
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [reason, setReason] = useState(
    "One possible reason is that written instructions are taking more attention than the number concept itself.",
  );
  const [confirmed, setConfirmed] = useState("");
  const [question, setQuestion] = useState("What did your child notice during the activity?");
  const item = assessments.find((a) => a.id === id) ?? {
    id: id ?? "new",
    title: title || "Your learning check-in",
    subject,
    type,
    status: "Upcoming",
    date: "Today",
    score: null,
  };
  const early = ["1-2", "2-3", "3-5"].includes(exploreAgeBand);
  if (id === "create")
    return (
      <>
        <Back to="/assessments" />
        <PageHeading
          title="Create an Assessment"
          subtitle="A gentle way to understand what’s growing — not a judgment."
        />
        <div className="detail-body">
          <div className="form-grid">
            <div>
              <label className="field-label">Title</label>
              <input
                className="filter-input"
                placeholder="e.g. Listening during story time"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label">Assessment type</label>
              <select
                className="filter-input"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                {[
                  "Observation",
                  "Practical assessment",
                  "Quiz",
                  "Test",
                  "Oral assessment",
                  "Project",
                  "Parent-created assessment",
                ].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Subject</label>
              <select
                className="filter-input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {subjects.map((s) => (
                  <option key={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Child</label>
              <input readOnly value={`${child.name} · ${child.age}`} className="filter-input" />
            </div>
            <div className="form-field full">
              <label className="field-label">Question or observation prompt</label>
              <textarea
                className="filter-input"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>
          </div>
          {early && (
            <div className="info-band mt-6">
              <Sprout />
              <p>
                For early exploration, parent observations and practical play are more suitable than
                scored quizzes.
              </p>
            </div>
          )}
          <div className="form-actions">
            <Button
              disabled={!title.trim()}
              onClick={() => {
                addHistory({
                  title,
                  subject,
                  note: `${type} created: ${question}`,
                  type: "Assessment",
                });
                toast.success("Assessment saved for this visit");
                nav({
                  to: "/assessments/$id/take",
                  params: { id: type === "Quiz" ? "math-check-in" : "listening-observation" },
                });
              }}
            >
              Create & begin
            </Button>
          </div>
        </div>
      </>
    );
  if (id)
    return (
      <>
        <Back to="/assessments" />
        <PageHeading
          title={item.title}
          subtitle={`${item.subject} · ${item.type} · ${child.name}`}
        />
        {mode === "take" ? (
          <>
            <div className="info-band">
              <ClipboardCheck />
              <div>
                <h3>
                  {item.type === "Quiz" ? "A short check-in" : "Observe, notice, and reflect"}
                </h3>
                <p>Take your time. This helps you choose what to explore next.</p>
              </div>
            </div>
            {(item.type === "Quiz"
              ? [
                  "What is 8 + 5?",
                  "There are 12 apples. We use 4. How many are left?",
                  "Explain a way to check your answer.",
                ]
              : [
                  "How did your child respond to a familiar voice?",
                  "What caught your child’s attention?",
                  "What would you like to try again?",
                ]
            ).map((q, i) => (
              <div className="assessment-question" key={q}>
                <h3>
                  {i + 1}. {q}
                </h3>
                <textarea
                  className="filter-input h-20! mt-4"
                  placeholder="Your answer or observation..."
                  value={answers[i] ?? ""}
                  onChange={(e) => setAnswers((a) => ({ ...a, [i]: e.target.value }))}
                />
              </div>
            ))}
            <Button
              disabled={!Object.values(answers).some((v) => v.trim())}
              onClick={() => {
                addHistory({
                  title: item.title,
                  subject: item.subject,
                  note: Object.values(answers).join(" · "),
                  type: "Assessment",
                });
                nav({ to: "/assessments/$id/results", params: { id: item.id } });
              }}
            >
              Save & view results
            </Button>
          </>
        ) : mode === "analysis" ? (
          <>
            <div className="info-band">
              <BookOpen />
              <div>
                <h3>Learning analysis · illustrative demo</h3>
                <p>Educational observations, not a medical or developmental diagnosis.</p>
              </div>
            </div>
            <h2>Possible reason</h2>
            <textarea
              className="filter-input h-28! mt-4"
              aria-label="Possible reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            <p className="page-subtitle">
              This may suggest a different explanation or question format could help. Would you like
              to confirm this?
            </p>
            <div className="action-row mt-5">
              <Button
                onClick={() => {
                  setConfirmed("Confirmed");
                  addHistory({
                    title: "Learning analysis confirmed",
                    subject: item.subject,
                    note: reason,
                    type: "Observation",
                  });
                }}
              >
                <Check />
                Confirm
              </Button>
              <Button variant="outline" onClick={() => setConfirmed("Rejected")}>
                <X />
                Reject
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setConfirmed("Edited and saved");
                  addHistory({
                    title: "Learning analysis edited",
                    subject: item.subject,
                    note: reason,
                    type: "Observation",
                  });
                }}
              >
                Save edited reason
              </Button>
              {confirmed && <span className="status">{confirmed}</span>}
            </div>
            <div className="wide-section">
              <h2>A few ways to reinforce learning</h2>
              <div className="record-row">
                <SubjectIcon subject={item.subject} />
                <div className="grow">
                  <h3>Try a hands-on explanation</h3>
                  <p>Use familiar objects before returning to written questions.</p>
                </div>
                <Button variant="outline" asChild>
                  <Link to="/assessments/$id/reinforcement" params={{ id: item.id }}>
                    Explore plan
                  </Link>
                </Button>
              </div>
            </div>
          </>
        ) : mode === "reinforcement" ? (
          <>
            <PageHeading
              title="A gentler way to practice"
              subtitle="Try, notice, adjust, and return when your child feels ready."
            />
            {[
              "Use real objects to explain the idea",
              "Practice through a familiar everyday activity",
              "Try a different question format",
              "Reassess with a small, encouraging check-in",
            ].map((s, i) => (
              <div className="record-row" key={s}>
                <span className="stage-number">{i + 1}</span>
                <div className="grow">
                  <h3>{s}</h3>
                  <p>Keep practice short and follow your child’s interest.</p>
                </div>
              </div>
            ))}
            <div className="action-row mt-6">
              <Button asChild>
                <Link to="/library/create">Create practice worksheet</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/assessments/$id/take" params={{ id: item.id }}>
                  Mini reassessment
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/ai/teach">Alternative explanation</Link>
              </Button>
            </div>
          </>
        ) : mode === "results" ? (
          <>
            <div className="info-band">
              <Sprout />
              <div>
                <h3>
                  {item.score !== null
                    ? "Example score and learning analysis"
                    : "Observation saved — a valuable learning moment"}
                </h3>
                <p>
                  {item.score !== null
                    ? "This sample result illustrates how marks and learning information sit together."
                    : "Look for engagement and growing curiosity, not a numerical score."}
                </p>
              </div>
            </div>
            {item.score !== null && (
              <div className="score-large">
                16 / 20 <span className="text-xl">80% · sample</span>
              </div>
            )}
            {(item.score !== null
              ? [
                  ["Addition", "Strong"],
                  ["Written subtraction", "Needs reinforcement"],
                  ["Word problems", "Developing"],
                ]
              : [
                  ["Listening to familiar sounds", "Growing"],
                  ["Shared attention", "Exploring"],
                  ["Responding through gestures", "Practicing"],
                ]
            ).map(([s, status]) => (
              <div className="record-row" key={s}>
                <BookOpen size={20} />
                <h3 className="grow">{s}</h3>
                <span className="status">{status}</span>
              </div>
            ))}
            <Button className="mt-6" asChild>
              <Link to="/assessments/$id/analysis" params={{ id: item.id }}>
                Explore learning analysis <ArrowRight />
              </Link>
            </Button>
          </>
        ) : (
          <>
            <div className="info-band">
              <ClipboardCheck />
              <div>
                <h3>{item.type}</h3>
                <p>
                  {item.type === "Quiz"
                    ? "A short number skills check-in for structured learners."
                    : "A parent-led observation of learning during everyday play."}
                </p>
              </div>
            </div>
            <div className="action-row">
              <Button asChild>
                <Link to="/assessments/$id/take" params={{ id: item.id }}>
                  Begin assessment
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/assessments/$id/results" params={{ id: item.id }}>
                  View example results
                </Link>
              </Button>
            </div>
          </>
        )}
      </>
    );
  return (
    <>
      <PageHeading
        title="Assessments"
        subtitle="Information, not judgment. Understand what’s growing and what might help next."
      >
        <Button asChild>
          <Link to="/assessments/create">
            <Plus />
            Create Assessment
          </Link>
        </Button>
      </PageHeading>
      <div className="stats-grid">
        {[
          ["Completed", "6"],
          ["Average score", early ? "Not scored" : "80%"],
          ["Subjects assessed", "3"],
          ["Milestones", "8"],
        ].map(([l, v]) => (
          <div className="stat-card" key={l}>
            <div className="stat-top">
              {l}
              <ClipboardCheck />
            </div>
            <strong>{v}</strong>
            <p>{early ? "Parent-led observations" : "Meaningful learning check-ins"}</p>
          </div>
        ))}
      </div>
      <Tabs
        items={["Overview", "Subject Assessments", "Upcoming", "History"]}
        value={tab}
        onChange={setTab}
      />
      {tab === "Subject Assessments" ? (
        subjects.map((s) => (
          <div className="record-row" key={s.id}>
            <SubjectIcon subject={s.name} />
            <div className="grow">
              <h3>{s.name}</h3>
              <ProgressBar value={s.progress} />
              <p>Exploring and practicing</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/assessments/create">New check-in</Link>
            </Button>
          </div>
        ))
      ) : (
        <div className="item-grid">
          {assessments
            .filter(
              (a) =>
                (!early || a.type !== "Quiz") &&
                (tab === "Upcoming"
                  ? a.status === "Upcoming"
                  : tab === "History"
                    ? a.status === "Completed"
                    : true),
            )
            .map((a) => (
              <Link
                to="/assessments/$id"
                params={{ id: a.id }}
                key={a.id}
                className="assessment-card"
              >
                <SubjectIcon subject={a.subject} />
                <h3 className="mt-5">{a.title}</h3>
                <p className="page-subtitle">
                  {a.subject} · {a.type}
                </p>
                <div className="flex justify-between items-center mt-5">
                  <span className="status">{a.status}</span>
                  <ArrowRight size={15} />
                </div>
              </Link>
            ))}
        </div>
      )}
      <div className="info-band mt-7">
        <Sprout />
        <div>
          <h3>Learn → Practice → Notice → Try another way</h3>
          <p>
            Assessment is a starting point for support. The parent always decides what happens next.
          </p>
        </div>
      </div>
    </>
  );
}
