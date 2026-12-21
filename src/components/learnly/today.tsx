import { useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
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
import { activities, childActivities, milestones } from "@/lib/learnly/data";
import {
  addDays,
  dayIndexInWeek,
  formatDisplayDate,
  formatShortDate,
  startOfWeekIso,
  timeGreeting,
  todayIsoDate,
} from "@/lib/learnly/dates";
import { ChildAvatar } from "./shell";
import { PageHeading, SectionHeading, ActivityRow } from "./shared";

export function Today() {
  const { child, history, plan, updatePlan, addHistory, childAge, parentName, demoMode, printables } =
    useDemo();
  const runtimeToday = todayIsoDate();
  const [selectedDate, setSelectedDate] = useState(runtimeToday);
  const currentWeekStart = startOfWeekIso(runtimeToday);

  const datePlanItems = plan.filter((item) => {
    const itemDate =
      item.plannedDate ?? addDays(currentWeekStart, Math.max(0, Math.min(6, item.day)));
    return itemDate === selectedDate;
  });

  const tomorrowIso = addDays(selectedDate, 1);
  const tomorrowPlan = plan.filter((item) => {
    const itemDate =
      item.plannedDate ?? addDays(currentWeekStart, Math.max(0, Math.min(6, item.day)));
    return itemDate === tomorrowIso;
  });

  const dayHistoryActivities = history.filter(
    (h) => h.type === "Activity" && h.date === selectedDate,
  );
  const dayCompletedPlan = datePlanItems.filter((p) => p.status === "Completed");
  const completedCount = dayHistoryActivities.length + dayCompletedPlan.length;
  const targetCount = Math.max(datePlanItems.length, 4);
  const ringCompleted = Math.min(targetCount, completedCount);

  const plannedEntries = datePlanItems.map((item) => {
    const act = activities.find((a) => a.id === item.activityId);
    const printable = printables.find((r) => r.id === item.activityId);
    return {
      item,
      activity: act ?? null,
      printable: printable ?? null,
      title: item.title ?? act?.title ?? printable?.title ?? "Planned learning activity",
      subject: item.subject ?? act?.subject ?? printable?.subject ?? "Learning",
      description:
        item.description ??
        act?.description ??
        printable?.description ??
        (item.note || "Scheduled in your weekly plan."),
      minutes: item.minutes ?? act?.minutes ?? 15,
    };
  });
  const fallbackSuggestions = childActivities(child);

  const nextTomorrowItem = tomorrowPlan[0];
  const nextTomorrowTitle = nextTomorrowItem
    ? (nextTomorrowItem.title ??
      activities.find((a) => a.id === nextTomorrowItem.activityId)?.title ??
      printables.find((r) => r.id === nextTomorrowItem.activityId)?.title ??
      "Planned activity")
    : null;
  const nextTomorrowMeta = nextTomorrowItem
    ? (() => {
        const act = activities.find((a) => a.id === nextTomorrowItem.activityId);
        const res = printables.find((r) => r.id === nextTomorrowItem.activityId);
        if (act) return `${act.subject} · ${nextTomorrowItem.minutes ?? act.minutes} min`;
        if (res) return `${res.subject} · ${res.type}`;
        return `${nextTomorrowItem.subject ?? "Learning"} · ${nextTomorrowItem.minutes ?? 15} min`;
      })()
    : null;

  const recentGrowth = demoMode
    ? child.id === "anvi"
      ? milestones.slice(0, 2)
      : [
          {
            id: "reasoning",
            title: "Explaining a new strategy",
            date: formatShortDate(runtimeToday),
            subject: "Math",
          },
        ]
    : history.filter((h) => h.date <= selectedDate).slice(0, 3);

  return (
    <>
      <PageHeading
        title={`${timeGreeting()}, ${parentName}`}
        subtitle={`Here's a simple learning rhythm for ${child.name || "your child"} on ${formatShortDate(selectedDate)}.`}
      >
        <div className="action-row">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous day"
            onClick={() => setSelectedDate((d) => addDays(d, -1))}
          >
            <ChevronLeft size={14} />
          </Button>
          <label className="date-label cursor-pointer" title="Choose a date">
            <CalendarDays />
            <span>{formatDisplayDate(selectedDate)}</span>
            <input
              type="date"
              aria-label="Selected dashboard date"
              className="sr-only"
              value={selectedDate}
              onChange={(e) => {
                if (e.target.value) setSelectedDate(e.target.value);
              }}
            />
          </label>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next day"
            onClick={() => setSelectedDate((d) => addDays(d, 1))}
          >
            <ChevronRight size={14} />
          </Button>
          {selectedDate !== runtimeToday && (
            <Button variant="ghost" size="sm" onClick={() => setSelectedDate(runtimeToday)}>
              Today
            </Button>
          )}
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
          <p>
            {child.learningProfile?.learningAreas?.slice(0, 2).join(" & ") ||
              (child.stage === "Explore" ? "Listening & movement" : "Reading & reasoning")}
          </p>
        </div>
        <Button variant="outline" size="sm" className="profile-summary-button" asChild>
          <Link to="/child-profile">
            View Profile <ArrowRight size={12} />
          </Link>
        </Button>
      </div>
      <div className="content-grid">
        <section>
          <SectionHeading
            title={
              selectedDate === runtimeToday
                ? "Today's Learning"
                : `Learning for ${formatShortDate(selectedDate)}`
            }
          >
            <span className="text-xs text-muted-foreground">
              {plannedEntries.length
                ? `${plannedEntries.length} planned`
                : `${fallbackSuggestions.length} age-matched ideas`}
            </span>
          </SectionHeading>
          <p className="section-subtitle">
            {plannedEntries.length
              ? `Planned activities for ${child.name || "your child"} on ${formatShortDate(selectedDate)}.`
              : `No activities scheduled yet for ${formatShortDate(selectedDate)}. Choose a gentle suggestion or build a weekly plan.`}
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
            {plannedEntries.length
              ? plannedEntries.map((entry) => (
                  <div className="activity-row" key={entry.item.id}>
                    <div className="activity-copy">
                      <div className="category">
                        {entry.subject} · {entry.item.status}
                      </div>
                      {entry.activity ? (
                        <Link to="/activity/$id" params={{ id: entry.activity.id }}>
                          <h3>{entry.title}</h3>
                        </Link>
                      ) : entry.printable ? (
                        <Link to="/library/resource/$id" params={{ id: entry.printable.id }}>
                          <h3>{entry.title}</h3>
                        </Link>
                      ) : (
                        <Link to="/plan/activity/$id" params={{ id: entry.item.id }}>
                          <h3>{entry.title}</h3>
                        </Link>
                      )}
                      <p>{entry.description}</p>
                    </div>
                    <span className="duration">{entry.minutes} min</span>
                    <div className="activity-actions">
                      {entry.item.status !== "Completed" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            updatePlan(entry.item.id, { status: "Completed" });
                            addHistory({
                              title: entry.title,
                              subject: entry.subject,
                              note: entry.item.note || "Completed from Today's plan.",
                              type: "Activity",
                              date: selectedDate,
                              durationMinutes: entry.minutes,
                            });
                          }}
                        >
                          Complete
                        </Button>
                      )}
                      {entry.item.status === "Planned" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updatePlan(entry.item.id, { status: "Skipped" })}
                        >
                          Skip
                        </Button>
                      )}
                    </div>
                  </div>
                ))
              : fallbackSuggestions.map((a) => <ActivityRow key={a.id} activity={a} />)}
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
            <h3>
              {selectedDate === runtimeToday
                ? "Today's Progress"
                : `Progress (${formatShortDate(selectedDate)})`}
            </h3>
            <p className="small">Little moments make a difference.</p>
            <div className="progress-ring">
              <svg viewBox="0 0 110 110">
                <circle cx="55" cy="55" r="47" className="ring-track" />
                <circle
                  cx="55"
                  cy="55"
                  r="47"
                  className="ring-value"
                  strokeDasharray={`${(ringCompleted / targetCount) * 295} 295`}
                />
              </svg>
              <div className="ring-center">
                <strong>
                  {ringCompleted}
                  <span className="text-lg"> / {targetCount}</span>
                </strong>
                <span>learning moments</span>
              </div>
            </div>
            <p className="progress-caption">
              {completedCount > 0
                ? `${completedCount} recorded on ${formatShortDate(selectedDate)}.`
                : "No activities completed on this date yet."}
            </p>
            <div className="encouragement">
              <CheckCheck />
              Every little moment counts.
            </div>
          </div>
          <div className="side-panel">
            <h3>Recent Growth</h3>
            <p className="small">Small steps, meaningful progress.</p>
            {recentGrowth.map((m) =>
              demoMode ? (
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
              ) : (
                <Link to="/progress/history" key={m.id} className="growth-item">
                  <span className="icon-tile">
                    <Sprout />
                  </span>
                  <div>
                    <h4>{m.title}</h4>
                    <p>
                      {formatShortDate(m.date)} · {m.subject}
                    </p>
                  </div>
                </Link>
              ),
            )}
            {!recentGrowth.length && (
              <p className="small mt-3">
                Complete an activity or record an observation to see {child.name || "your child"}’s
                recent growth here.
              </p>
            )}
            <Link className="text-link mt-5" to="/progress">
              View all progress <ArrowRight />
            </Link>
          </div>
          <div className="side-panel">
            <h3>Up Next</h3>
            <p className="small">Planned for {formatShortDate(tomorrowIso)}.</p>
            <div className="up-next">
              <span className="eyebrow">
                {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"][dayIndexInWeek(tomorrowIso)]} ·{" "}
                {formatShortDate(tomorrowIso).toUpperCase()}
              </span>
              <h4>{nextTomorrowTitle ?? "Nothing scheduled for tomorrow yet"}</h4>
              <p>{nextTomorrowMeta ?? "Open the weekly planner to schedule a gentle activity."}</p>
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
