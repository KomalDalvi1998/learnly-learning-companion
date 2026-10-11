import {
  CalendarDays,
  ChevronDown,
  Sprout,
  ArrowRight,
  CheckCheck,
  Route,
  FilePlus2,
  Compass,
  Plus,
  BookOpen,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/learnly/store";
import { childActivities, milestones } from "@/lib/learnly/data";
import { ChildAvatar } from "./shell";
import { PageHeading, SectionHeading, ActivityRow } from "./shared";
export function Today() {
  const { child, history, childAge } = useDemo();
  const completed = Math.min(4, history.filter((h) => h.type === "Activity").length + 1);
  return (
    <>
      <PageHeading
        title="Good morning, Komal"
        subtitle={`Here's a simple learning rhythm for ${child.name} today.`}
      >
        <div className="date-label">
          <CalendarDays /> Monday, 14 September <ChevronDown size={12} />
        </div>
      </PageHeading>
      <div className="child-summary">
        <ChildAvatar />
        <div className="child-identity">
          <h2>{child.name}</h2>
          <p>{child.age}</p>
          <span className="stage-pill">
            <Sprout />
            {child.stage === "Explore" ? "Early Exploration" : child.stage}
          </span>
        </div>
        <div className="summary-divider" />
        <div className="summary-detail">
          <span className="eyebrow">Interests</span>
          <div className="chip-list">
            {child.interests.map((i) => (
              <span className="chip" key={i}>
                {i}
              </span>
            ))}
          </div>
        </div>
        <div className="summary-divider" />
        <div className="summary-detail">
          <span className="eyebrow">Languages</span>
          <p>{child.languages.join(" · ")}</p>
        </div>
        <div className="summary-divider" />
        <div className="summary-detail focus-detail">
          <span className="eyebrow">Current focus</span>
          <p>{child.stage === "Explore" ? "Listening & movement" : "Reading & reasoning"}</p>
        </div>
        <Button variant="outline" size="sm" className="profile-summary-button" asChild>
          <Link to="/child-profile">
            View Profile <ArrowRight size={12} />
          </Link>
        </Button>
      </div>
      <div className="content-grid">
        <section>
          <SectionHeading title="Today's Learning">
            <span className="text-xs text-muted-foreground">
              {childActivities(child).length} gentle ideas
            </span>
          </SectionHeading>
          <p className="section-subtitle">
            Choose what fits today. These are gentle suggestions based on {child.name}'s age and
            interests.
          </p>
          {childAge < 12 && (
            <div className="info-band mt-5">
              <div>
                <h3>Learning starts at 1 year</h3>
                <p>
                  {child.name} is {child.age}. You can preview caregiver-supported materials for 1–2
                  years without assigning them.
                </p>
                <Link className="text-link mt-3" to="/library">
                  Preview the first age collection <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}
          <div className="activity-list">
            {childActivities(child).map((a) => (
              <ActivityRow key={a.id} activity={a} />
            ))}
          </div>
          <div className="quick-actions">
            <SectionHeading title="Quick Actions" />
            <div className="quick-grid">
              <Link to="/plan" className="quick-action">
                <CalendarDays />
                Plan This Week
              </Link>
              <Link to="/library/create" className="quick-action">
                <FilePlus2 />
                Create a Worksheet
              </Link>
              <Link to="/ai" className="quick-action">
                <Compass />
                Ask AI for Ideas
              </Link>
              <Link to="/learning-path" className="quick-action">
                <Route />
                View Learning Path
              </Link>
            </div>
          </div>
        </section>
        <aside className="side-column">
          <div className="side-panel">
            <h3>Today's Progress</h3>
            <p className="small">Little moments make a difference.</p>
            <div className="progress-ring">
              <svg viewBox="0 0 110 110">
                <circle cx="55" cy="55" r="47" className="ring-track" />
                <circle
                  cx="55"
                  cy="55"
                  r="47"
                  className="ring-value"
                  strokeDasharray={`${(completed / 4) * 295} 295`}
                />
              </svg>
              <div className="ring-center">
                <strong>
                  {completed}
                  <span className="text-lg"> / 4</span>
                </strong>
                <span>learning moments</span>
              </div>
            </div>
            <p className="progress-caption">A lovely day of little discoveries.</p>
            <div className="encouragement">
              <CheckCheck />
              Every little moment counts.
            </div>
          </div>
          <div className="side-panel">
            <h3>Recent Growth</h3>
            <p className="small">Small steps, meaningful progress.</p>
            {(child.id === "anvi"
              ? milestones.slice(0, 2)
              : [
                  {
                    id: "reasoning",
                    title: "Explaining a new strategy",
                    date: "Today",
                    subject: "Math",
                  },
                ]
            ).map((m) => (
              <Link
                to="/progress/milestones/$id"
                params={{ id: m.id }}
                key={m.id}
                className="growth-item"
              >
                <span className="icon-tile">
                  <Sprout />
                </span>
                <div>
                  <h4>{m.title}</h4>
                  <p>
                    {m.date} · {m.subject}
                  </p>
                </div>
              </Link>
            ))}
            <Link className="text-link mt-5" to="/progress">
              View all progress <ArrowRight />
            </Link>
          </div>
          <div className="side-panel">
            <h3>Up Next</h3>
            <p className="small">A little inspiration for tomorrow.</p>
            <div className="up-next">
              <span className="eyebrow">TOMORROW’S LITTLE MOMENT</span>
              <h4>
                {child.stage === "Explore"
                  ? "A song & a little movement"
                  : "A story & a new question"}
              </h4>
              <p>{child.stage === "Explore" ? "Language · 10 min" : "Language · 20 min"}</p>
            </div>
            <Link className="text-link mt-4" to="/plan">
              See your weekly plan <ArrowRight />
            </Link>
          </div>
          <div className="side-panel">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={17} />
              <h3 className="mb-0!">Your pace is the right pace.</h3>
            </div>
            <p className="small">
              Some days are full of discovery. Others are for simply being together. Both matter.
            </p>
            <Link to="/ai" className="text-link mt-4">
              Find a little inspiration <Plus />
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
