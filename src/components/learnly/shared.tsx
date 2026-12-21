import {
  BookOpen,
  Shapes,
  FlaskConical,
  Palette,
  PersonStanding,
  Sprout,
  ArrowRight,
  Clock,
  Bookmark,
  Heart,
  type LucideIcon,
} from "lucide-react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/learnly/store";
import { subjects, type Activity } from "@/lib/learnly/data";
import type { ReactNode } from "react";
const icons: Record<string, LucideIcon> = {
  Language: BookOpen,
  Math: Shapes,
  Science: FlaskConical,
  Creativity: Palette,
  Movement: PersonStanding,
  "Life Skills": Sprout,
};
export function SubjectIcon({ subject, className = "" }: { subject: string; className?: string }) {
  const Icon = icons[subject] ?? BookOpen;
  return (
    <span className={`icon-tile ${className}`}>
      <Icon />
    </span>
  );
}
export function PageHeading({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {children}
    </div>
  );
}
export function NavButton({
  to,
  children,
  variant = "default",
}: {
  to: NonNullable<LinkProps["to"]>;
  children: ReactNode;
  variant?: "default" | "outline" | "secondary" | "ghost";
}) {
  return (
    <Button variant={variant} asChild>
      <Link to={to}>{children}</Link>
    </Button>
  );
}
export function Tabs({
  items,
  value,
  onChange,
}: {
  items: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="tabs-row" role="tablist">
      {items.map((item) => (
        <Button
          key={item}
          role="tab"
          aria-selected={value === item}
          variant="ghost"
          className={value === item ? "selected" : ""}
          onClick={() => onChange(item)}
        >
          {item}
        </Button>
      ))}
    </div>
  );
}
export function ActivityRow({ activity }: { activity: Activity }) {
  const { saved, toggleSave } = useDemo();
  return (
    <div className="activity-row">
      <SubjectIcon subject={activity.subject} />
      <div className="activity-copy">
        <div className="category">
          {activity.subject === "Science"
            ? "Exploration"
            : activity.subject === "Life Skills"
              ? "Practical Life"
              : activity.subject}
        </div>
        <Link to="/activity/$id" params={{ id: activity.id }}>
          <h3>{activity.title}</h3>
        </Link>
        <p>{activity.description}</p>
      </div>
      <span className="duration">
        <Clock />
        {activity.minutes} min
      </span>
      <div className="activity-actions">
        <Button variant="outline" className="start-button" asChild>
          <Link to="/activity/$id" params={{ id: activity.id }}>
            Start Activity
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          title={saved.includes(activity.id) ? "Unsave activity" : "Save activity"}
          aria-label={`${saved.includes(activity.id) ? "Unsave" : "Save"} ${activity.title}`}
          className={`bookmark-button ${saved.includes(activity.id) ? "is-saved" : ""}`}
          onClick={() => toggleSave(activity.id)}
        >
          <Bookmark />
        </Button>
      </div>
    </div>
  );
}
export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  );
}
export function SubjectCards({
  filter = "All Subjects",
  query = "",
}: {
  filter?: string;
  query?: string;
}) {
  const { history, plan, demoMode } = useDemo();
  return (
    <div className="item-grid">
      {subjects
        .filter(
          (s) =>
            (filter === "All Subjects" || s.name === filter) &&
            (s.name + " " + s.description + " " + s.next)
              .toLowerCase()
              .includes(query.toLowerCase()),
        )
        .map((s) => {
          const recordedCount =
            history.filter((h) => h.subject === s.name).length +
            plan.filter(
              (p) => p.status === "Completed" && p.subject === s.name,
            ).length;
          const pct = demoMode ? s.progress : Math.min(100, Math.round((recordedCount / s.skills) * 100));
          return (
            <Link
              key={s.id}
              to="/learn/subject/$subjectId"
              params={{ subjectId: s.id }}
              className="subject-card"
            >
              <SubjectIcon subject={s.name} />
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <ProgressBar value={pct} />
              <div className="progress-meta">
                <span>
                  {demoMode
                    ? `${pct}% explored · ${s.skills} skills`
                    : `${recordedCount} recorded · ${s.skills} skills`}
                </span>
                <ArrowRight size={13} />
              </div>
            </Link>
          );
        })}
    </div>
  );
}
export function Footer() {
  return (
    <footer className="page-footer">
      <Heart /> Little moments today. Lifelong learning tomorrow.
    </footer>
  );
}
export function EmptyState({
  text = "Nothing here yet. There’s room for your next discovery.",
}: {
  text?: string;
}) {
  return <div className="empty-state">{text}</div>;
}
export function Back({
  to = "/learn",
  label = "Back",
}: {
  to?: NonNullable<LinkProps["to"]>;
  label?: string;
}) {
  return (
    <div className="back-link">
      <Button variant="ghost" size="sm" asChild>
        <Link to={to}>← {label}</Link>
      </Button>
    </div>
  );
}
