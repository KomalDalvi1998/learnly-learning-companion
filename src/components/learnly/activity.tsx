import { useState, useEffect } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { Clock, Bookmark, Plus, Play, Pause, ArrowRight, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/learnly/store";
import { activities } from "@/lib/learnly/data";
import { Back, PageHeading, SubjectIcon } from "./shared";
export function ActivityScreen() {
  const { child, saved, toggleSave, addPlan, addHistory } = useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const pieces = path.split("/");
  const activity = activities.find((a) => a.id === pieces[2]);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [notes, setNotes] = useState("");
  const [enjoy, setEnjoy] = useState("Yes");
  const [challenge, setChallenge] = useState("Just right");
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);
  if (!activity)
    return (
      <>
        <Back to="/today" />
        <PageHeading
          title="Activity not found"
          subtitle="Choose another little learning moment from Today."
        />
      </>
    );
  const a = activity;
  const mode = pieces[3];
  return (
    <>
      <Back to="/today" label="Today" />
      <div className="detail-header">
        <SubjectIcon subject={a.subject} />
        <div>
          <span className="eyebrow">
            {a.subject} · {child.stage}
          </span>
          <h1>{a.title}</h1>
          <p className="page-subtitle">{a.description}</p>
        </div>
      </div>
      {mode === "start" ? (
        <div className="detail-body">
          <div className="action-row">
            <Clock size={16} />
            <span>
              {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={running ? "Pause timer" : "Start timer"}
              onClick={() => setRunning((r) => !r)}
            >
              {running ? <Pause /> : <Play />}
            </Button>
            <span className="text-muted-foreground text-xs">
              Around {a.minutes} minutes, at your pace
            </span>
          </div>
          <div className="activity-stage">
            <span className="step-label">
              STEP {step + 1} OF {a.steps.length}
            </span>
            <h2>A little moment together</h2>
            <p>{a.steps[step]}</p>
          </div>
          <label className="field-label">
            Your observations
            <textarea
              className="filter-input h-24! mt-3"
              placeholder="What caught your child’s attention?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
          <div className="form-actions">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
              Previous
            </Button>
            <Button
              onClick={() => {
                if (step < a.steps.length - 1) setStep((s) => s + 1);
                else {
                  setRunning(false);
                  navigate({ to: "/activity/$id/reflection", params: { id: a.id } });
                }
              }}
            >
              {step === a.steps.length - 1 ? "Finish & reflect" : "Next step"}
              <ArrowRight />
            </Button>
          </div>
        </div>
      ) : mode === "reflection" ? (
        <div className="detail-body">
          <PageHeading
            title="A little reflection"
            subtitle={`What did you notice while learning with ${child.name}?`}
          />
          <div className="form-grid">
            <div>
              <label className="field-label">Did your child enjoy it?</label>
              <select
                className="filter-input"
                value={enjoy}
                onChange={(e) => setEnjoy(e.target.value)}
              >
                <option>Yes</option>
                <option>A little</option>
                <option>Not today</option>
              </select>
            </div>
            <div>
              <label className="field-label">How did it feel?</label>
              <select
                className="filter-input"
                value={challenge}
                onChange={(e) => setChallenge(e.target.value)}
              >
                <option>Just right</option>
                <option>Easy</option>
                <option>A little challenging</option>
              </select>
            </div>
            <div className="form-field full">
              <label className="field-label">What did you observe?</label>
              <textarea
                className="filter-input"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="A smile, a new sound, an interesting question..."
              />
            </div>
          </div>
          <div className="form-actions">
            <Button
              onClick={() => {
                addHistory({
                  title: a.title,
                  subject: a.subject,
                  note: `Enjoyment: ${enjoy}. ${challenge}. ${notes}`,
                  type: "Activity",
                });
                navigate({ to: "/progress/history" });
              }}
            >
              Save to learning history
            </Button>
          </div>
        </div>
      ) : (
        <div className="content-grid">
          <div className="detail-body">
            <div className="info-band">
              <div>
                <h3>Why this activity</h3>
                <p>
                  A gentle way to explore {a.skill.toLowerCase()} through connection and shared
                  curiosity.
                </p>
              </div>
            </div>
            <div className="detail-section">
              <h3>Learning goal</h3>
              <p>
                Explore {a.skill.toLowerCase()} with parent support. Follow your child’s interest
                and stop when they need a break.
              </p>
            </div>
            <div className="detail-section">
              <h3>Materials</h3>
              <ul>
                {a.materials.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
            <div className="detail-section">
              <h3>Instructions</h3>
              <ol className="steps-list">
                {a.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
            <div className="info-band">
              <div>
                <h3>Try saying</h3>
                <p>
                  “What can you see? Let’s explore together.” Pause, notice their response, and let
                  them lead.
                </p>
              </div>
            </div>
            <div className="detail-section">
              <h3>What to observe</h3>
              <p>{a.observe}</p>
            </div>
            <div className="detail-section">
              <h3>How to tell if your child understood</h3>
              <p>
                Look for engagement, noticing something new, or trying again. There’s no need for a
                right answer.
              </p>
            </div>
          </div>
          <aside>
            <div className="side-panel">
              <h3>Your learning moment</h3>
              <p className="small mt-4">
                {a.subject}
                <br />
                {a.skill}
                <br />
                {a.minutes} minutes · Flexible
              </p>
              <div className="flex flex-col gap-3 mt-6">
                <Button asChild>
                  <Link to="/activity/$id/start" params={{ id: a.id }}>
                    <Play />
                    Start Activity
                  </Link>
                </Button>
                <Button variant="outline" onClick={() => addPlan(a.id)}>
                  <Plus />
                  Add to Plan
                </Button>
                <Button variant="outline" onClick={() => toggleSave(a.id)}>
                  <Bookmark />
                  {saved.includes(a.id) ? "Saved" : "Save activity"}
                </Button>
                <Button variant="secondary" asChild>
                  <Link to="/ai/teach">
                    <Compass />
                    Teach Me
                  </Link>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
