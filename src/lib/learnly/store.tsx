import type { LearningTest, TestAttempt } from "./assessment-model";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { ageMonths, bandForMonths, calculatedAge, type AgeBandId } from "./ages";
import { addDays, dayIndexInWeek, startOfWeekIso, todayIsoDate } from "./dates";
import { printableResources } from "./resources/catalog";
import type { PrintableResource } from "./resources/types";
import { supabase } from "@/lib/supabase";
import {
  emptyChild,
  initialChildren,
  resources as starterResources,
  type Child,
  type PlanItem,
  type HistoryItem,
  type Resource,
  type Recommendation,
  applyRecommendation,
} from "./data";
import {
  deleteChildRecord,
  deletePlanItem,
  deriveParentName,
  ensureParentProfile,
  fetchChildren,
  fetchWorkspace,
  insertAssessment,
  insertAttempt,
  insertGeneratedActivity,
  insertHistory,
  insertMessage,
  insertPlanItem,
  insertRecommendation,
  markRecommendation,
  resolveChildren,
  saveChild,
  updatePlanItem,
  upsertParentProfile,
} from "./persistence";

const demoMode = import.meta.env["VITE_LEARNLY_DEMO"] === "true";

function useDemoState(demoSeed = false) {
  const isolatedDemo = demoSeed;
  const [tests, setTests] = useState<LearningTest[]>([]);
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  const [children, setChildren] = useState<Child[]>(isolatedDemo ? initialChildren : []);
  const [selectedId, setSelectedIdState] = useState(isolatedDemo ? "anvi" : "");
  const [childrenLoading, setChildrenLoading] = useState(!isolatedDemo);
  const [migrationRequired, setMigrationRequired] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [parentName, setParentName] = useState(isolatedDemo ? "Komal" : "Parent");
  const userIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (isolatedDemo) {
      setChildren(resolveChildren({ demo: true, userId: null, rows: [] }));
      setChildrenLoading(false);
      return;
    }

    let cancelled = false;

    async function loadUserWorkspace(userId: string, email: string, fallbackName: string, userObj: Parameters<typeof ensureParentProfile>[0]) {
      userIdRef.current = userId;
      setIsAuthenticated(true);
      setUserEmail(email);

      try {
        const [profileRes, loaded, workspace] = await Promise.all([
          ensureParentProfile(userObj),
          fetchChildren(userId),
          fetchWorkspace(userId),
        ]);
        if (cancelled) return;

        // Authenticated accounts strictly never fall back to demo children.
        const rows = resolveChildren({ demo: false, userId, rows: loaded.children });
        setMigrationRequired(loaded.migrationRequired || workspace.migrationRequired || profileRes.migrationRequired);
        setChildren(rows);
        const stored = localStorage.getItem(`learnly-selected-${userId}`);
        setSelectedIdState(stored && rows.some((child) => child.id === stored) ? stored : (rows[0]?.id ?? ""));

        setPlan(workspace.plan);
        setHistory(workspace.history);
        setRecommendations(workspace.recommendations);
        setMessages(workspace.messages);
        if (workspace.resources.length) {
          setResources([
            ...workspace.resources,
            ...starterResources.filter((resource) => !workspace.resources.some((item) => item.id === resource.id)),
          ]);
        } else {
          setResources(starterResources);
        }
        setTests(workspace.tests.filter(Boolean));
        setAttempts(workspace.attempts.filter(Boolean));
        setParentName(profileRes.fullName || fallbackName);
      } catch (error) {
        console.error("Failed to load family data:", error);
        if (!cancelled) {
          setChildren([]);
          setSelectedIdState("");
          setParentName(fallbackName);
        }
      } finally {
        if (!cancelled) setChildrenLoading(false);
      }
    }

    function resetSignedOutState() {
      userIdRef.current = null;
      setIsAuthenticated(false);
      setUserEmail("");
      if (demoMode) {
        setChildren(resolveChildren({ demo: true, userId: null, rows: [] }));
        setSelectedIdState("anvi");
        setParentName("Komal");
      } else {
        setChildren([]);
        setSelectedIdState("");
        setPlan([]);
        setHistory([]);
        setRecommendations([]);
        setMessages({});
        setTests([]);
        setAttempts([]);
        setNotifications([]);
        setResources(starterResources);
        setParentName("Parent");
      }
      setChildrenLoading(false);
    }

    async function loadInitial() {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (cancelled) return;
      if (userError || !user) {
        resetSignedOutState();
        return;
      }

      await loadUserWorkspace(user.id, user.email ?? "", deriveParentName(user), user);
    }

    void loadInitial();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (cancelled) return;
      if (!session?.user) {
        resetSignedOutState();
        return;
      }
      if (event === "SIGNED_IN" || event === "USER_UPDATED" || userIdRef.current !== session.user.id) {
        setChildrenLoading(true);
        void loadUserWorkspace(
          session.user.id,
          session.user.email ?? "",
          deriveParentName(session.user),
          session.user,
        );
      }
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [isolatedDemo]);

  const profile = children.find((child) => child.id === selectedId) ?? children[0] ?? emptyChild;
  const childAge = ageMonths(profile.dob);
  const child = { ...profile, age: profile.dob ? calculatedAge(profile.dob) : "" };
  const [explored, setExplored] = useState<Record<string, AgeBandId>>({});
  const exploreAgeBand = explored[child.id] ?? bandForMonths(childAge).id;
  const [printables, setPrintables] = useState<PrintableResource[]>(printableResources);
  const [saved, setSaved] = useState<Record<string, string[]>>({});
  const [plan, setPlan] = useState<PlanItem[]>(
    isolatedDemo
      ? [
          { id: "p1", childId: "anvi", activityId: "story-time", day: 0, status: "Completed", note: "" },
          { id: "p2", childId: "anvi", activityId: "hindi-song", day: 1, status: "Planned", note: "" },
          { id: "p3", childId: "anvi", activityId: "movement-play", day: 2, status: "Planned", note: "" },
          { id: "p4", childId: "anvi", activityId: "sink-float", day: 3, status: "Planned", note: "" },
          { id: "p5", childId: "aarav", activityId: "number-detective", day: 0, status: "Planned", note: "" },
        ]
      : [],
  );
  const [history, setHistory] = useState<HistoryItem[]>(
    isolatedDemo
      ? [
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
        ]
      : [],
  );
  const [resources, setResources] = useState<Resource[]>(starterResources);
  const [notifications, setNotifications] = useState(
    isolatedDemo
      ? [
          "Your weekly learning summary is ready.",
          "A little language activity for tomorrow.",
          "A new sensory-play collection to explore.",
        ]
      : [],
  );
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [messages, setMessages] = useState<Record<string, { role: "user" | "assistant"; text: string }[]>>({});
  const [downloads, setDownloads] = useState<Record<string, string[]>>({});

  const setSelectedId = (id: string) => {
    setSelectedIdState(id);
    if (userIdRef.current) localStorage.setItem(`learnly-selected-${userIdRef.current}`, id);
  };

  const remember = (error: { message: string } | null, fallback: string) => {
    if (!error) return;
    if (/relation|schema cache|column/i.test(error.message)) {
      setMigrationRequired(true);
      return;
    }
    toast.error(fallback);
  };

  const toggleSave = (id: string) => {
    setSaved((current) => ({
      ...current,
      [child.id]: current[child.id]?.includes(id)
        ? (current[child.id] ?? []).filter((item) => item !== id)
        : [...(current[child.id] ?? []), id],
    }));
  };

  const addPlan = (
    activityId: string,
    dayOrDate: number | string = 1,
    note = "",
    extras?: Partial<Omit<PlanItem, "id" | "childId" | "activityId" | "day" | "note">>,
  ) => {
    if (!child.id) return;
    const monday = startOfWeekIso(todayIsoDate());
    const plannedDate =
      typeof dayOrDate === "string"
        ? dayOrDate
        : addDays(monday, Math.max(0, Math.min(6, dayOrDate)));
    const day = typeof dayOrDate === "string" ? dayIndexInWeek(dayOrDate) : dayOrDate;
    const item: PlanItem = {
      id: crypto.randomUUID(),
      childId: child.id,
      activityId,
      day,
      plannedDate,
      weekStart: startOfWeekIso(plannedDate),
      status: extras?.status ?? "Planned",
      note,
      ...extras,
    };
    setPlan((current) => [...current, item]);
    toast.success("Added to your plan");
    if (!isolatedDemo && userIdRef.current) {
      void insertPlanItem(userIdRef.current, item).then((error) => remember(error, "Couldn't save that plan item."));
    }
  };

  const updatePlan = (id: string, values: Partial<PlanItem>) => {
    setPlan((current) =>
      current.map((item) => (item.id === id && item.childId === child.id ? { ...item, ...values } : item)),
    );
    if (!isolatedDemo && userIdRef.current && child.id) {
      void updatePlanItem(userIdRef.current, child.id, id, values).then((error) =>
        remember(error, "Couldn't update that plan item."),
      );
    }
  };

  const removePlan = (id: string) => {
    setPlan((current) => current.filter((item) => !(item.id === id && item.childId === child.id)));
    if (!isolatedDemo && userIdRef.current && child.id) {
      void deletePlanItem(userIdRef.current, child.id, id).then((error) =>
        remember(error, "Couldn't remove that plan item."),
      );
    }
  };

  const addHistory = (values: Omit<HistoryItem, "id" | "childId" | "date"> & { date?: string }) => {
    if (!child.id) return;
    const item: HistoryItem = {
      ...values,
      id: crypto.randomUUID(),
      childId: child.id,
      date: values.date ?? todayIsoDate(),
    };
    setHistory((current) => [item, ...current]);
    toast.success("Saved to learning history");
    if (!isolatedDemo && userIdRef.current) {
      void insertHistory(userIdRef.current, item).then((error) => remember(error, "Couldn't save that learning moment."));
    }
  };

  const updateChild = async (values: Partial<Child>) => {
    const next = { ...child, ...values };
    if (!isolatedDemo && userIdRef.current && child.id) {
      const savedChild = await saveChild(userIdRef.current, next);
      if (!savedChild.ok) {
        toast.error(savedChild.message || "Couldn't save the profile.");
        return false;
      }
      if (savedChild.migrationRequired) {
        setMigrationRequired(true);
        toast.message(savedChild.message);
      }
    }
    setChildren((current) => current.map((item) => (item.id === child.id ? { ...item, ...values } : item)));
    if (!values.learningProfile) toast.success("Profile updated");
    return true;
  };

  const addChild = (values: Child) => {
    setChildren((current) => [...current.filter((item) => item.id !== values.id), values]);
    setSelectedId(values.id);
    toast.success(`${values.name}'s profile is ready`);
  };

  const removeChild = async (childId: string) => {
    if (!childId) return false;
    if (!isolatedDemo && userIdRef.current) {
      const deleted = await deleteChildRecord(userIdRef.current, childId);
      if (!deleted.ok) {
        toast.error(deleted.message || "Couldn't remove that child profile.");
        return false;
      }
    }
    const remaining = children.filter((item) => item.id !== childId);
    setChildren(remaining);
    setPlan((current) => current.filter((item) => item.childId !== childId));
    setHistory((current) => current.filter((item) => item.childId !== childId));
    setRecommendations((current) => current.filter((item) => item.childId !== childId));
    setTests((current) => current.filter((item) => item.childId !== childId));
    setAttempts((current) => current.filter((item) => item.childId !== childId));
    setMessages((current) => {
      const copy = { ...current };
      delete copy[childId];
      return copy;
    });
    if (selectedId === childId) {
      setSelectedId(remaining[0]?.id ?? "");
    }
    toast.success("Child profile removed");
    return true;
  };

  const apply = (rec: Recommendation, approved: boolean) => {
    const item = applyRecommendation(rec, child.id, approved);
    if (!item || !child.id) return;
    const stored = { ...item, id: crypto.randomUUID() };
    setPlan((current) => [...current, stored]);
    setRecommendations((current) =>
      current.map((recommendation) =>
        recommendation.id === rec.id ? { ...recommendation, status: "applied" } : recommendation,
      ),
    );
    toast.success("Approved and added to your plan");
    if (!isolatedDemo && userIdRef.current) {
      void insertPlanItem(userIdRef.current, stored).then((error) => remember(error, "Couldn't save the approved activity."));
      void markRecommendation(userIdRef.current, child.id, rec.id, "applied");
    }
  };

  const addRecommendation = (recommendation: Recommendation) => {
    setRecommendations((current) => [...current, recommendation]);
    if (!isolatedDemo && userIdRef.current) {
      void insertRecommendation(userIdRef.current, recommendation).then((error) =>
        remember(error, "Couldn't save that recommendation."),
      );
    }
  };

  const rememberMessages = (childId: string, entries: { role: "user" | "assistant"; text: string }[]) => {
    setMessages((current) => ({ ...current, [childId]: [...(current[childId] ?? []), ...entries] }));
    if (!isolatedDemo && userIdRef.current) {
      for (const entry of entries) {
        void insertMessage(userIdRef.current, childId, entry.role, entry.text);
      }
    }
  };

  const rememberGenerated = (resource: Resource) => {
    setResources((current) => [resource, ...current.filter((item) => item.id !== resource.id)]);
    if (!isolatedDemo && userIdRef.current && resource.childId) {
      void insertGeneratedActivity(userIdRef.current, resource.childId, {
        id: resource.id,
        title: resource.title,
        subject: resource.subject,
        description: resource.description,
        language: resource.language,
        instructions: resource.content ?? resource.description,
      }).then((error) => remember(error, "Couldn't save that suggested activity."));
    }
  };

  const updateParentName = async (nextName: string) => {
    const trimmed = nextName.trim();
    if (!trimmed) {
      toast.error("Please enter a parent name.");
      return false;
    }
    if (!isolatedDemo && userIdRef.current) {
      const result = await upsertParentProfile(userIdRef.current, trimmed);
      if (!result.ok) {
        toast.error(result.message || "Couldn't update parent profile.");
        return false;
      }
      if (result.migrationRequired) setMigrationRequired(true);
    }
    setParentName(trimmed);
    toast.success("Parent profile updated");
    return true;
  };

  const activeDemoMode = isolatedDemo || (!isAuthenticated && demoMode);

  return {
    demoMode: activeDemoMode,
    isAuthenticated,
    userEmail,
    migrationRequired,
    parentName,
    updateParentName,
    tests: tests.filter((test) => test.childId === child.id),
    attempts: attempts.filter((attempt) => attempt.childId === child.id),
    addTest: (test: LearningTest) => {
      setTests((current) => [test, ...current]);
      if (!isolatedDemo && userIdRef.current) {
        void insertAssessment(userIdRef.current, test).then((error) => remember(error, "Couldn't save that assessment."));
      }
    },
    addAttempt: (attempt: TestAttempt) => {
      setAttempts((current) => [attempt, ...current]);
      if (!isolatedDemo && userIdRef.current) {
        void insertAttempt(userIdRef.current, attempt).then((error) =>
          remember(error, "Couldn't save that assessment attempt."),
        );
      }
    },
    updateAttempt: (id: string, patch: Pick<TestAttempt, "manual" | "feedback">) =>
      setAttempts((current) =>
        current.map((attempt) => (attempt.id === id && attempt.childId === child.id ? { ...attempt, ...patch } : attempt)),
      ),
    childAge,
    exploreAgeBand,
    setExploreAgeBand: (band: AgeBandId) => setExplored((current) => ({ ...current, [child.id]: band })),
    printables: printables.filter((resource) => !resource.childId || resource.childId === child.id),
    addPrintable: (resource: PrintableResource) =>
      setPrintables((current) =>
        current.some((item) => item.id === resource.id)
          ? current.map((item) => (item.id === resource.id ? resource : item))
          : [resource, ...current],
      ),
    childrenLoading,
    children,
    child,
    setSelectedId,
    saved: saved[child.id] ?? [],
    toggleSave,
    plan: plan.filter((item) => item.childId === child.id),
    allPlan: plan,
    addPlan,
    updatePlan,
    removePlan,
    history: history.filter((item) => item.childId === child.id),
    addHistory,
    resources: resources.filter((resource) => !resource.childId || resource.childId === child.id),
    addResource: (resource: Resource) => setResources((current) => [resource, ...current]),
    rememberGenerated,
    messages,
    setMessages,
    rememberMessages,
    downloaded: downloads[child.id] ?? [],
    markDownloaded: (id: string) =>
      setDownloads((current) => ({ ...current, [child.id]: [...(current[child.id] ?? []), id] })),
    notifications,
    setNotifications,
    recommendations: recommendations.filter((recommendation) => recommendation.childId === child.id),
    addRecommendation,
    apply,
    updateChild,
    addChild,
    removeChild,
  };
}

type DemoState = ReturnType<typeof useDemoState>;
const Context = createContext<DemoState | null>(null);

export function DemoProvider({ children, demoSeed = false }: { children: ReactNode; demoSeed?: boolean }) {
  const state = useDemoState(demoSeed);

  if (state.childrenLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading your family profiles...</p>
      </div>
    );
  }

  return <Context.Provider value={state}>{children}</Context.Provider>;
}

export function useDemo() {
  const value = useContext(Context);
  if (!value) throw new Error("Learnly provider missing");
  return value;
}
