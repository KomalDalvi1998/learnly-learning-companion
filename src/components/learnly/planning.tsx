import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Plus, CalendarDays, ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useDemo } from "@/lib/learnly/store";
import { activities, childActivities, type PlanItem } from "@/lib/learnly/data";
import {
  addDays,
  dayIndexInWeek,
  formatShortDate,
  formatWeekRange,
  monthCalendarDays,
  startOfWeekIso,
  todayIsoDate,
  weekDates,
} from "@/lib/learnly/dates";
import { PageHeading, Tabs, SectionHeading, ActivityRow } from "./shared";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function Plan() {
  const { child, plan, addPlan, updatePlan, removePlan, printables, exploreAgeBand } = useDemo();
  const runtimeToday = todayIsoDate();
  const currentWeekStart = startOfWeekIso(runtimeToday);
  const availableResources = printables.filter((r) => r.ageBandId === exploreAgeBand);

  const titleFor = (p: PlanItem | string) => {
    if (typeof p !== "string" && p.title) return p.title;
    const id = typeof p === "string" ? p : p.activityId;
    return (
      activities.find((a) => a.id === id)?.title ??
      printables.find((r) => r.id === id)?.title ??
      "Learning activity"
    );
  };

  const resolvedDateFor = (p: PlanItem) =>
    p.plannedDate ?? addDays(currentWeekStart, Math.max(0, Math.min(6, p.day)));

  const path = useRouterState({ select: (s) => s.location.pathname });
  const [tab, setTab] = useState(
    path.includes("month") || path === "/calendar" ? "Monthly Plan" : "Weekly Plan",
  );
  const [week, setWeek] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);
  const [addingDate, setAddingDate] = useState<string | null>(null);
  const [editing, setEditing] = useState<PlanItem | null>(null);
  const [note, setNote] = useState("");
  const [editDate, setEditDate] = useState(runtimeToday);
  const [picked, setPicked] = useState(childActivities(child)[0]?.id ?? "story-time");
  const settings = path.endsWith("/settings");
  const detail = path.includes("/activity/");
  const item = detail ? plan.find((p) => p.id === path.split("/").at(-1)) : null;

  function edit(p: PlanItem) {
    setEditing(p);
    setNote(p.note);
    setEditDate(resolvedDateFor(p));
  }

  const currentWeekDays = weekDates(week, runtimeToday, runtimeToday);
  const weekLabel = formatWeekRange(currentWeekDays[0]!.iso, currentWeekDays[6]!.iso);
  const monthCalendar = monthCalendarDays(monthOffset, runtimeToday, runtimeToday);

  return (
    <>
      <PageHeading
        title={
          settings
            ? "Plan Settings"
            : detail
              ? "Your planned activity"
              : path === "/calendar"
                ? "Calendar"
                : "Plan"
        }
        subtitle="A little structure. Plenty of room for real life."
      >
        <div className="action-row">
          <Button variant="outline" asChild>
            <Link to="/plan/settings">Plan Settings</Link>
          </Button>
          <Button onClick={() => setAddingDate(runtimeToday)}>
            <Plus />
            Add Activity
          </Button>
        </div>
      </PageHeading>
      {settings ? (
        <PlanSettings />
      ) : detail && item ? (
        <>
          <div className="info-band">
            <CalendarDays />
            <div className="grow">
              <h3>{titleFor(item)}</h3>
              <p>
                {days[dayIndexInWeek(resolvedDateFor(item))]} ({formatShortDate(resolvedDateFor(item))}) ·{" "}
                {item.status} · {item.note || "Keep it flexible."}
              </p>
            </div>
            <Button onClick={() => edit(item)}>Edit activity</Button>
          </div>
          <Button variant="outline" asChild>
            <Link
              to={
                printables.some((r) => r.id === item.activityId)
                  ? "/library/resource/$id"
                  : "/activity/$id"
              }
              params={{ id: item.activityId }}
            >
              View activity <ArrowRight />
            </Link>
          </Button>
        </>
      ) : (
        <>
          <Tabs
            items={["Weekly Plan", "Monthly Plan", "Custom Schedule"]}
            value={tab}
            onChange={setTab}
          />
          <div className="planner-toolbar">
            <div className="action-row">
              <Button
                size="icon"
                variant="outline"
                aria-label={tab === "Monthly Plan" ? "Previous month" : "Previous week"}
                onClick={() =>
                  tab === "Monthly Plan"
                    ? setMonthOffset((m) => m - 1)
                    : setWeek((w) => w - 1)
                }
              >
                <ChevronLeft />
              </Button>
              <h3>{tab === "Monthly Plan" ? monthCalendar.monthLabel : weekLabel}</h3>
              <Button
                size="icon"
                variant="outline"
                aria-label={tab === "Monthly Plan" ? "Next month" : "Next week"}
                onClick={() =>
                  tab === "Monthly Plan"
                    ? setMonthOffset((m) => m + 1)
                    : setWeek((w) => w + 1)
                }
              >
                <ChevronRight />
              </Button>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setWeek(0);
                setMonthOffset(0);
              }}
            >
              {tab === "Monthly Plan" ? "This month" : "This week"}
            </Button>
          </div>
          <div className="content-grid">
            <div>
              {tab === "Monthly Plan" ? (
                <div className="monthly-grid">
                  {Array.from({ length: monthCalendar.leadingBlanks }).map((_, idx) => (
                    <div className="month-day opacity-40" key={`blank-${idx}`} />
                  ))}
                  {monthCalendar.days.map((d) => (
                    <div className={`month-day ${d.isToday ? "ring-1 ring-primary" : ""}`} key={d.iso}>
                      <span>{d.dayNumber}</span>
                      {plan
                        .filter((p) => resolvedDateFor(p) === d.iso)
                        .map((p) => (
                          <Button
                            key={p.id}
                            variant="secondary"
                            className="plan-item"
                            onClick={() => edit(p)}
                          >
                            <strong>{titleFor(p)}</strong>
                          </Button>
                        ))}
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Add activity on ${formatShortDate(d.iso)}`}
                        onClick={() => setAddingDate(d.iso)}
                      >
                        <Plus size={12} />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : tab === "Custom Schedule" ? (
                <>
                  <div className="info-band">
                    <Clock />
                    <div>
                      <h3>Your own learning rhythm</h3>
                      <p>No fixed times needed. Choose the dates that work for your family.</p>
                    </div>
                  </div>
                  {plan
                    .slice()
                    .sort((a, b) => resolvedDateFor(a).localeCompare(resolvedDateFor(b)))
                    .map((p) => {
                      const dIso = resolvedDateFor(p);
                      return (
                        <div className="record-row" key={p.id}>
                          <CalendarDays size={20} />
                          <div className="grow">
                            <h3>{titleFor(p)}</h3>
                            <p>
                              {days[dayIndexInWeek(dIso)]} · {formatShortDate(dIso)} · {p.status}
                            </p>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => edit(p)}>
                            Edit
                          </Button>
                        </div>
                      );
                    })}
                </>
              ) : (
                <div className="week-grid">
                  {currentWeekDays.map((d) => (
                    <div className="day-column" key={d.iso}>
                      <div className={`day-heading ${d.isToday ? "text-primary" : ""}`}>
                        {d.shortDay}
                        <strong>{d.dayNumber}</strong>
                      </div>
                      {plan
                        .filter((p) => resolvedDateFor(p) === d.iso)
                        .map((p) => (
                          <Button
                            variant="secondary"
                            className="plan-item"
                            key={p.id}
                            onClick={() => edit(p)}
                          >
                            <strong>{titleFor(p)}</strong>
                            <p>
                              {p.minutes ?? activities.find((a) => a.id === p.activityId)?.minutes ?? 15} min
                            </p>
                            <p>{p.status}</p>
                          </Button>
                        ))}
                      <Button
                        className="day-add"
                        size="icon"
                        variant="ghost"
                        aria-label={`Add activity on ${d.shortDay} ${formatShortDate(d.iso)}`}
                        onClick={() => setAddingDate(d.iso)}
                      >
                        <Plus size={14} />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
              <div className="wide-section">
                <SectionHeading title="A few ideas for your week" />
                <div className="activity-list mt-5">
                  {childActivities(child)
                    .slice(0, 3)
                    .map((a) => (
                      <ActivityRow key={a.id} activity={a} />
                    ))}
                </div>
              </div>
            </div>
            <aside>
              <div className="side-panel">
                <h3>Weekly Focus</h3>
                <p className="small mt-4">
                  {child.learningProfile?.learningAreas?.join(", ") ||
                    (child.stage === "Explore"
                      ? "Listening, connection & everyday movement"
                      : "Reading, reasoning & curiosity")}
                </p>
                <div className="chip-list mt-4">
                  {child.interests.map((i) => (
                    <span key={i} className="chip">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
              <div className="side-panel">
                <h3>Goals for This Week</h3>
                <p className="small mt-4">
                  {child.goals ||
                    "Enjoy a story together, make space for exploration, and record one little observation."}
                </p>
                <Link to="/child-profile" className="text-link mt-5">
                  Review learning goals <ArrowRight />
                </Link>
              </div>
              <div className="side-panel">
                <h3>Leave room for life</h3>
                <p className="small mt-3">
                  Plans can move. Interests can change. A quiet day together is valuable, too.
                </p>
              </div>
            </aside>
          </div>
        </>
      )}
      <Dialog
        open={addingDate !== null}
        onOpenChange={(o) => {
          if (!o) setAddingDate(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Add a learning moment</DialogTitle>
          <DialogDescription>Choose something that fits your family’s day.</DialogDescription>
          <label className="field-label">
            Activity
            <select
              className="filter-input mt-2"
              value={picked}
              onChange={(e) => setPicked(e.target.value)}
            >
              {availableResources.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} · Ages {r.ageBandId}
                </option>
              ))}
              {childActivities(child).map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title} · {a.minutes} min
                </option>
              ))}
            </select>
          </label>
          <label className="field-label">
            Date
            <input
              type="date"
              className="filter-input mt-2"
              value={addingDate ?? runtimeToday}
              onChange={(e) => {
                if (e.target.value) setAddingDate(e.target.value);
              }}
            />
          </label>
          <Button
            onClick={() => {
              const targetDate = addingDate ?? runtimeToday;
              addPlan(
                availableResources.some((r) => r.id === picked) ||
                  childActivities(child).some((a) => a.id === picked)
                  ? picked
                  : (availableResources[0]?.id ?? picked),
                targetDate,
                `Parent selected ages ${exploreAgeBand}`,
              );
              setAddingDate(null);
            }}
          >
            Add to Plan
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog
        open={!!editing}
        onOpenChange={(o) => {
          if (!o) setEditing(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{editing ? titleFor(editing) : "Edit learning moment"}</DialogTitle>
          <DialogDescription>Adjust your plan to fit today.</DialogDescription>
          <label className="field-label">
            Scheduled date
            <input
              type="date"
              className="filter-input mt-2"
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
            />
          </label>
          <label className="field-label">
            Note
            <textarea
              className="filter-input h-20! mt-2"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </label>
          <div className="action-row">
            <Button
              onClick={() => {
                if (editing) {
                  updatePlan(editing.id, {
                    plannedDate: editDate,
                    day: dayIndexInWeek(editDate),
                    note,
                  });
                }
                setEditing(null);
              }}
            >
              Save changes
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                if (editing) updatePlan(editing.id, { status: "Completed" });
                setEditing(null);
              }}
            >
              Complete
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                if (editing) {
                  const nextDate = addDays(editDate, 1);
                  updatePlan(editing.id, {
                    status: "Postponed",
                    plannedDate: nextDate,
                    day: dayIndexInWeek(nextDate),
                  });
                }
                setEditing(null);
              }}
            >
              Postpone
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                if (editing) updatePlan(editing.id, { status: "Skipped" });
                setEditing(null);
              }}
            >
              Skip
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                if (editing) addPlan(editing.activityId, editDate, note);
                setEditing(null);
              }}
            >
              Duplicate
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                if (editing) removePlan(editing.id);
                setEditing(null);
              }}
            >
              Remove
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
function PlanSettings() {
  const { child, updateChild } = useDemo();
  const [daysOn, setDaysOn] = useState<string[]>(
    child.preferredDays?.length ? child.preferredDays : ["Mon", "Wed", "Fri"],
  );
  const [minutes, setMinutes] = useState<number>(child.availableMinutes ?? 30);
  const [saved, setSaved] = useState(false);
  return (
    <div className="detail-body">
      <div className="form-section">
        <h3>Your preferred learning days</h3>
        <div className="action-row">
          {days.map((d) => (
            <label key={d} className="check-label">
              <input
                type="checkbox"
                checked={daysOn.includes(d)}
                onChange={() => {
                  setDaysOn((ds) => (ds.includes(d) ? ds.filter((x) => x !== d) : [...ds, d]));
                  setSaved(false);
                }}
              />
              {d}
            </label>
          ))}
        </div>
      </div>
      <label className="field-label">Gentle daily target: {minutes} minutes</label>
      <input
        type="range"
        min="10"
        max="120"
        step="5"
        value={minutes}
        onChange={(e) => {
          setMinutes(Number(e.target.value));
          setSaved(false);
        }}
        className="w-full accent-primary"
      />
      <p className="page-subtitle">This is a suggestion, not a requirement.</p>
      <Button
        className="mt-6"
        onClick={async () => {
          const ok = await updateChild({ preferredDays: daysOn, availableMinutes: minutes });
          if (ok) setSaved(true);
        }}
      >
        {saved ? "Preferences saved" : "Save preferences"}
      </Button>
    </div>
  );
}
