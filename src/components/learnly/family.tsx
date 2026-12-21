import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  Plus,
  Pencil,
  Download,
  ShieldCheck,
  ArrowRight,
  Check,
  Search,
  Bell,
  Trash2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { useDemo } from "@/lib/learnly/store";
import { languages, frameworks, stages } from "@/lib/learnly/config";
import { ageMonths, bandForMonths, bandById } from "@/lib/learnly/ages";
import { todayIsoDate } from "@/lib/learnly/dates";
import { materialTypes } from "@/lib/learnly/resources/types";
import { activities, formatAge, subjects, type LearningProfile } from "@/lib/learnly/data";
import { onboardingRoutes } from "@/lib/learnly/onboarding";
import { insertChild, saveLearningPath } from "@/lib/learnly/persistence";
import {
  AgentError,
  buildAgentContext,
  parentProfileFromAnswers,
  requestAgent,
} from "@/lib/learnly/agent";
import { ChildAvatar } from "./shell";
import { PageHeading, Tabs, EmptyState } from "./shared";
import { SelectField } from "./library";

const learningStyleOptions = [
  "Hands-on activities",
  "Stories and songs",
  "Visual examples",
  "Everyday exploration",
] as const;

const activityTypeOptions = [
  "Picture books & stories",
  "Music & movement",
  "Household crafts & sensory play",
  "Outdoor nature exploration",
  "Printable worksheets & tracing",
  "Puzzles & number games",
] as const;

const weekDayOptions = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

const quickInterestOptions = [
  "Stories",
  "Music",
  "Building",
  "Nature",
  "Animals",
  "Space",
  "Art",
  "Movement",
  "Numbers",
  "Cooking",
] as const;

function toggleListValue(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function ChildProfile() {
  const { child, children, updateChild, removeChild, history, plan, demoMode } = useDemo();
  const navigate = useNavigate();
  const [tab, setTab] = useState("Overview");
  const [edit, setEdit] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [generatingProfile, setGeneratingProfile] = useState(false);
  const [draftProfile, setDraftProfile] = useState<LearningProfile | null>(null);
  const [profileNotice, setProfileNotice] = useState("");
  const [name, setName] = useState(child.name);
  const [dob, setDob] = useState(child.dob);
  const [interests, setInterests] = useState(child.interests.join(", "));
  const [langs, setLangs] = useState(child.languages.join(", "));
  const [goals, setGoals] = useState(child.goals);
  const [notes, setNotes] = useState(child.notes);
  const [stage, setStage] = useState(child.stage);
  const [experience, setExperience] = useState(child.experience ?? "");
  const [learningStyles, setLearningStyles] = useState<string[]>(child.learningStyles ?? []);
  const [materials, setMaterials] = useState<string[]>(child.materials ?? []);
  const [availableMinutes, setAvailableMinutes] = useState<number>(child.availableMinutes ?? 20);
  const [preferredDays, setPreferredDays] = useState<string[]>(child.preferredDays ?? ["Mon", "Wed", "Fri"]);

  useEffect(() => {
    setName(child.name);
    setDob(child.dob);
    setInterests(child.interests.join(", "));
    setLangs(child.languages.join(", "));
    setGoals(child.goals);
    setNotes(child.notes);
    setStage(child.stage);
    setExperience(child.experience ?? "");
    setLearningStyles(child.learningStyles ?? []);
    setMaterials(child.materials ?? []);
    setAvailableMinutes(child.availableMinutes ?? 20);
    setPreferredDays(child.preferredDays ?? ["Mon", "Wed", "Fri"]);
    setDraftProfile(null);
    setProfileNotice("");
  }, [child]);

  function begin() {
    setName(child.name);
    setDob(child.dob);
    setInterests(child.interests.join(", "));
    setLangs(child.languages.join(", "));
    setGoals(child.goals);
    setNotes(child.notes);
    setStage(child.stage);
    setExperience(child.experience ?? "");
    setLearningStyles(child.learningStyles ?? []);
    setMaterials(child.materials ?? []);
    setAvailableMinutes(child.availableMinutes ?? 20);
    setPreferredDays(child.preferredDays ?? ["Mon", "Wed", "Fri"]);
    setEdit(true);
  }

  async function generateInitialProfile() {
    setGeneratingProfile(true);
    setProfileNotice("");
    try {
      const result = await requestAgent(
        buildAgentContext({
          child,
          action: "generate_profile",
          message: `Build an age-appropriate, non-diagnostic initial learning profile for ${child.name}.`,
          history,
          plan,
        }),
      );
      if (result.profile) {
        setDraftProfile({ ...result.profile, source: "gemini" });
        setProfileNotice("Gemini generated a draft profile. Review, edit if needed, and approve below.");
      } else {
        const fallback = parentProfileFromAnswers(child);
        if (fallback) setDraftProfile({ ...fallback, source: "parent" });
        setProfileNotice("Created a starter profile from your answers for review.");
      }
    } catch (error) {
      const fallback = parentProfileFromAnswers(child);
      if (fallback) setDraftProfile({ ...fallback, source: "parent" });
      setProfileNotice(
        error instanceof AgentError && error.code === "missing_gemini_key"
          ? "Gemini is not configured yet. Showing a starter draft from your answers for you to review and approve."
          : "Could not reach Gemini right now. Showing a starter draft from your answers for you to review and approve.",
      );
    } finally {
      setGeneratingProfile(false);
    }
  }

  if (!child.id) {
    return (
      <>
        <PageHeading
          title="Child Profile"
          subtitle="Add your child to personalize activities, plans, and progress."
        />
        <EmptyState text="No child profile selected yet." />
        <Button className="mt-4" asChild>
          <Link to="/add-child">
            <Plus />
            Add your first child
          </Link>
        </Button>
      </>
    );
  }

  const activeProfile = draftProfile ?? child.learningProfile ?? null;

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
          {children.length > 0 && (
            <Button variant="outline" onClick={() => setConfirmDelete(true)}>
              <Trash2 />
              Remove
            </Button>
          )}
        </div>
      </PageHeading>
      <div className="profile-overview">
        <ChildAvatar />
        <div>
          <h1>{child.name}</h1>
          <p className="page-subtitle">
            {child.age || "Age pending"}
            {child.dob
              ? ` · Born ${new Date(`${child.dob}T00:00:00Z`).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}`
              : ""}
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
                {child.learningStyles?.length
                  ? child.learningStyles.join(" · ")
                  : "No learning preferences selected yet."}
              </p>
              <p className="small mt-2">
                {child.availableMinutes
                  ? `Available time: ~${child.availableMinutes} min/day`
                  : "Flexible daily time"}
                {child.preferredDays?.length ? ` · Preferred days: ${child.preferredDays.join(", ")}` : ""}
              </p>
              {child.materials?.length ? (
                <div className="chip-list mt-3">
                  {child.materials.map((m) => (
                    <span className="chip" key={m}>
                      {m}
                    </span>
                  ))}
                </div>
              ) : null}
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
              <p className="page-subtitle">
                {child.goals || "Add a learning goal to help personalize plans."}
              </p>
              {child.subjects?.length ? (
                <div className="chip-list mt-3">
                  {child.subjects.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          )}
          {["Overview", "Notes"].includes(tab) && (
            <div>
              <h3>Current abilities & parent observations</h3>
              {child.experience && <p className="page-subtitle mb-2">{child.experience}</p>}
              <p className="page-subtitle">
                {child.notes || "There’s space for your next observation."}
              </p>
            </div>
          )}
          {tab === "Development" && (
            <div className="space-y-4">
              <div className="info-band">
                <div>
                  <h3>Learning & growth summary</h3>
                  <p>
                    {activeProfile
                      ? activeProfile.approach
                      : "Generate or review an age-appropriate learning profile below. This is an educational planning profile, not a medical or diagnostic record."}
                  </p>
                </div>
              </div>
              {activeProfile ? (
                <div className="detail-section">
                  <span className="eyebrow">
                    {draftProfile
                      ? "DRAFT FOR APPROVAL"
                      : activeProfile.source === "gemini"
                        ? "PARENT-APPROVED · AI-ASSISTED"
                        : "PARENT-APPROVED"}
                  </span>
                  <p className="mt-2">
                    <strong>Starting point:</strong> {activeProfile.startingLevel}
                  </p>
                  <p className="mt-2">
                    <strong>Schedule rhythm:</strong> {activeProfile.schedule}
                  </p>
                  <p className="mt-2">
                    <strong>Focus areas:</strong> {activeProfile.learningAreas.join(", ") || "Balanced"}
                  </p>
                  <p className="small mt-2">{activeProfile.notes}</p>
                  {profileNotice && <p className="small mt-2 text-muted-foreground">{profileNotice}</p>}
                  {draftProfile && (
                    <div className="action-row mt-4">
                      <Button
                        onClick={async () => {
                          const ok = await updateChild({
                            learningProfile: draftProfile,
                            onboardingComplete: true,
                          });
                          if (ok) {
                            setDraftProfile(null);
                            toast.success("Learning profile approved and saved");
                          }
                        }}
                      >
                        <Check />
                        Approve & save profile
                      </Button>
                      <Button variant="outline" onClick={() => setDraftProfile(null)}>
                        Discard draft
                      </Button>
                    </div>
                  )}
                </div>
              ) : null}
              <Button variant="outline" disabled={generatingProfile} onClick={generateInitialProfile}>
                <Sparkles />
                {generatingProfile
                  ? "Generating profile..."
                  : activeProfile
                    ? "Regenerate learning profile draft"
                    : "Generate learning profile draft"}
              </Button>
            </div>
          )}
          {tab === "Family & Environment" && (
            <>
              <h3>A learning-friendly home</h3>
              <p className="page-subtitle">
                {child.involvement || "Parent-led learning in a familiar home environment."}
                <br />
                {child.expectations || "Everyday routines, shared stories, and open-ended play."}
              </p>
              <Button variant="outline" className="mt-5" onClick={begin}>
                Update family context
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
          <DialogDescription>
            {demoMode
              ? "Changes are saved for this demo visit."
              : "Changes are saved to your family profile."}
          </DialogDescription>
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
              <label className="field-label">Current abilities & observed skills</label>
              <textarea
                className="filter-input"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="e.g. Recognizes shapes, enjoys counting aloud, listens to short stories..."
              />
            </div>
            <div className="form-field full">
              <label className="field-label">Available learning time (minutes per day)</label>
              <input
                type="number"
                min={5}
                max={180}
                className="filter-input"
                value={availableMinutes}
                onChange={(e) => setAvailableMinutes(Math.max(5, Number(e.target.value) || 20))}
              />
            </div>
            <div className="form-field full">
              <label className="field-label">Learning styles</label>
              <div className="flex flex-wrap gap-3 mt-2">
                {learningStyleOptions.map((style) => (
                  <label className="check-label" key={style}>
                    <input
                      type="checkbox"
                      checked={learningStyles.includes(style)}
                      onChange={() => setLearningStyles((prev) => toggleListValue(prev, style))}
                    />
                    {style}
                  </label>
                ))}
              </div>
            </div>
            <div className="form-field full">
              <label className="field-label">Preferred activity types</label>
              <div className="flex flex-wrap gap-3 mt-2">
                {activityTypeOptions.map((act) => (
                  <label className="check-label" key={act}>
                    <input
                      type="checkbox"
                      checked={materials.includes(act)}
                      onChange={() => setMaterials((prev) => toggleListValue(prev, act))}
                    />
                    {act}
                  </label>
                ))}
              </div>
            </div>
            <div className="form-field full">
              <label className="field-label">Preferred days</label>
              <div className="flex flex-wrap gap-3 mt-2">
                {weekDayOptions.map((d) => (
                  <label className="check-label" key={d}>
                    <input
                      type="checkbox"
                      checked={preferredDays.includes(d)}
                      onChange={() => setPreferredDays((prev) => toggleListValue(prev, d))}
                    />
                    {d}
                  </label>
                ))}
              </div>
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
            onClick={async () => {
              const updatedDob = dob;
              const updatedStage = stage;
              const saved = await updateChild({
                name: name.trim(),
                dob: updatedDob,
                age: formatAge(updatedDob),
                stage: updatedStage,
                interests: interests
                  .split(",")
                  .map((x) => x.trim())
                  .filter(Boolean),
                languages: langs
                  .split(",")
                  .map((x) => x.trim())
                  .filter(Boolean),
                experience,
                learningStyles,
                materials,
                availableMinutes,
                preferredDays,
                goals,
                notes,
              });
              if (saved) setEdit(false);
            }}
          >
            Save profile
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <DialogContent>
          <DialogTitle>Remove {child.name}'s profile?</DialogTitle>
          <DialogDescription>
            This permanently deletes {child.name}'s profile, plans, and learning records from your
            account. This cannot be undone.
          </DialogDescription>
          <div className="action-row mt-4">
            <Button
              variant="destructive"
              disabled={deleting}
              onClick={async () => {
                setDeleting(true);
                const ok = await removeChild(child.id);
                setDeleting(false);
                if (ok) {
                  setConfirmDelete(false);
                  if (children.length <= 1) navigate({ to: "/welcome" });
                }
              }}
            >
              {deleting ? "Removing..." : "Remove profile"}
            </Button>
            <Button variant="outline" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function SettingsScreen() {
  const { child, children, history, parentName, userEmail, updateParentName, setSelectedId, removeChild, demoMode } =
    useDemo();
  const [tab, setTab] = useState("General");
  const [parentDraft, setParentDraft] = useState(parentName);
  const [editingParent, setEditingParent] = useState(false);
  const [savingParent, setSavingParent] = useState(false);
  const [framework, setFramework] = useState<string>(frameworks[0]);
  const [language, setLanguage] = useState("English");
  const [notifications, setNotifications] = useState(true);
  const [approval, setApproval] = useState(true);
  const [large, setLarge] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    setParentDraft(parentName);
  }, [parentName]);
  function exportData() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ children, history }, null, 2)], { type: "application/json" }),
    );
    a.download = "learnly-export.json";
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
              <div className="grow pr-4">
                <h3>{parentName}</h3>
                <p>{userEmail ? `Parent account · ${userEmail}` : "Parent account"}</p>
                {editingParent && (
                  <div className="action-row mt-3">
                    <input
                      className="filter-input max-w-xs"
                      aria-label="Parent name"
                      value={parentDraft}
                      onChange={(e) => setParentDraft(e.target.value)}
                      placeholder="Your name"
                    />
                    <Button
                      size="sm"
                      disabled={savingParent || !parentDraft.trim()}
                      onClick={async () => {
                        setSavingParent(true);
                        const ok = await updateParentName(parentDraft);
                        setSavingParent(false);
                        if (ok) setEditingParent(false);
                      }}
                    >
                      {savingParent ? "Saving..." : "Save name"}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setParentDraft(parentName);
                        setEditingParent(false);
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
              <div className="action-row">
                {!editingParent && (
                  <Button variant="outline" onClick={() => setEditingParent(true)}>
                    Edit profile
                  </Button>
                )}
                <Button variant="outline" onClick={() => setConfirm("password")}>
                  Change password
                </Button>
              </div>
            </div>
            <div className="settings-row">
              <div className="grow pr-4">
                <h3>Family profiles</h3>
                {children.length ? (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {children.map((c) => (
                      <div key={c.id} className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm">
                        <button
                          type="button"
                          className={`font-medium ${c.id === child.id ? "text-primary underline underline-offset-4" : ""}`}
                          onClick={() => setSelectedId(c.id)}
                        >
                          {c.name} ({c.age})
                        </button>
                        <button
                          type="button"
                          className="text-xs text-muted-foreground hover:text-destructive"
                          aria-label={`Remove ${c.name}`}
                          onClick={() => {
                            if (window.confirm(`Remove ${c.name}'s profile and records permanently?`)) {
                              void removeChild(c.id);
                            }
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>No child profiles added yet</p>
                )}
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
            <span className="status">Gemini runs through the learnly-agent Edge Function</span>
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
                Child profiles, plans, and learning notes for this account are stored in your
                Learnly database. Curated activities stay in the app library.
              </p>
            </div>
            <div className="settings-row">
              <div>
                <h3>Export your learning data</h3>
                <p>Download child profiles and the learning record loaded for this account.</p>
              </div>
              <Button variant="outline" onClick={exportData}>
                <Download />
                Export
              </Button>
            </div>
            <div className="settings-row">
              <div>
                <h3>Delete account & data</h3>
                <p>Permanent deletion is not available from this screen.</p>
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
              <h3>{demoMode ? "Portfolio demo" : "Family workspace"}</h3>
              <p>
                {demoMode
                  ? "No paid subscription, billing, or checkout is connected. All example pages are available to explore."
                  : "All early-learning planning, curated resources, and parent tools are active for your account."}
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
            {confirm === "password"
              ? "Choose a new password with at least 6 characters."
              : "Account deletion is not available from this screen."}
          </DialogDescription>
          {confirm === "password" && (
            <input
              className="filter-input"
              type="password"
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          )}
          <Button
            variant="outline"
            onClick={async () => {
              if (confirm === "password") {
                if (password.trim().length < 6) {
                  toast.error("Use at least 6 characters.");
                  return;
                }
                const { error } = await supabase.auth.updateUser({ password: password.trim() });
                if (error) {
                  toast.error(error.message);
                  return;
                }
                toast.success("Password updated");
              }
              setPassword("");
              setConfirm("");
            }}
          >
            {confirm === "password" ? "Update password" : "Understood"}
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Onboarding() {
  const {
    child,
    addChild,
    updateChild,
    parentName,
    updateParentName,
    history,
    plan,
    demoMode,
  } = useDemo();
  const nav = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const index = onboardingRoutes.findIndex((r) => r === path);
  const [parentDraft, setParentDraft] = useState(parentName === "Parent" ? "" : parentName);
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [interests, setInterests] = useState(child.interests.join(", "));
  const [experience, setExperience] = useState(child.experience ?? "");
  const [styles, setStyles] = useState<string[]>(
    child.learningStyles?.length ? child.learningStyles : [...learningStyleOptions],
  );
  const [activityTypes, setActivityTypes] = useState<string[]>(child.materials ?? []);
  const [availableMinutes, setAvailableMinutes] = useState<number>(child.availableMinutes ?? 20);
  const [preferredDays, setPreferredDays] = useState<string[]>(
    child.preferredDays?.length ? child.preferredDays : ["Mon", "Wed", "Fri"],
  );
  const [langs, setLangs] = useState<string[]>(child.languages.length ? child.languages : ["English"]);
  const [customLang, setCustomLang] = useState("");
  const [goals, setGoals] = useState(child.goals);
  const [prioritySubjects, setPrioritySubjects] = useState<string[]>(
    child.subjects?.length ? child.subjects : ["Language", "Math", "Science", "Creativity"],
  );
  const [additionalNotes, setAdditionalNotes] = useState(child.notes);
  const [framework, setFramework] = useState<string>(frameworks[0]);
  const [involvement, setInvolvement] = useState(child.involvement || "Guided together");
  const [profileDraft, setProfileDraft] = useState<LearningProfile | null>(child.learningProfile ?? null);
  const [profileStatusMsg, setProfileStatusMsg] = useState("");
  const [generating, setGenerating] = useState(false);
  const [savingStep, setSavingStep] = useState(false);

  useEffect(() => {
    if (parentName && parentName !== "Parent") {
      setParentDraft((prev) => prev || parentName);
    }
  }, [parentName]);

  useEffect(() => {
    if (!child.id) return;
    setInterests(child.interests.join(", "));
    setExperience(child.experience ?? "");
    setStyles(child.learningStyles?.length ? child.learningStyles : [...learningStyleOptions]);
    setActivityTypes(child.materials ?? []);
    setAvailableMinutes(child.availableMinutes ?? 20);
    setPreferredDays(child.preferredDays?.length ? child.preferredDays : ["Mon", "Wed", "Fri"]);
    setLangs(child.languages.length ? child.languages : ["English"]);
    setGoals(child.goals);
    setPrioritySubjects(
      child.subjects?.length ? child.subjects : ["Language", "Math", "Science", "Creativity"],
    );
    setAdditionalNotes(child.notes);
    setInvolvement(child.involvement || "Guided together");
    setProfileDraft(child.learningProfile ?? null);
  }, [child.id]);

  const titles = [
    "Welcome to your learning space",
    "Let’s start with your family",
    "Meet your little learner",
    "What makes them curious?",
    "How do they enjoy learning?",
    "A world of familiar words",
    "What matters to your family?",
    "A flexible foundation",
    "Review your learning profile",
    "Your learning space is ready",
  ];

  async function buildInitialProfileDraft() {
    setGenerating(true);
    setProfileStatusMsg("");
    try {
      const result = await requestAgent(
        buildAgentContext({
          child: {
            ...child,
            experience,
            learningStyles: styles,
            subjects: prioritySubjects,
            availableMinutes,
            preferredDays,
            materials: activityTypes,
            involvement,
            notes: additionalNotes,
          },
          action: "generate_profile",
          message: `Create an age-appropriate, non-diagnostic initial learning profile for ${child.name}.`,
          history,
          plan,
        }),
      );
      if (result.profile) {
        setProfileDraft({ ...result.profile, source: "gemini" });
        setProfileStatusMsg("Generated by Gemini for your review. Edit anything before approving.");
        return;
      }
      const starter = parentProfileFromAnswers(child);
      if (starter) setProfileDraft({ ...starter, source: "parent" });
      setProfileStatusMsg("Prepared a starter profile from your answers for review.");
    } catch (error) {
      const starter = parentProfileFromAnswers({
        ...child,
        learningStyles: styles,
        subjects: prioritySubjects,
        availableMinutes,
        preferredDays,
      });
      if (starter) setProfileDraft({ ...starter, source: "parent" });
      setProfileStatusMsg(
        error instanceof AgentError && error.code === "missing_gemini_key"
          ? "Gemini is not configured yet. Review and customize this starter profile from your answers; you can regenerate with Gemini later."
          : "Gemini could not be reached right now. Review and customize this starter profile from your answers.",
      );
    } finally {
      setGenerating(false);
    }
  }

  useEffect(() => {
    if (index === 8 && child.id && !profileDraft && !generating) {
      void buildInitialProfileDraft();
    }
  }, [index, child.id]);

  async function next() {
    setSavingStep(true);
    try {
      if (path === "/family-setup" && parentDraft.trim()) {
        await updateParentName(parentDraft);
      }

      if (path === "/add-child") {
        if (!name.trim() || !dob) return;

        if (demoMode) {
          addChild({
            id: crypto.randomUUID(),
            name: name.trim(),
            dob,
            age: formatAge(dob),
            stage: bandForMonths(ageMonths(dob)).stage,
            interests: [],
            languages: ["English"],
            goals: "",
            notes: "",
          });
        } else {
          const {
            data: { user },
            error: userError,
          } = await supabase.auth.getUser();

          if (userError || !user) {
            toast.error("Please sign in again before adding a child.");
            return;
          }

          const inserted = await insertChild(user.id, {
            name: name.trim(),
            dob,
            interests: [],
            languages: ["English"],
            goals: "",
            notes: additionalNotes,
          });

          if (inserted.error || !inserted.child) {
            toast.error(inserted.error || "Couldn't save the child. Please try again.");
            return;
          }

          addChild(inserted.child);
        }
      }

      if (path === "/child-interests" && child.id) {
        await updateChild({
          interests: interests
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean),
          experience,
        });
      }

      if (path === "/learning-preferences" && child.id) {
        await updateChild({
          learningStyles: styles,
          availableMinutes,
          preferredDays,
          materials: activityTypes,
        });
      }

      if (path === "/languages" && child.id) {
        const mergedLangs = customLang.trim()
          ? [...new Set([...langs, customLang.trim()])]
          : langs.length
            ? langs
            : ["English"];
        await updateChild({ languages: mergedLangs });
      }

      if (path === "/parent-goals" && child.id) {
        await updateChild({
          goals,
          subjects: prioritySubjects,
          notes: additionalNotes,
        });
      }

      if (path === "/curriculum-recommendation" && child.id) {
        await updateChild({
          expectations: framework,
          involvement,
        });
      }

      if (path === "/recommended-learning-path" && child.id) {
        const finalProfile: LearningProfile = profileDraft ?? {
          approach: "Short, joyful parent-led sessions guided by your child's curiosity.",
          startingLevel: "Parent-described starting point.",
          learningAreas: prioritySubjects.length ? prioritySubjects : ["Language", "Math", "Science"],
          schedule: `${availableMinutes} min on ${preferredDays.join(", ") || "flexible days"}.`,
          notes: "Approved by parent during onboarding. Educational planning profile only.",
          source: "parent",
        };
        await updateChild({
          learningProfile: finalProfile,
          onboardingComplete: true,
        });
        if (!demoMode) {
          const {
            data: { user },
          } = await supabase.auth.getUser();
          if (user) {
            await saveLearningPath(user.id, child.id, {
              title: `${child.name}'s ${child.stage} Learning Path`,
              summary: finalProfile.approach,
              status: "approved",
              payload: {
                stage: child.stage,
                areas: finalProfile.learningAreas,
                framework,
                approvedAt: new Date().toISOString(),
              },
            });
          }
        }
        toast.success("Learning profile approved and saved");
      }

      if (index === 9) {
        nav({ to: "/today" });
        return;
      }

      nav({ to: onboardingRoutes[Math.min(9, index + 1)] ?? "/complete" });
    } finally {
      setSavingStep(false);
    }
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
              {demoMode
                ? "Explore, plan, and celebrate a parent-led learning journey. This is an example workspace; changes last for your visit."
                : "Set up your family workspace and create your child’s personalized learning profile."}
            </p>
          </div>
        </div>
      )}
      {index === 1 && (
        <>
          <label className="field-label">Parent / caregiver</label>
          <input
            className="filter-input"
            value={parentDraft}
            onChange={(e) => setParentDraft(e.target.value)}
            placeholder="Your name"
          />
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
              max={todayIsoDate()}
              className="filter-input"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
          </div>
          <div className="form-field full">
            <label className="field-label">Anything helpful to know (optional)</label>
            <textarea
              className="filter-input"
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="Routines, sensory preferences, favourite times of day..."
            />
          </div>
        </div>
      )}
      {index === 3 && (
        <div className="space-y-4">
          <div>
            <label className="field-label">Interests, separated by commas</label>
            <input
              className="filter-input"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="Stories, music, building, nature..."
            />
            <div className="chip-list mt-3">
              {quickInterestOptions.map((item) => {
                const current = interests
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean);
                const selected = current.some((x) => x.toLowerCase() === item.toLowerCase());
                return (
                  <button
                    type="button"
                    key={item}
                    onClick={() => {
                      const nextList = selected
                        ? current.filter((x) => x.toLowerCase() !== item.toLowerCase())
                        : [...current, item];
                      setInterests(nextList.join(", "));
                    }}
                    className={`chip cursor-pointer ${selected ? "bg-primary text-primary-foreground" : ""}`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <label className="field-label">Current abilities or skills you’ve noticed (optional)</label>
            <textarea
              className="filter-input"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="e.g. Enjoys turning board-book pages, counts up to 10, loves sorting objects..."
            />
          </div>
        </div>
      )}
      {index === 4 && (
        <div className="space-y-6">
          <div className="flex flex-col gap-3">
            <span className="field-label">How does {child.name || "your child"} enjoy learning?</span>
            {learningStyleOptions.map((p) => (
              <label className="check-label" key={p}>
                <input
                  type="checkbox"
                  checked={styles.includes(p)}
                  onChange={() => setStyles((prev) => toggleListValue(prev, p))}
                />
                {p}
              </label>
            ))}
          </div>
          <div>
            <label className="field-label">
              Available learning time per day: {availableMinutes} minutes
            </label>
            <input
              type="range"
              min={10}
              max={90}
              step={5}
              value={availableMinutes}
              onChange={(e) => setAvailableMinutes(Number(e.target.value))}
              className="w-full accent-primary mt-2"
            />
          </div>
          <div>
            <span className="field-label">Preferred learning days</span>
            <div className="flex flex-wrap gap-3 mt-2">
              {weekDayOptions.map((d) => (
                <label className="check-label" key={d}>
                  <input
                    type="checkbox"
                    checked={preferredDays.includes(d)}
                    onChange={() => setPreferredDays((prev) => toggleListValue(prev, d))}
                  />
                  {d}
                </label>
              ))}
            </div>
          </div>
          <div>
            <span className="field-label">Preferred activity types (optional)</span>
            <div className="flex flex-wrap gap-3 mt-2">
              {activityTypeOptions.map((act) => (
                <label className="check-label" key={act}>
                  <input
                    type="checkbox"
                    checked={activityTypes.includes(act)}
                    onChange={() => setActivityTypes((prev) => toggleListValue(prev, act))}
                  />
                  {act}
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
      {index === 5 && (
        <div className="space-y-4">
          <div className="flex flex-col gap-4">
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
          <div>
            <label className="field-label">Another home language (optional)</label>
            <input
              className="filter-input"
              value={customLang}
              onChange={(e) => setCustomLang(e.target.value)}
              placeholder="e.g. Marathi, Tamil, French..."
            />
          </div>
        </div>
      )}
      {index === 6 && (
        <div className="space-y-4">
          <div>
            <label className="field-label">Your learning goals for this stage</label>
            <textarea
              className="filter-input h-28!"
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder="e.g. Build curiosity through everyday play, reading readiness, confidence with numbers..."
            />
          </div>
          <div>
            <span className="field-label">Areas you’d like to explore</span>
            <div className="flex flex-wrap gap-3 mt-2">
              {subjects.map((s) => (
                <label className="check-label" key={s.id}>
                  <input
                    type="checkbox"
                    checked={prioritySubjects.includes(s.name)}
                    onChange={() => setPrioritySubjects((prev) => toggleListValue(prev, s.name))}
                  />
                  {s.name}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="field-label">Additional notes (optional)</label>
            <textarea
              className="filter-input"
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="Anything else that helps tailor activities..."
            />
          </div>
        </div>
      )}
      {index === 7 && (
        <div className="space-y-4">
          <SelectField
            label="Reference framework"
            value={framework}
            onChange={setFramework}
            options={frameworks}
          />
          <SelectField
            label="Parent involvement style"
            value={involvement}
            onChange={setInvolvement}
            options={["Guided together", "Short parent check-ins", "Mostly independent with review"]}
          />
          <div className="info-band mt-4">
            <div>
              <h3>Skill-based, not chapter-bound</h3>
              <p>
                A flexible framework supports your family’s learning without imposing a rigid
                timetable. Next, we’ll prepare an initial learning profile for your review.
              </p>
            </div>
          </div>
        </div>
      )}
      {index === 8 && (
        <div className="space-y-4">
          <div className="info-band">
            <div>
              <h3>
                {child.name || "Your child"} · {child.stage}
              </h3>
              <p>
                {profileStatusMsg ||
                  "Review and edit the learning profile below before approving. Nothing is treated as confirmed without you."}
              </p>
            </div>
          </div>
          {generating ? (
            <p className="page-subtitle">Preparing learning profile draft...</p>
          ) : profileDraft ? (
            <div className="form-grid">
              <div className="form-field full">
                <label className="field-label">Recommended learning approach</label>
                <textarea
                  className="filter-input"
                  value={profileDraft.approach}
                  onChange={(e) => setProfileDraft({ ...profileDraft, approach: e.target.value })}
                />
              </div>
              <div className="form-field full">
                <label className="field-label">Starting point (educational context only)</label>
                <input
                  className="filter-input"
                  value={profileDraft.startingLevel}
                  onChange={(e) =>
                    setProfileDraft({ ...profileDraft, startingLevel: e.target.value })
                  }
                />
              </div>
              <div className="form-field full">
                <label className="field-label">Suggested rhythm</label>
                <input
                  className="filter-input"
                  value={profileDraft.schedule}
                  onChange={(e) => setProfileDraft({ ...profileDraft, schedule: e.target.value })}
                />
              </div>
              <div className="form-field full">
                <label className="field-label">Notes</label>
                <textarea
                  className="filter-input"
                  value={profileDraft.notes}
                  onChange={(e) => setProfileDraft({ ...profileDraft, notes: e.target.value })}
                />
              </div>
            </div>
          ) : null}
          <div className="action-row">
            <Button variant="outline" disabled={generating} onClick={buildInitialProfileDraft}>
              <Sparkles />
              {generating ? "Generating..." : "Regenerate draft"}
            </Button>
            <Button variant="outline" asChild>
              <Link to="/learning-path">Preview learning path</Link>
            </Button>
          </div>
        </div>
      )}
      {index === 9 && (
        <div className="info-band">
          <Check />
          <div>
            <h3>Room to learn. Space to grow.</h3>
            <p>
              {demoMode
                ? "Your family’s demo learning space is ready to explore."
                : `${child.name || "Your child"}’s approved learning profile is saved and ready.`}
            </p>
          </div>
        </div>
      )}
      <div className="form-actions">
        {index > 0 && (
          <Button variant="outline" asChild>
            <Link to={onboardingRoutes[Math.max(0, index - 1)] ?? "/welcome"}>Back</Link>
          </Button>
        )}
        <Button disabled={savingStep || (index === 2 && (!name.trim() || !dob))} onClick={next}>
          {savingStep
            ? "Saving..."
            : index === 8
              ? "Approve & save profile"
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
