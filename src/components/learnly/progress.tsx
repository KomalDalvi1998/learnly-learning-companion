import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  CheckCheck,
  BookOpen,
  Sprout,
  Clock,
  ArrowRight,
  Download,
  Printer,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/learnly/store";
import { subjects, milestones } from "@/lib/learnly/data";
import {
  PageHeading,
  Tabs,
  SectionHeading,
  SubjectIcon,
  ProgressBar,
  EmptyState,
  Back,
} from "./shared";
export function ProgressScreen() {
  const { child, history } = useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const tail = path.split("/")[2];
  const [tab, setTab] = useState(tail ? tail.charAt(0).toUpperCase() + tail.slice(1) : "Overview");
  const [query, setQuery] = useState("");
  const [report, setReport] = useState("Weekly Learning Summary");
  const [viewReport, setViewReport] = useState(false);
  const milestoneId = path.split("/")[3];
  const milestone = milestones.find((m) => m.id === milestoneId);
  const filtered = history.filter((h) =>
    (h.title + " " + h.note + " " + h.subject).toLowerCase().includes(query.toLowerCase()),
  );
  function download() {
    const text = `${report}\n${child.name} · ${child.age} · ${child.stage}\n\n${history.map((h) => `${h.date} — ${h.title}\n${h.note}`).join("\n\n")}`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = `${child.name}-learning-summary.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  if (milestoneId)
    return (
      <>
        <Back to="/progress/milestones" />
        <PageHeading
          title={milestone?.title ?? "Explaining a new strategy"}
          subtitle="A little step worth remembering."
        />
        <div className="info-band">
          <Sprout />
          <div>
            <h3>Why it matters</h3>
            <p>This is a meaningful sign of growing engagement and confidence.</p>
          </div>
        </div>
        <div className="detail-section">
          <h3>When observed</h3>
          <p>{milestone?.date ?? "Today"}</p>
        </div>
        <div className="detail-section">
          <h3>Your observation</h3>
          <p>
            {milestone?.description ??
              "Your child explained a thoughtful strategy in their own words."}
          </p>
        </div>
        <div className="detail-section">
          <h3>Next recommended step</h3>
          <p>Make space for another gentle exploration. Repeat what your child enjoys.</p>
        </div>
        <Button asChild>
          <Link
            to="/learn/skill/$skillId"
            params={{ skillId: milestone?.subject.toLowerCase() ?? "math" }}
          >
            Explore related skill <ArrowRight />
          </Link>
        </Button>
      </>
    );
  return (
    <>
      <PageHeading
        title={
          tail === "history"
            ? "Learning History"
            : tail === "reports"
              ? "Learning Reports"
              : "Progress"
        }
        subtitle={`Little discoveries, meaningful growth. A view of ${child.name}'s learning journey.`}
      >
        <Button variant="outline" asChild>
          <Link to="/progress/reports">
            <FileText />
            Learning Reports
          </Link>
        </Button>
      </PageHeading>
      {!["history", "reports"].includes(tail ?? "") && (
        <>
          <div className="stats-grid">
            {[
              {
                label: "Activities completed",
                value: history.filter((h) => h.type === "Activity").length + 21,
                note: "Little moments, growing together",
                Icon: CheckCheck,
              },
              {
                label: "Skills explored",
                value: 31,
                note: "Across six learning domains",
                Icon: BookOpen,
              },
              {
                label: "Milestones",
                value: 8,
                note: "Meaningful steps along the way",
                Icon: Sprout,
              },
              {
                label: "Learning time",
                value: "4h 20m",
                note: "Time spent discovering together",
                Icon: Clock,
              },
            ].map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-top">
                  {s.label}
                  <s.Icon />
                </div>
                <strong>{s.value}</strong>
                <p>{s.note}</p>
              </div>
            ))}
          </div>
          <Tabs
            items={["Overview", "Skills", "Activities", "Milestones", "Subjects", "Growth"]}
            value={tab}
            onChange={setTab}
          />
        </>
      )}
      {tab === "Overview" && (
        <>
          <div className="two-column">
            <div className="chart-section">
              <h3>Learning Activity Trend</h3>
              <p className="section-subtitle">A gentle rhythm over the last seven days.</p>
              <svg
                className="trend-svg"
                viewBox="0 0 550 180"
                role="img"
                aria-label="Example learning activity trend over seven days"
              >
                <path className="chart-grid" d="M20 30H530 M20 80H530 M20 130H530" />
                <path
                  className="chart-area"
                  d="M20 145 L100 105 L180 120 L260 65 L340 85 L420 40 L530 60 L530 160 L20 160Z"
                />
                <path
                  className="chart-line"
                  d="M20 145 L100 105 L180 120 L260 65 L340 85 L420 40 L530 60"
                />
              </svg>
              <div className="chart-labels">
                {days.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>
            <div className="chart-section">
              <h3>Time Spent by Subject</h3>
              {subjects.map((s) => (
                <div className="bar-row" key={s.id}>
                  <span>{s.name}</span>
                  <ProgressBar value={s.progress + 10} />
                  <span>{s.progress}m</span>
                </div>
              ))}
            </div>
          </div>
          <div className="wide-section">
            <SectionHeading title="Recent learning moments">
              <Link to="/progress/history" className="text-link">
                View history <ArrowRight />
              </Link>
            </SectionHeading>
            {filtered.slice(0, 3).map((h) => (
              <HistoryRow key={h.id} item={h} />
            ))}
          </div>
          <div className="info-band mt-7">
            <Sprout />
            <div>
              <h3>A lovely foundation is growing</h3>
              <p>
                Stories, movement, and familiar routines are becoming a natural part of your
                family’s day.
              </p>
            </div>
          </div>
        </>
      )}
      {["Skills", "Subjects"].includes(tab) && (
        <>
          {subjects.map((s) => (
            <div className="record-row" key={s.id}>
              <SubjectIcon subject={s.name} />
              <div className="grow">
                <Link to="/learn/subject/$subjectId" params={{ subjectId: s.id }}>
                  <h3>{tab === "Skills" ? s.next : s.name}</h3>
                </Link>
                <ProgressBar value={s.progress} />
                <p>
                  {s.progress}% explored · {s.skills} skills
                </p>
              </div>
              <span className="status">{s.progress > 40 ? "Growing" : "Exploring"}</span>
            </div>
          ))}
        </>
      )}
      {tab === "Milestones" && (
        <>
          {milestones.map((m) => (
            <div className="record-row" key={m.id}>
              <SubjectIcon subject={m.subject} />
              <Link className="grow" to="/progress/milestones/$id" params={{ id: m.id }}>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
              </Link>
              <span className="status">{m.date}</span>
              <ArrowRight size={15} />
            </div>
          ))}
        </>
      )}
      {["Activities", "History"].includes(tab) && (
        <>
          <input
            className="filter-input mb-5"
            placeholder="Filter by activity, subject, or observation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {filtered.map((h) => (
            <HistoryRow key={h.id} item={h} />
          ))}
          {!filtered.length && <EmptyState />}
        </>
      )}
      {tab === "Growth" && (
        <>
          <div className="info-band">
            <Sprout />
            <div>
              <h3>Growing with curiosity and connection</h3>
              <p>
                Your learning record shows a growing interest in stories, familiar songs, and
                hands-on exploration.
              </p>
            </div>
          </div>
          <SectionHeading title="Learning areas" />
          {subjects.map((s) => (
            <div className="record-row" key={s.id}>
              <SubjectIcon subject={s.name} />
              <div className="grow">
                <h3>{s.name}</h3>
                <p>{s.next}</p>
              </div>
              <span className="status">Growing</span>
            </div>
          ))}
          <Button variant="outline" className="mt-5" asChild>
            <Link to="/progress/history">View long-term learning history</Link>
          </Button>
        </>
      )}
      {tab === "Reports" && (
        <>
          <div className="form-grid">
            <div>
              <label className="field-label">Report type</label>
              <select
                className="filter-input"
                value={report}
                onChange={(e) => setReport(e.target.value)}
              >
                {[
                  "Weekly Learning Summary",
                  "Monthly Progress Report",
                  "Subject Report",
                  "Assessment Report",
                  "Learning Journey Report",
                ].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <Button onClick={() => setViewReport(true)}>Generate demo report</Button>
            </div>
          </div>
          {viewReport && (
            <>
              <div className="action-row mt-6">
                <Button variant="outline" onClick={download}>
                  <Download />
                  Download summary
                </Button>
                <Button variant="outline" onClick={() => window.print()}>
                  <Printer />
                  Print
                </Button>
              </div>
              <div className="document-page">
                <h2>{report}</h2>
                <h3>
                  {child.name} · {child.age}
                </h3>
                <p className="mt-5">
                  Learning stage: {child.stage}
                  <br />A collection of learning moments and observations from your family’s
                  journey.
                </p>
                {history.map((h) => (
                  <div className="detail-section" key={h.id}>
                    <h3>{h.title}</h3>
                    <p>
                      {h.date} · {h.subject}
                      <br />
                      {h.note}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </>
  );
}
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function HistoryRow({
  item,
}: {
  item: { title: string; subject: string; note: string; date: string; type: string };
}) {
  return (
    <div className="record-row">
      <SubjectIcon subject={item.subject} />
      <div className="grow">
        <h3>{item.title}</h3>
        <p>{item.note}</p>
        <p>
          {item.date} · {item.subject}
        </p>
      </div>
      <span className="status">{item.type}</span>
    </div>
  );
}
