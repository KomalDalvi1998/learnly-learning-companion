import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Search, ArrowRight, Sprout, Check, BookOpen, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/learnly/store";
import { ageBands, bandById } from "@/lib/learnly/ages";
import { stages } from "@/lib/learnly/config";
import { subjects, activities, childActivities } from "@/lib/learnly/data";
import {
  PageHeading,
  Tabs,
  SubjectCards,
  SectionHeading,
  ProgressBar,
  SubjectIcon,
  ActivityRow,
  Back,
} from "./shared";
export function Learn() {
  const { child, exploreAgeBand, printables } = useDemo();
  const [tab, setTab] = useState("All Subjects");
  const [query, setQuery] = useState("");
  return (
    <>
      <PageHeading
        title="Learn"
        subtitle={`Explore subjects, learning paths, and skills to build ${child.name}'s learning journey.`}
      />
      <Tabs
        items={["All Subjects", ...subjects.map((s) => s.name)]}
        value={tab}
        onChange={setTab}
      />
      <div className="search-field">
        <Search />
        <input
          className="filter-input"
          placeholder="Search subjects or skills..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <SubjectCards filter={tab} query={query} />
      <div className="wide-section">
        <SectionHeading title="A learning path, at your pace">
          <Link to="/learning-path" className="text-link">
            View learning path <ArrowRight />
          </Link>
        </SectionHeading>
        <div className="info-band mt-5">
          <Sprout size={30} />
          <div className="grow">
            <h3>
              {child.stage === "Explore" ? "Stage 1: Explore" : `Your ${child.stage} journey`}
            </h3>
            <p>
              {child.stage === "Explore"
                ? "Play, connect, and discover. Everyday moments are the beginning of lifelong learning."
                : "Deepen understanding, make connections, and explore new ideas with confidence."}
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/learning-path">
              Explore <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
      <div className="wide-section">
        <SectionHeading title={`Ideas for ${bandById(exploreAgeBand).label}`} />
        <div className="activity-list mt-5">
          {childActivities(child)
            .slice(0, 2)
            .map((a) => (
              <ActivityRow key={a.id} activity={a} />
            ))}
        </div>
      </div>
      <div className="wide-section">
        <SectionHeading title="Featured Learning Collections" />
        <div className="item-grid mt-5">
          {["Everyday discoveries", "Stories & songs", "Learning through play"].map((name, i) => (
            <Link
              to="/learn/collection/$collectionId"
              params={{ collectionId: ["discovery", "stories", "play"][i] ?? "discovery" }}
              key={name}
              className="subject-card"
            >
              <SubjectIcon subject={["Science", "Language", "Creativity"][i] ?? "Science"} />
              <h3>{name}</h3>
              <p>A thoughtful collection of little learning moments.</p>
              <span className="text-link mt-5">
                Explore collection <ArrowRight />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
export function LearningPath() {
  const { child, exploreAgeBand, setExploreAgeBand, printables, history, plan, demoMode } = useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const segment = path.split("/").at(-1);
  const stage = stages.find((s) => s.toLowerCase() === segment) ?? bandById(exploreAgeBand).stage;
  const completedCount =
    history.filter((h) => h.type === "Activity").length +
    plan.filter((p) => p.status === "Completed").length;
  const totalDomainSkills = subjects.reduce((acc, s) => acc + s.skills, 0);
  const realStagePct = Math.min(100, Math.round((completedCount / Math.max(1, totalDomainSkills)) * 100));
  const stagePct = demoMode ? 36 : realStagePct;
  return (
    <>
      <PageHeading
        title="Learning Path"
        subtitle={`A flexible journey of discovery, built around ${child.name}.`}
      />
      <div className="stage-stepper">
        {ageBands.map((b, i) => (
          <Link
            key={b.id}
            to="/learning-path/stage/$stageId"
            params={{ stageId: b.stage.toLowerCase() }}
            onClick={() => setExploreAgeBand(b.id)}
            className={`stage-step ${b.id === exploreAgeBand ? "current" : ""}`}
          >
            <span className="stage-number">{i + 1}</span>
            {b.label}
            <span className="stage-line" />
          </Link>
        ))}
      </div>
      <div className="content-grid">
        <div>
          <div className="info-band">
            <Sprout size={30} />
            <div>
              <h3>
                Stage {stages.indexOf(stage) + 1}: {stage}
              </h3>
              <p>
                {stage === "Explore"
                  ? "A foundation of curiosity, connection, and everyday play. Explore at your child’s own pace."
                  : "Grow understanding through connected skills, real-life activities, and meaningful practice."}
              </p>
            </div>
          </div>
          <SectionHeading title="Learning domains" />
          <div className="activity-list mt-5">
            {subjects.map((s) => {
              const domainRecorded = history.filter((h) => h.subject === s.name).length;
              const pct = demoMode
                ? s.progress
                : Math.min(100, Math.round((domainRecorded / s.skills) * 100));
              const exploredSkills = demoMode
                ? Math.round((s.skills * s.progress) / 100)
                : Math.min(s.skills, domainRecorded);
              return (
                <div className="activity-row" key={s.id}>
                  <SubjectIcon subject={s.name} />
                  <div className="activity-copy">
                    <Link to="/learn/subject/$subjectId" params={{ subjectId: s.id }}>
                      <h3>{s.name}</h3>
                    </Link>
                    <p>
                      Next:{" "}
                      {printables.find((r) => r.ageBandId === exploreAgeBand && r.subject === s.name)
                        ?.skill ?? "Explore and apply"}
                    </p>
                    <ProgressBar value={pct} />
                    <span className="progress-meta">
                      {exploredSkills} of {s.skills} skills explored
                    </span>
                  </div>
                  <Button variant="ghost" size="icon" aria-label={`View ${s.name} skill`} asChild>
                    <Link to="/learning-path/skill/$skillId" params={{ skillId: s.id }}>
                      <ArrowRight />
                    </Link>
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
        <aside>
          <div className="side-panel">
            <h3>{stage !== child.stage ? "Future stage preview" : "Stage Progress"}</h3>
            <div className="score-large">
              {stagePct}
              <span className="text-xl">%</span>
            </div>
            <ProgressBar value={stagePct} />
            <p className="small mt-4">
              {demoMode
                ? "Illustrative stage overview. Previewing never completes skills or changes your learning path."
                : `${completedCount} completed activities recorded for ${child.name}. Previewing other stages never alters your records.`}
            </p>
          </div>
          <div className="side-panel">
            <h3>Key Milestones</h3>
            <p className="small mt-4">
              {printables
                .filter((r) => r.ageBandId === exploreAgeBand)
                .slice(0, 3)
                .map((r) => (
                  <span className="block" key={r.id}>
                    {r.skill}
                  </span>
                ))}
            </p>
            <Link to="/progress/milestones" className="text-link mt-4">
              View milestones <ArrowRight />
            </Link>
          </div>
          <div className="side-panel">
            <h3>{child.name}'s Interests</h3>
            <div className="chip-list mt-4">
              {child.interests.map((i) => (
                <span key={i} className="chip">
                  {i}
                </span>
              ))}
            </div>
          </div>
          <Button variant="outline" className="w-full" asChild>
            <Link to="/learn">
              View all skills <ArrowRight />
            </Link>
          </Button>
        </aside>
      </div>
    </>
  );
}
export function LearningDetail() {
  const { child, addHistory } = useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const id = path.split("/").at(-1) ?? "language";
  const subject = subjects.find((s) => s.id === id) ?? subjects[0];
  const collection = path.includes("collection");
  const skill = path.includes("/skill/");
  const related = childActivities(child).filter((a) => a.subject === subject.name);
  const [status, setStatus] = useState("Exploring");
  return (
    <>
      <Back />
      <PageHeading
        title={collection ? "Everyday Learning Collection" : skill ? subject.next : subject.name}
        subtitle={
          collection
            ? "Thoughtful moments of learning, collected for your family."
            : subject.description
        }
      >
        <Button variant="outline" asChild>
          <Link to="/ai">
            <Compass />
            Ask Co-Pilot
          </Link>
        </Button>
      </PageHeading>
      <Tabs
        items={["Overview", "Skills", "Activities", "Resources", "Assessments", "Progress"]}
        value={status === "Exploring" ? "Overview" : status}
        onChange={setStatus}
      />
      <div className="content-grid">
        <div>
          {["Overview", "Exploring"].includes(status) && (
            <>
              <div className="info-band">
                <SubjectIcon subject={subject.name} />
                <div>
                  <h3>
                    {skill
                      ? "Why this skill matters"
                      : `Growing through ${subject.name.toLowerCase()}`}
                  </h3>
                  <p>
                    {skill
                      ? "This builds a foundation for confident learning. Look for interest and engagement rather than a perfect response."
                      : `${child.name} can discover new ideas through familiar, parent-led moments. Keep it playful, flexible, and connected to everyday life.`}
                  </p>
                </div>
              </div>
              <SectionHeading title={skill ? "Related skills" : "Current skills"} />
              {[subject.next, "Exploring through play", "Making familiar connections"].map(
                (s, i) => (
                  <div className="record-row" key={s}>
                    <span className="icon-tile">
                      <Check size={18} />
                    </span>
                    <div className="grow">
                      <Link to="/learn/skill/$skillId" params={{ skillId: subject.id }}>
                        <h3>{s}</h3>
                      </Link>
                      <p>{i === 0 ? "Exploring" : i === 1 ? "Practicing" : "Upcoming"}</p>
                    </div>
                    <ArrowRight size={15} />
                  </div>
                ),
              )}
            </>
          )}
          {status === "Skills" && (
            <>
              {[subject.next, "Making connections", "Growing independence"].map((s) => (
                <div className="record-row" key={s}>
                  <BookOpen size={20} />
                  <Link
                    to="/learn/skill/$skillId"
                    params={{ skillId: subject.id }}
                    className="grow"
                  >
                    <h3>{s}</h3>
                    <p>Explore activities and record an observation.</p>
                  </Link>
                  <ArrowRight size={16} />
                </div>
              ))}
            </>
          )}
          {(["Overview", "Exploring", "Activities"].includes(status) || collection) && (
            <div className="wide-section">
              <SectionHeading title="Recommended activities" />
              <div className="activity-list mt-5">
                {(collection
                  ? childActivities(child)
                  : related.length
                    ? related
                    : activities.filter((a) => a.subject === subject.name)
                ).map((a) => (
                  <ActivityRow key={a.id} activity={a} />
                ))}
              </div>
            </div>
          )}
          {status === "Resources" && (
            <div className="info-band">
              <BookOpen />
              <div className="grow">
                <h3>Resources for {subject.name}</h3>
                <p>Stories, activity sheets, and printable learning materials.</p>
              </div>
              <Button asChild>
                <Link to="/library">Browse Library</Link>
              </Button>
            </div>
          )}
          {status === "Assessments" && (
            <div className="info-band">
              <div className="grow">
                <h3>A gentle learning check-in</h3>
                <p>Understand what’s growing and where another approach may help.</p>
              </div>
              <Button asChild>
                <Link to="/assessments/create">Create assessment</Link>
              </Button>
            </div>
          )}
          {status === "Progress" && (
            <>
              <h2>Your progress in {subject.name}</h2>
              <ProgressBar value={subject.progress} />
              <p className="page-subtitle">
                {subject.progress}% explored — learning is a journey, not a race.
              </p>
              <Button className="mt-5" variant="outline" asChild>
                <Link to="/progress/history">Learning history</Link>
              </Button>
            </>
          )}
        </div>
        <aside>
          <div className="side-panel">
            <h3>Learning progress</h3>
            <ProgressBar value={subject.progress} />
            <p className="small mt-4">{subject.progress}% of current skills explored</p>
          </div>
          <div className="side-panel">
            <h3>Next little steps</h3>
            <div className="flex flex-col gap-3 mt-4">
              <Button variant="outline" asChild>
                <Link to="/library/create">Create worksheet</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/assessments/create">Create assessment</Link>
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  addHistory({
                    title: subject.next,
                    subject: subject.name,
                    note: "Parent observed growing engagement with this skill.",
                    type: "Observation",
                  })
                }
              >
                Mark observation
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
