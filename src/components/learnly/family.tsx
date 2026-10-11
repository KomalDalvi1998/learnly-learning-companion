import { useState } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { Plus, Pencil, Download, ShieldCheck, ArrowRight, Check, Search, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { useDemo } from "@/lib/learnly/store";
import { languages, frameworks, stages } from "@/lib/learnly/config";
import { ageMonths, bandForMonths, bandById } from "@/lib/learnly/ages";
import { materialTypes } from "@/lib/learnly/resources/types";
import { formatAge, activities, subjects } from "@/lib/learnly/data";
import { ChildAvatar } from "./shell";
import { PageHeading, Tabs, Back, EmptyState } from "./shared";
import { SelectField } from "./library";
export function ChildProfile() {
  const { child, updateChild } = useDemo();
  const [tab, setTab] = useState("Overview");
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(child.name);
  const [dob, setDob] = useState(child.dob);
  const [interests, setInterests] = useState(child.interests.join(", "));
  const [langs, setLangs] = useState(child.languages.join(", "));
  const [goals, setGoals] = useState(child.goals);
  const [notes, setNotes] = useState(child.notes);
  const [stage, setStage] = useState(child.stage);
  function begin() {
    setName(child.name);
    setDob(child.dob);
    setInterests(child.interests.join(", "));
    setLangs(child.languages.join(", "));
    setGoals(child.goals);
    setNotes(child.notes);
    setStage(child.stage);
    setEdit(true);
  }
  return (
    <>
      <PageHeading
        title="Child Profile"
        subtitle="The little details that make this learning journey theirs."
      >
        <div className="action-row">
          <Button variant="outline" asChild>
            <Link to="/add-child">
              <Plus />
              Add Child
            </Link>
          </Button>
          <Button onClick={begin}>
            <Pencil />
            Edit Profile
          </Button>
        </div>
      </PageHeading>
      <div className="profile-overview">
        <ChildAvatar />
        <div>
          <h1>{child.name}</h1>
          <p className="page-subtitle">
            {child.age} · Born{" "}
            {new Date(child.dob).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}
          </p>
          <span className="stage-pill">
            {child.stage === "Explore" ? "Early Exploration" : child.stage}
          </span>
        </div>
      </div>
      <Tabs
        items={[
          "Overview",
          "Interests",
          "Learning Preferences",
          "Development",
          "Family & Environment",
          "Languages",
          "Goals",
          "Notes",
        ]}
        value={tab}
        onChange={setTab}
      />
      <div className="two-column">
        <div>
          {["Overview", "Interests"].includes(tab) && (
            <div className="form-section">
              <h3>Interests & little favourites</h3>
              <div className="chip-list">
                {child.interests.map((i) => (
                  <span className="chip" key={i}>
                    {i}
                  </span>
                ))}
              </div>
              <p className="page-subtitle">
                Follow the things that make your child curious. Interests can always change.
              </p>
            </div>
          )}
          {["Overview", "Learning Preferences"].includes(tab) && (
            <div className="form-section">
              <h3>Learning preferences</h3>
              <p className="page-subtitle">
                Hands-on exploration · Stories & songs · Short, parent-led moments
                <br />
                Enjoys familiar routines and gentle repetition.
              </p>
            </div>
          )}
          {["Overview", "Languages"].includes(tab) && (
            <div className="form-section">
              <h3>Languages</h3>
              <div className="chip-list">
                {child.languages.map((l) => (
                  <span className="chip" key={l}>
                    {l}
                  </span>
                ))}
              </div>
              <p className="page-subtitle">
                Listening, songs, and stories grow into speaking, reading, and writing at their own
                pace.
              </p>
            </div>
          )}
          {["Overview", "Goals"].includes(tab) && (
            <div className="form-section">
              <h3>Goals for this stage</h3>
              <p className="page-subtitle">{child.goals}</p>
            </div>
          )}
          {["Overview", "Notes"].includes(tab) && (
            <div>
              <h3>Parent observations</h3>
              <p className="page-subtitle">
                {child.notes || "There’s space for your next observation."}
              </p>
            </div>
          )}
          {tab === "Development" && (
            <div className="info-band">
              <div>
                <h3>Learning & growth summary</h3>
                <p>
                  Growing curiosity, connection, and confidence through everyday experiences. This
                  is an educational profile, not a medical record.
                </p>
              </div>
            </div>
          )}
          {tab === "Family & Environment" && (
            <>
              <h3>A learning-friendly home</h3>
              <p className="page-subtitle">
                Parent-led learning in a familiar home environment.
                <br />
                Everyday routines, shared stories, and open-ended play.
              </p>
              <Button variant="outline" className="mt-5" onClick={begin}>
                Add family observations
              </Button>
            </>
          )}
        </div>
        <aside>
          <div className="side-panel">
            <h3>Learning stage</h3>
            <p className="small mt-4">{child.stage} · A flexible, skill-based journey.</p>
            <Button variant="outline" className="mt-5 w-full" asChild>
              <Link to="/learning-path">View Learning Path</Link>
            </Button>
          </div>
          <div className="side-panel">
            <h3>A profile that grows with them</h3>
            <p className="small mt-4">
              Update interests, languages, and goals whenever something changes.
            </p>
          </div>
        </aside>
      </div>
      <Dialog open={edit} onOpenChange={setEdit}>
        <DialogContent className="max-h-[85vh] overflow-auto">
          <DialogTitle>Edit {child.name}'s profile</DialogTitle>
          <DialogDescription>Changes are saved for this demo visit.</DialogDescription>
          <div className="form-grid">
            <div>
              <label className="field-label">Name</label>
              <input
                className="filter-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label">Date of birth</label>
              <input
                type="date"
                className="filter-input"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>
            <SelectField
              label="Learning stage"
              value={stage}
              onChange={setStage}
              options={stages}
            />
            <div>
              <label className="field-label">Interests, separated by commas</label>
              <input
                className="filter-input"
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
              />
            </div>
            <div className="form-field full">
              <label className="field-label">Languages</label>
              <input
                className="filter-input"
                value={langs}
                onChange={(e) => setLangs(e.target.value)}
              />
            </div>
            <div className="form-field full">
              <label className="field-label">Goals</label>
              <textarea
                className="filter-input"
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
              />
            </div>
            <div className="form-field full">
              <label className="field-label">Notes / family context</label>
              <textarea
                className="filter-input"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
          <Button
            disabled={!name.trim() || !dob}
            onClick={() => {
              updateChild({
                name,
                dob,
                age: formatAge(dob),
                stage,
                interests: interests
                  .split(",")
                  .map((x) => x.trim())
                  .filter(Boolean),
                languages: langs
                  .split(",")
                  .map((x) => x.trim())
                  .filter(Boolean),
                goals,
                notes,
              });
              setEdit(false);
            }}
          >
            Save profile
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function SettingsScreen() {
  const { child, children, history } = useDemo();
  const [tab, setTab] = useState("General");
  const [framework, setFramework] = useState<string>(frameworks[0]);
  const [language, setLanguage] = useState("English");
  const [notifications, setNotifications] = useState(true);
  const [approval, setApproval] = useState(true);
  const [large, setLarge] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [password, setPassword] = useState("");
  function exportData() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ children, history }, null, 2)], { type: "application/json" }),
    );
    a.download = "learnly-demo-export.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  return (
    <>
      <PageHeading
        title="Settings"
        subtitle="Your family, your preferences, your learning space."
      />
      <Tabs
        items={[
          "General",
          "Curriculum",
          "Language & Region",
          "AI Preferences",
          "Notifications",
          "Privacy & Data",
          "Subscription",
        ]}
        value={tab}
        onChange={setTab}
      />
      <div className="detail-body">
        {tab === "General" && (
          <>
            <div className="settings-row">
              <div>
                <h3>Komal Dalvi</h3>
                <p>Parent account · Demo workspace</p>
              </div>
              <Button variant="outline" onClick={() => setConfirm("password")}>
                Change password
              </Button>
            </div>
            <div className="settings-row">
              <div>
                <h3>Family profiles</h3>
                <p>{children.map((c) => c.name).join(" · ")}</p>
              </div>
              <Button variant="outline" asChild>
                <Link to="/add-child">
                  <Plus />
                  Add child
                </Link>
              </Button>
            </div>
            <div className="settings-row">
              <div>
                <h3>Reading comfort</h3>
                <p>Prefer a larger text size for this visit.</p>
              </div>
              <input
                type="checkbox"
                aria-label="Larger text"
                checked={large}
                onChange={(e) => {
                  setLarge(e.target.checked);
                  document.documentElement.style.fontSize = e.target.checked ? "18px" : "16px";
                }}
              />
            </div>
            <div className="settings-row">
              <div>
                <h3>Appearance</h3>
                <p>Calm academic · Light · Purple & lavender</p>
              </div>
              <span className="status">Current theme</span>
            </div>
          </>
        )}
        {tab === "Curriculum" && (
          <>
            <h3>Curriculum framework</h3>
            <p className="page-subtitle mb-5">
              Frameworks guide the journey. Skills remain the foundation.
            </p>
            <SelectField
              label="Reference framework"
              value={framework}
              onChange={setFramework}
              options={frameworks}
            />
            <div className="info-band mt-6">
              <div>
                <h3>{child.name}'s flexible learning map</h3>
                <p>
                  Stage → Subject → Skill → Learning goal → Activity → Practice → Assessment →
                  Progress
                </p>
              </div>
            </div>
            <Button onClick={() => toast.success("Curriculum preference saved for this visit")}>
              Save curriculum preferences
            </Button>
          </>
        )}
        {tab === "Language & Region" && (
          <>
            <SelectField
              label="Preferred learning language"
              value={language}
              onChange={setLanguage}
              options={languages}
            />
            <p className="page-subtitle">
              Initial learning content supports English, Hindi, and Sanskrit. Full interface
              translations are not connected in this demo.
            </p>
            <div className="mt-6">
              <SelectField label="Region" value="India" onChange={() => {}} options={["India"]} />
            </div>
            <Button
              className="mt-6"
              onClick={() => toast.success("Language preference saved for this visit")}
            >
              Save preferences
            </Button>
          </>
        )}
        {tab === "AI Preferences" && (
          <>
            <div className="settings-row">
              <div>
                <h3>Parent approval</h3>
                <p>
                  Recommendations must be reviewed before changing a plan. This safeguard cannot be
                  disabled.
                </p>
              </div>
              <input
                aria-label="Parent approval required"
                type="checkbox"
                checked={approval}
                disabled
                onChange={(e) => setApproval(e.target.checked)}
              />
            </div>
            <div className="info-band mt-6">
              <ShieldCheck />
              <p>
                Educational support only. Never medical, psychological, or developmental diagnoses.
              </p>
            </div>
            <span className="status">Live AI is not connected</span>
          </>
        )}
        {tab === "Notifications" && (
          <div className="settings-row">
            <div>
              <h3>Gentle learning reminders</h3>
              <p>Weekly summaries, useful recommendations, and plan reminders.</p>
            </div>
            <input
              type="checkbox"
              aria-label="Learning reminders"
              checked={notifications}
              onChange={(e) => {
                setNotifications(e.target.checked);
                toast.success("Notification preference updated for this visit");
              }}
            />
          </div>
        )}
        {tab === "Privacy & Data" && (
          <>
            <div className="info-band">
              <ShieldCheck />
              <p>
                This demo uses in-session example data. It does not upload or permanently save
                family information.
              </p>
            </div>
            <div className="settings-row">
              <div>
                <h3>Export your demo data</h3>
                <p>Download child profiles and the selected child’s learning record.</p>
              </div>
              <Button variant="outline" onClick={exportData}>
                <Download />
                Export
              </Button>
            </div>
            <div className="settings-row">
              <div>
                <h3>Delete account & data</h3>
                <p>No live account is connected in this demo.</p>
              </div>
              <Button variant="outline" onClick={() => setConfirm("delete")}>
                Review deletion
              </Button>
            </div>
          </>
        )}
        {tab === "Subscription" && (
          <div className="info-band">
            <div>
              <h3>Portfolio demo</h3>
              <p>
                No paid subscription, billing, or checkout is connected. All example pages are
                available to explore.
              </p>
            </div>
          </div>
        )}
      </div>
      <Dialog
        open={!!confirm}
        onOpenChange={(o) => {
          if (!o) setConfirm("");
        }}
      >
        <DialogContent>
          <DialogTitle>
            {confirm === "password" ? "Account security" : "Account deletion"}
          </DialogTitle>
          <DialogDescription>
            No live account is connected. Password changes and permanent account deletion will be
            available when sign-in is enabled.
          </DialogDescription>
          {confirm === "password" && (
            <input
              className="filter-input"
              type="password"
              placeholder="New password (not saved in demo)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          )}
          <Button
            variant="outline"
            onClick={() => {
              setPassword("");
              setConfirm("");
            }}
          >
            Understood
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
const onboardingRoutes = [
  "/welcome",
  "/family-setup",
  "/add-child",
  "/child-interests",
  "/learning-preferences",
  "/languages",
  "/parent-goals",
  "/curriculum-recommendation",
  "/recommended-learning-path",
  "/complete",
] as const;
export function Onboarding() {
  const { child, addChild, updateChild } = useDemo();
  const nav = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const index = onboardingRoutes.findIndex((r) => r === path);
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [interests, setInterests] = useState(child.interests.join(", "));
  const [langs, setLangs] = useState(child.languages);
  const [goals, setGoals] = useState(child.goals);
  const [framework, setFramework] = useState<string>(frameworks[0]);
  const titles = [
    "Welcome to your learning space",
    "Let’s start with your family",
    "Meet your little learner",
    "What makes them curious?",
    "How do they enjoy learning?",
    "A world of familiar words",
    "What matters to your family?",
    "A flexible foundation",
    "Review your learning path",
    "Your learning space is ready",
  ];
  function next() {
    if (path === "/add-child") {
      if (!name.trim() || !dob) return;
      const age = formatAge(dob);
      addChild({
        id: crypto.randomUUID(),
        name: name.trim(),
        dob,
        age,
        stage: bandForMonths(ageMonths(dob)).stage,
        interests: [],
        languages: ["English"],
        goals: "Make room for curiosity and connection.",
        notes: "",
      });
    }
    if (path === "/child-interests")
      updateChild({
        interests: interests
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
      });
    if (path === "/languages") updateChild({ languages: langs });
    if (path === "/parent-goals") updateChild({ goals });
    if (index === 9) {
      nav({ to: "/today" });
      return;
    }
    nav({ to: onboardingRoutes[Math.min(9, index + 1)] ?? "/complete" });
  }
  return (
    <div className="onboarding">
      <div className="onboarding-progress">
        {onboardingRoutes.map((r, i) => (
          <span key={r} className={i <= index ? "done" : ""} />
        ))}
      </div>
      <PageHeading
        title={titles[index] ?? "Family setup"}
        subtitle="Learning should fit into family life, not turn family life into school."
      />
      {index === 0 && (
        <div className="info-band">
          <div>
            <h3>A little space for a lot of growth.</h3>
            <p>
              Explore, plan, and celebrate a parent-led learning journey. This is an example
              workspace; changes last for your visit.
            </p>
          </div>
        </div>
      )}
      {index === 1 && (
        <>
          <label className="field-label">Parent / caregiver</label>
          <input className="filter-input" defaultValue="Komal" />
          <p className="page-subtitle">One parent workspace. Room for every child’s own journey.</p>
        </>
      )}
      {index === 2 && (
        <div className="form-grid">
          <div>
            <label className="field-label">Child’s name</label>
            <input
              className="filter-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
            />
          </div>
          <div>
            <label className="field-label">Date of birth</label>
            <input
              type="date"
              max={new Date().toISOString().slice(0, 10)}
              className="filter-input"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
          </div>
        </div>
      )}
      {index === 3 && (
        <>
          <label className="field-label">Interests, separated by commas</label>
          <input
            className="filter-input"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
          />
          <p className="page-subtitle">
            Stories, music, building, nature, movement — follow their curiosity.
          </p>
        </>
      )}
      {index === 4 && (
        <div className="flex flex-col gap-5">
          {[
            "Hands-on activities",
            "Stories and songs",
            "Visual examples",
            "Everyday exploration",
          ].map((p) => (
            <label className="check-label" key={p}>
              <input type="checkbox" defaultChecked />
              {p}
            </label>
          ))}
        </div>
      )}
      {index === 5 && (
        <div className="flex flex-col gap-5">
          {languages.map((l) => (
            <label className="check-label" key={l}>
              <input
                type="checkbox"
                checked={langs.includes(l)}
                onChange={() =>
                  setLangs((ls) => (ls.includes(l) ? ls.filter((x) => x !== l) : [...ls, l]))
                }
              />
              {l}
            </label>
          ))}
        </div>
      )}
      {index === 6 && (
        <>
          <label className="field-label">A goal for this stage</label>
          <textarea
            className="filter-input h-32!"
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
          />
        </>
      )}
      {index === 7 && (
        <>
          <SelectField
            label="Reference framework"
            value={framework}
            onChange={setFramework}
            options={frameworks}
          />
          <div className="info-band mt-6">
            <div>
              <h3>Skill-based, not chapter-bound</h3>
              <p>
                A flexible framework supports your family’s learning without imposing a rigid
                timetable.
              </p>
            </div>
          </div>
        </>
      )}
      {index === 8 && (
        <>
          <div className="demo-disclaimer">
            Demo recommendation · Review before applying. No AI-generated curriculum is connected.
          </div>
          <div className="info-band mt-6">
            <div>
              <h3>
                {child.name} · {child.stage}
              </h3>
              <p>
                Explore Language, Math, Science, Creativity, Movement, and Life Skills through
                age-appropriate activities. The parent sets the pace.
              </p>
            </div>
          </div>
          <Button variant="outline" asChild>
            <Link to="/learning-path">Review full learning path</Link>
          </Button>
        </>
      )}
      {index === 9 && (
        <div className="info-band">
          <Check />
          <div>
            <h3>Room to learn. Space to grow.</h3>
            <p>Your family’s demo learning space is ready to explore.</p>
          </div>
        </div>
      )}
      <div className="form-actions">
        {index > 0 && (
          <Button variant="outline" asChild>
            <Link to={onboardingRoutes[Math.max(0, index - 1)] ?? "/welcome"}>Back</Link>
          </Button>
        )}
        <Button disabled={index === 2 && (!name.trim() || !dob)} onClick={next}>
          {index === 8
            ? "Approve this demo path"
            : index === 9
              ? "Go to Today"
              : index === 0
                ? "Set up your family"
                : "Continue"}
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
export function SearchScreen({ query }: { query: string }) {
  const { printables, exploreAgeBand } = useDemo();
  const [resourceType, setResourceType] = useState("All types");
  const resources = printables.filter(
    (r) =>
      r.ageBandId === exploreAgeBand && (resourceType === "All types" || r.type === resourceType),
  );
  const [q, setQ] = useState(query);
  return (
    <>
      <PageHeading
        title="Search your learning space"
        subtitle="Find an activity, a skill, or a resource for your next little discovery."
      />
      <div className="search-field">
        <Search />
        <input
          className="filter-input"
          aria-label="Search results query"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search activities, subjects, skills & resources..."
        />
      </div>
      <div className="mb-5">
        <SelectField
          label="Search resource type"
          value={resourceType}
          onChange={setResourceType}
          options={["All types", ...materialTypes]}
        />
      </div>
      {q.trim() ? (
        <>
          {activities
            .filter(
              (a) =>
                a.minAge >= bandById(exploreAgeBand).min &&
                a.minAge < (bandById(exploreAgeBand).max ?? Infinity),
            )
            .filter((a) =>
              (a.title + " " + a.subject + " " + a.skill).toLowerCase().includes(q.toLowerCase()),
            )
            .map((a) => (
              <Link key={a.id} to="/activity/$id" params={{ id: a.id }} className="search-result">
                <div>
                  <h3>{a.title}</h3>
                  <p>
                    Activity · {a.subject} · {a.minutes} min
                  </p>
                </div>
                <ArrowRight size={15} />
              </Link>
            ))}
          {subjects
            .filter((s) => (s.name + " " + s.next).toLowerCase().includes(q.toLowerCase()))
            .map((s) => (
              <Link
                key={s.id}
                to="/learn/subject/$subjectId"
                params={{ subjectId: s.id }}
                className="search-result"
              >
                <div>
                  <h3>{s.name}</h3>
                  <p>Subject · {s.next}</p>
                </div>
                <ArrowRight size={15} />
              </Link>
            ))}
          {resources
            .filter((r) =>
              (r.title + " " + r.subject + " " + r.skill + " " + r.language)
                .toLowerCase()
                .includes(q.toLowerCase()),
            )
            .map((r) => (
              <Link
                key={r.id}
                to="/library/resource/$id"
                params={{ id: r.id }}
                className="search-result"
              >
                <div>
                  <h3>{r.title}</h3>
                  <p>
                    Resource · {r.type} · {r.subject}
                  </p>
                </div>
                <ArrowRight size={15} />
              </Link>
            ))}
          {![
            ...activities.map((a) => a.title + " " + a.subject + " " + a.skill),
            ...subjects.map((s) => s.name + " " + s.next),
            ...resources.map((r) => r.title + " " + r.subject),
          ].some((t) => t.toLowerCase().includes(q.toLowerCase())) && (
            <EmptyState text="No matches yet. Try a subject, activity, or another word." />
          )}
        </>
      ) : (
        <EmptyState text="What would you like to explore?" />
      )}
    </>
  );
}
export function NotificationsScreen() {
  const { notifications, setNotifications } = useDemo();
  return (
    <>
      <PageHeading title="Notifications" subtitle="Useful little updates. Nothing more." />
      {notifications.map((n, i) => (
        <div className="record-row" key={n}>
          <Bell size={18} />
          <p className="grow">{n}</p>
          <Button
            variant="ghost"
            onClick={() => setNotifications((ns) => ns.filter((_, j) => j !== i))}
          >
            Dismiss
          </Button>
        </div>
      ))}
      {!notifications.length && <EmptyState text="You’re all caught up." />}
    </>
  );
}
