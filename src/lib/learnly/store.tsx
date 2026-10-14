import type { LearningTest, TestAttempt } from "./assessment-model";
import { createContext, useContext, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { ageMonths, bandForMonths, calculatedAge, type AgeBandId } from "./ages";
import { printableResources } from "./resources/catalog";
import type { PrintableResource } from "./resources/types";
import {
  initialChildren,
  resources as starterResources,
  type Child,
  type PlanItem,
  type HistoryItem,
  type Resource,
  type Recommendation,
  applyRecommendation,
} from "./data";
function useDemoState() {
  const [tests, setTests] = useState<LearningTest[]>([]);
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [children, setChildren] = useState<Child[]>(initialChildren);
  const [selectedId, setSelectedId] = useState("anvi");
  const profile = children.find((c) => c.id === selectedId) ?? initialChildren[0];
  const childAge = ageMonths(profile.dob);
  const child = { ...profile, age: calculatedAge(profile.dob) };
  const [explored, setExplored] = useState<Record<string, AgeBandId>>({});
  const exploreAgeBand = explored[child.id] ?? bandForMonths(childAge).id;
  const [printables, setPrintables] = useState<PrintableResource[]>(printableResources);
  const [saved, setSaved] = useState<Record<string, string[]>>({ anvi: [], aarav: [] });
  const [plan, setPlan] = useState<PlanItem[]>([
    { id: "p1", childId: "anvi", activityId: "story-time", day: 0, status: "Completed", note: "" },
    { id: "p2", childId: "anvi", activityId: "hindi-song", day: 1, status: "Planned", note: "" },
    { id: "p3", childId: "anvi", activityId: "movement-play", day: 2, status: "Planned", note: "" },
    { id: "p4", childId: "anvi", activityId: "sink-float", day: 3, status: "Planned", note: "" },
    {
      id: "p5",
      childId: "aarav",
      activityId: "number-detective",
      day: 0,
      status: "Planned",
      note: "",
    },
  ]);
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: "h1",
      childId: "anvi",
      title: "Story Time",
      subject: "Language",
      note: "Reached for the pictures and smiled at familiar words.",
      date: "2026-09-14",
      type: "Activity",
    },
    {
      id: "h2",
      childId: "anvi",
      title: "Movement Play",
      subject: "Movement",
      note: "Reached for her favourite toy.",
      date: "2026-09-13",
      type: "Observation",
    },
    {
      id: "h3",
      childId: "anvi",
      title: "Hindi Song",
      subject: "Language",
      note: "Loved the repetition and gentle actions.",
      date: "2026-09-12",
      type: "Activity",
    },
    {
      id: "h4",
      childId: "aarav",
      title: "Number Detective",
      subject: "Math",
      note: "Explained two different strategies.",
      date: "2026-09-14",
      type: "Activity",
    },
  ]);
  const [resources, setResources] = useState<Resource[]>(starterResources);
  const [notifications, setNotifications] = useState([
    "Your weekly learning summary is ready.",
    "A little language activity for tomorrow.",
    "A new sensory-play collection to explore.",
  ]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [messages, setMessages] = useState<
    Record<string, { role: "user" | "assistant"; text: string }[]>
  >({});
  const [downloads, setDownloads] = useState<Record<string, string[]>>({});
  const toggleSave = (id: string) => {
    setSaved((s) => ({
      ...s,
      [child.id]: s[child.id]?.includes(id)
        ? (s[child.id] ?? []).filter((x) => x !== id)
        : [...(s[child.id] ?? []), id],
    }));
  };
  const addPlan = (activityId: string, day = 1, note = "") => {
    setPlan((p) => [
      ...p,
      { id: crypto.randomUUID(), childId: child.id, activityId, day, status: "Planned", note },
    ]);
    toast.success("Added to your plan");
  };
  const updatePlan = (id: string, values: Partial<PlanItem>) =>
    setPlan((p) => p.map((x) => (x.id === id && x.childId === child.id ? { ...x, ...values } : x)));
  const removePlan = (id: string) =>
    setPlan((p) => p.filter((x) => !(x.id === id && x.childId === child.id)));
  const addHistory = (values: Omit<HistoryItem, "id" | "childId" | "date">) => {
    setHistory((h) => [
      {
        ...values,
        id: crypto.randomUUID(),
        childId: child.id,
        date: new Date().toISOString().slice(0, 10),
      },
      ...h,
    ]);
    toast.success("Saved to learning history");
  };
  const updateChild = (values: Partial<Child>) => {
    setChildren((cs) => cs.map((c) => (c.id === child.id ? { ...c, ...values } : c)));
    toast.success("Profile updated");
  };
  const addChild = (values: Child) => {
    setChildren((cs) => [...cs, values]);
    setSelectedId(values.id);
    toast.success(`${values.name}'s profile is ready`);
  };
  const apply = (rec: Recommendation, approved: boolean) => {
    const item = applyRecommendation(rec, child.id, approved);
    if (!item) return;
    setPlan((p) => [...p, item]);
    setRecommendations((rs) => rs.map((r) => (r.id === rec.id ? { ...r, status: "applied" } : r)));
    toast.success("Approved and added to your plan");
  };
  return {
    tests: tests.filter((t) => t.childId === child.id),
    attempts: attempts.filter((a) => a.childId === child.id),
    addTest: (t: LearningTest) => setTests((ts) => [t, ...ts]),
    addAttempt: (a: TestAttempt) => setAttempts((as) => [a, ...as]),
    updateAttempt: (id: string, patch: Pick<TestAttempt, "manual" | "feedback">) =>
      setAttempts((as) =>
        as.map((a) => (a.id === id && a.childId === child.id ? { ...a, ...patch } : a)),
      ),
    childAge,
    exploreAgeBand,
    setExploreAgeBand: (band: AgeBandId) => setExplored((e) => ({ ...e, [child.id]: band })),
    printables: printables.filter((r) => !r.childId || r.childId === child.id),
    addPrintable: (r: PrintableResource) =>
      setPrintables((rs) =>
        rs.some((x) => x.id === r.id) ? rs.map((x) => (x.id === r.id ? r : x)) : [r, ...rs],
      ),
    children,
    child,
    setSelectedId,
    saved: saved[child.id] ?? [],
    toggleSave,
    plan: plan.filter((p) => p.childId === child.id),
    allPlan: plan,
    addPlan,
    updatePlan,
    removePlan,
    history: history.filter((h) => h.childId === child.id),
    addHistory,
    resources: resources.filter((r) => !r.childId || r.childId === child.id),
    addResource: (r: Resource) => setResources((rs) => [r, ...rs]),
    messages,
    setMessages,
    downloaded: downloads[child.id] ?? [],
    markDownloaded: (id: string) =>
      setDownloads((ds) => ({ ...ds, [child.id]: [...(ds[child.id] ?? []), id] })),
    notifications,
    setNotifications,
    recommendations: recommendations.filter((r) => r.childId === child.id),
    addRecommendation: (r: Recommendation) => setRecommendations((rs) => [...rs, r]),
    apply,
    updateChild,
    addChild,
  };
}
type DemoState = ReturnType<typeof useDemoState>;
const Context = createContext<DemoState | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const state = useDemoState();
  return <Context.Provider value={state}>{children}</Context.Provider>;
}
export function useDemo() {
  const value = useContext(Context);
  if (!value) throw new Error("Learnly provider missing");
  return value;
}
