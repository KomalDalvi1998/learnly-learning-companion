import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { ageMonths, bandForMonths, calculatedAge } from "./ages";
import {
  emptyChild,
  initialChildren,
  type Child,
  type HistoryItem,
  type LearningProfile,
  type PlanItem,
  type Recommendation,
  type Resource,
} from "./data";
import type { LearningTest, TestAttempt } from "./assessment-model";

export { emptyChild };

export function resolveChildren(input: {
  demo: boolean;
  userId: string | null;
  rows: Child[];
}): Child[] {
  if (input.userId) return input.rows;
  if (input.demo) return initialChildren;
  return [];
}

export function deriveParentName(user: Pick<User, "email" | "user_metadata">): string {
  const meta = user.user_metadata as Record<string, unknown> | undefined;
  const fromMeta = typeof meta?.["full_name"] === "string" ? meta["full_name"].trim() : "";
  if (fromMeta) return fromMeta;
  const fromEmail = user.email?.split("@")[0]?.trim() ?? "";
  return fromEmail || "Parent";
}

export async function fetchParentProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    if (missingSchema(error.message) || /profiles/i.test(error.message)) {
      return { fullName: null as string | null, migrationRequired: true };
    }
    return { fullName: null as string | null, migrationRequired: false };
  }

  const row = data as Record<string, unknown> | null;
  const fullName = typeof row?.["full_name"] === "string" ? row["full_name"].trim() : "";
  return { fullName: fullName || null, migrationRequired: false };
}

export async function ensureParentProfile(user: User, preferredName?: string) {
  const fallbackName = preferredName?.trim() || deriveParentName(user);
  const existing = await fetchParentProfile(user.id);
  if (existing.fullName) {
    return { fullName: existing.fullName, migrationRequired: existing.migrationRequired };
  }
  if (existing.migrationRequired) {
    return { fullName: fallbackName, migrationRequired: true };
  }

  const { error } = await supabase
    .from("profiles")
    .upsert({ id: user.id, full_name: fallbackName }, { onConflict: "id" });

  if (error) {
    return {
      fullName: fallbackName,
      migrationRequired: missingSchema(error.message) || /profiles/i.test(error.message),
    };
  }
  return { fullName: fallbackName, migrationRequired: false };
}

export async function upsertParentProfile(userId: string, fullName: string) {
  const trimmed = fullName.trim();
  if (!trimmed) return { ok: false, message: "Please enter a parent name." };

  const authUpdate = await supabase.auth.updateUser({
    data: { full_name: trimmed },
  });

  const { error } = await supabase
    .from("profiles")
    .upsert({ id: userId, full_name: trimmed }, { onConflict: "id" });

  if (error) {
    if (missingSchema(error.message) || /profiles/i.test(error.message)) {
      return {
        ok: !authUpdate.error,
        migrationRequired: true,
        message: authUpdate.error ? authUpdate.error.message : "",
      };
    }
    return { ok: false, migrationRequired: false, message: error.message };
  }

  return {
    ok: !authUpdate.error,
    migrationRequired: false,
    message: authUpdate.error?.message ?? "",
  };
}

export function recordsForChild<T extends { childId: string }>(rows: T[], childId: string) {
  return rows.filter((row) => row.childId === childId);
}

function asStrings(value: unknown) {
  return Array.isArray(value) ? value.map(String) : [];
}

function isProfile(value: unknown): value is LearningProfile {
  if (!value || typeof value !== "object") return false;
  const profile = value as LearningProfile;
  return (
    typeof profile.approach === "string" &&
    typeof profile.startingLevel === "string" &&
    Array.isArray(profile.learningAreas) &&
    typeof profile.schedule === "string" &&
    (profile.source === "gemini" || profile.source === "parent")
  );
}

export function childFromRow(row: Record<string, unknown>): Child {
  const dob = String(row["dob"] ?? "");
  return {
    id: String(row["id"] ?? ""),
    name: String(row["name"] ?? ""),
    dob,
    age: dob ? calculatedAge(dob) : "",
    stage: dob ? bandForMonths(ageMonths(dob)).stage : "Explore",
    interests: asStrings(row["interests"]),
    languages: asStrings(row["languages"]),
    goals: String(row["goals"] ?? ""),
    notes: String(row["notes"] ?? ""),
  };
}

function applyProfile(child: Child, row: Record<string, unknown>): Child {
  return {
    ...child,
    experience: String(row["experience"] ?? child.experience ?? ""),
    learningStyles: asStrings(row["learning_styles"]),
    subjects: asStrings(row["subjects"]),
    expectations: String(row["expectations"] ?? ""),
    supportAreas: asStrings(row["support_areas"]),
    availableMinutes: typeof row["available_minutes"] === "number" ? row["available_minutes"] : null,
    preferredDays: asStrings(row["preferred_days"]),
    materials: asStrings(row["materials"]),
    involvement: String(row["involvement"] ?? ""),
    onboardingComplete: Boolean(row["onboarding_complete"]),
    learningProfile: isProfile(row["learning_profile"]) ? row["learning_profile"] : null,
  };
}

function missingSchema(message: string) {
  return /column|relation|schema cache|profiles|child_profiles|plan_items|learning_events|learning_paths|ai_recommendations|ai_messages|generated_activities|assessment_records|assessment_attempts/i.test(
    message,
  );
}

const childExtended = "id, name, dob, interests, languages, goals, notes, created_at";
const childBase = "id, name, dob, interests, created_at";

export async function fetchChildren(userId: string) {
  let migrationRequired = false;
  let rowsData: Record<string, unknown>[] = [];
  const extendedResult = await supabase
    .from("children")
    .select(childExtended)
    .eq("parent_id", userId)
    .order("created_at", { ascending: true });

  if (extendedResult.error && missingSchema(extendedResult.error.message)) {
    migrationRequired = true;
    const baseResult = await supabase
      .from("children")
      .select(childBase)
      .eq("parent_id", userId)
      .order("created_at", { ascending: true });
    if (baseResult.error) throw new Error(baseResult.error.message);
    rowsData = (baseResult.data ?? []) as Record<string, unknown>[];
  } else if (extendedResult.error) {
    throw new Error(extendedResult.error.message);
  } else {
    rowsData = (extendedResult.data ?? []) as Record<string, unknown>[];
  }

  const children = rowsData.map(childFromRow);
  const profiles = await supabase.from("child_profiles").select("*").eq("parent_id", userId);

  if (profiles.error) {
    if (missingSchema(profiles.error.message)) migrationRequired = true;
    else throw new Error(profiles.error.message);
    return { children, migrationRequired };
  }

  const merged = children.map((child) => {
    const profile = ((profiles.data ?? []) as Record<string, unknown>[]).find(
      (row) => row["child_id"] === child.id,
    );
    return profile ? applyProfile(child, profile) : child;
  });

  return { children: merged, migrationRequired };
}

export async function insertChild(
  userId: string,
  values: { name: string; dob: string; interests?: string[]; languages?: string[]; goals?: string; notes?: string },
) {
  const core = {
    parent_id: userId,
    name: values.name,
    dob: values.dob,
    interests: values.interests ?? [],
  };
  const extended = {
    ...core,
    languages: values.languages ?? [],
    goals: values.goals ?? "",
    notes: values.notes ?? "",
  };

  let createdData: Record<string, unknown> | null = null;
  const extendedInsert = await supabase.from("children").insert(extended).select(childExtended).single();
  if (extendedInsert.error && missingSchema(extendedInsert.error.message)) {
    const baseInsert = await supabase.from("children").insert(core).select(childBase).single();
    if (baseInsert.error || !baseInsert.data) {
      return { child: null as Child | null, error: baseInsert.error?.message ?? "Couldn't save the child." };
    }
    createdData = baseInsert.data as Record<string, unknown>;
  } else if (extendedInsert.error || !extendedInsert.data) {
    return { child: null as Child | null, error: extendedInsert.error?.message ?? "Couldn't save the child." };
  } else {
    createdData = extendedInsert.data as Record<string, unknown>;
  }
  return { child: childFromRow(createdData), error: null };
}

export async function saveChild(userId: string, child: Child) {
  const core = { name: child.name, dob: child.dob, interests: child.interests };
  const extended = { ...core, languages: child.languages, goals: child.goals, notes: child.notes };
  let updated = await supabase
    .from("children")
    .update(extended)
    .eq("id", child.id)
    .eq("parent_id", userId)
    .select("id")
    .single();

  if (updated.error && missingSchema(updated.error.message)) {
    updated = await supabase
      .from("children")
      .update(core)
      .eq("id", child.id)
      .eq("parent_id", userId)
      .select("id")
      .single();
  }

  if (updated.error) return { ok: false, migrationRequired: false, message: updated.error.message };

  const profile = {
    child_id: child.id,
    parent_id: userId,
    experience: child.experience ?? "",
    learning_styles: child.learningStyles ?? [],
    subjects: child.subjects ?? [],
    expectations: child.expectations ?? "",
    support_areas: child.supportAreas ?? [],
    available_minutes: child.availableMinutes ?? null,
    preferred_days: child.preferredDays ?? [],
    materials: child.materials ?? [],
    involvement: child.involvement ?? "",
    onboarding_complete: Boolean(child.onboardingComplete),
    learning_profile: child.learningProfile ?? null,
    updated_at: new Date().toISOString(),
  };

  const saved = await supabase.from("child_profiles").upsert(profile, { onConflict: "child_id" });
  if (saved.error) {
    if (missingSchema(saved.error.message)) {
      return {
        ok: true,
        migrationRequired: true,
        message: "Basic details were saved. Apply the learning migration to keep the full profile.",
      };
    }
    return { ok: false, migrationRequired: false, message: saved.error.message };
  }

  return { ok: true, migrationRequired: false, message: "" };
}

export async function deleteChildRecord(userId: string, childId: string) {
  const { error } = await supabase
    .from("children")
    .delete()
    .eq("id", childId)
    .eq("parent_id", userId);
  if (error) return { ok: false, message: error.message };
  return { ok: true, message: "" };
}

function mapPlan(row: Record<string, unknown>): PlanItem {
  const status = String(row["status"] ?? "Planned");
  const plannedDate =
    typeof row["planned_date"] === "string" && row["planned_date"]
      ? row["planned_date"].slice(0, 10)
      : undefined;
  const item: PlanItem = {
    id: String(row["id"]),
    childId: String(row["child_id"]),
    activityId: String(row["activity_id"]),
    day: Number(row["day"] ?? 0),
    status: status === "Completed" || status === "Postponed" || status === "Skipped" ? status : "Planned",
    note: String(row["note"] ?? ""),
  };
  if (plannedDate) item.plannedDate = plannedDate;
  if (typeof row["title"] === "string" && row["title"]) item.title = row["title"];
  if (typeof row["domain"] === "string" && row["domain"]) item.subject = row["domain"];
  if (typeof row["description"] === "string" && row["description"]) item.description = row["description"];
  if (typeof row["objective"] === "string" && row["objective"]) item.objective = row["objective"];
  if (Array.isArray(row["materials"])) item.materials = row["materials"].map(String);
  if (Array.isArray(row["instructions"])) item.instructions = row["instructions"].map(String);
  if (typeof row["estimated_minutes"] === "number") item.minutes = row["estimated_minutes"];
  if (typeof row["difficulty"] === "string" && row["difficulty"]) item.difficulty = row["difficulty"];
  if (typeof row["parent_involvement"] === "string" && row["parent_involvement"]) {
    item.parentInvolvement = row["parent_involvement"];
  }
  if (typeof row["supervision_flag"] === "boolean") item.supervisionRequired = row["supervision_flag"];
  return item;
}

export async function fetchWorkspace(userId: string) {
  const [plans, history, recommendations, messages, generated, tests, attempts] = await Promise.all([
    supabase.from("plan_items").select("*").eq("parent_id", userId),
    supabase.from("learning_events").select("*").eq("parent_id", userId),
    supabase.from("ai_recommendations").select("*").eq("parent_id", userId),
    supabase.from("ai_messages").select("*").eq("parent_id", userId).order("created_at", { ascending: true }),
    supabase.from("generated_activities").select("*").eq("parent_id", userId),
    supabase.from("assessment_records").select("*").eq("parent_id", userId),
    supabase.from("assessment_attempts").select("*").eq("parent_id", userId),
  ]);

  const responses = [plans, history, recommendations, messages, generated, tests, attempts];
  const migrationRequired = responses.some((result) => result.error && missingSchema(result.error.message));
  const hardError = responses.find((result) => result.error && !missingSchema(result.error.message));
  if (hardError?.error) throw new Error(hardError.error.message);

  const messageMap: Record<string, { role: "user" | "assistant"; text: string }[]> = {};
  for (const row of (messages.data ?? []) as Record<string, unknown>[]) {
    const childId = String(row["child_id"]);
    const role = row["role"] === "assistant" ? "assistant" : "user";
    messageMap[childId] = [...(messageMap[childId] ?? []), { role, text: String(row["body"] ?? "") }];
  }

  return {
    migrationRequired,
    plan: ((plans.data ?? []) as Record<string, unknown>[]).map(mapPlan),
    history: ((history.data ?? []) as Record<string, unknown>[]).map(
      (row): HistoryItem => ({
        id: String(row["id"]),
        childId: String(row["child_id"]),
        title: String(row["title"] ?? ""),
        subject: String(row["subject"] ?? ""),
        note: String(row["note"] ?? ""),
        date: String(row["happened_on"] ?? "").slice(0, 10),
        type: String(row["kind"] ?? "Activity"),
      }),
    ),
    recommendations: ((recommendations.data ?? []) as Record<string, unknown>[]).map(
      (row): Recommendation => {
        const status = row["status"];
        return {
          id: String(row["id"]),
          childId: String(row["child_id"]),
          activityId: String(row["activity_id"]),
          title: String(row["title"] ?? ""),
          why: String(row["why"] ?? ""),
          status:
            status === "approved" || status === "rejected" || status === "applied"
              ? status
              : "pending",
        };
      },
    ),
    messages: messageMap,
    resources: ((generated.data ?? []) as Record<string, unknown>[]).map(
      (row): Resource => ({
        id: String(row["id"]),
        childId: String(row["child_id"]),
        title: String(row["title"] ?? "Suggested activity"),
        type: "AI suggestion",
        subject: String(row["subject"] ?? "Learning"),
        description: String(row["description"] ?? ""),
        pages: 0,
        language: String(row["language"] ?? "English"),
        content: String(row["instructions"] ?? ""),
      }),
    ),
    tests: ((tests.data ?? []) as Record<string, unknown>[]).map((row) => row["payload"] as LearningTest),
    attempts: ((attempts.data ?? []) as Record<string, unknown>[]).map((row) => row["payload"] as TestAttempt),
  };
}

export async function insertPlanItem(userId: string, item: PlanItem) {
  const base = {
    id: item.id,
    child_id: item.childId,
    parent_id: userId,
    activity_id: item.activityId,
    day: item.day,
    status: item.status,
    note: item.note,
  };
  const extended = {
    ...base,
    planned_date: item.plannedDate ?? null,
    title: item.title ?? null,
    domain: item.subject ?? null,
    description: item.description ?? null,
    objective: item.objective ?? null,
    materials: item.materials ?? null,
    instructions: item.instructions ?? null,
    estimated_minutes: item.minutes ?? null,
    difficulty: item.difficulty ?? null,
    parent_involvement: item.parentInvolvement ?? null,
    supervision_flag: item.supervisionRequired ?? false,
  };
  const { error } = await supabase.from("plan_items").insert(extended);
  if (error && /column|schema cache/i.test(error.message)) {
    const fallback = await supabase.from("plan_items").insert(base);
    return fallback.error;
  }
  return error;
}

export async function updatePlanItem(userId: string, childId: string, id: string, values: Partial<PlanItem>) {
  const patch: Record<string, unknown> = {};
  if (values.day !== undefined) patch["day"] = values.day;
  if (values.plannedDate !== undefined) patch["planned_date"] = values.plannedDate;
  if (values.status) patch["status"] = values.status;
  if (values.note !== undefined) patch["note"] = values.note;
  if (values.activityId) patch["activity_id"] = values.activityId;
  if (values.minutes !== undefined) patch["estimated_minutes"] = values.minutes;
  if (values.difficulty !== undefined) patch["difficulty"] = values.difficulty;
  const { error } = await supabase
    .from("plan_items")
    .update(patch)
    .eq("id", id)
    .eq("child_id", childId)
    .eq("parent_id", userId);
  if (error && /column|schema cache/i.test(error.message)) {
    const basePatch: Record<string, unknown> = {};
    if (values.day !== undefined) basePatch["day"] = values.day;
    if (values.status) basePatch["status"] = values.status;
    if (values.note !== undefined) basePatch["note"] = values.note;
    if (values.activityId) basePatch["activity_id"] = values.activityId;
    if (!Object.keys(basePatch).length) return null;
    const fallback = await supabase
      .from("plan_items")
      .update(basePatch)
      .eq("id", id)
      .eq("child_id", childId)
      .eq("parent_id", userId);
    return fallback.error;
  }
  return error;
}

export async function deletePlanItem(userId: string, childId: string, id: string) {
  const { error } = await supabase
    .from("plan_items")
    .delete()
    .eq("id", id)
    .eq("child_id", childId)
    .eq("parent_id", userId);
  return error;
}

export async function insertHistory(userId: string, item: HistoryItem) {
  const { error } = await supabase.from("learning_events").insert({
    id: item.id,
    child_id: item.childId,
    parent_id: userId,
    title: item.title,
    subject: item.subject,
    note: item.note,
    happened_on: item.date,
    kind: item.type,
  });
  return error;
}

export async function insertRecommendation(userId: string, item: Recommendation) {
  const { error } = await supabase.from("ai_recommendations").insert({
    id: item.id,
    child_id: item.childId,
    parent_id: userId,
    activity_id: item.activityId,
    title: item.title,
    why: item.why,
    status: item.status,
  });
  return error;
}

export async function markRecommendation(userId: string, childId: string, id: string, status: Recommendation["status"]) {
  const { error } = await supabase
    .from("ai_recommendations")
    .update({ status })
    .eq("id", id)
    .eq("child_id", childId)
    .eq("parent_id", userId);
  return error;
}

export async function insertMessage(
  userId: string,
  childId: string,
  role: "user" | "assistant",
  body: string,
) {
  const { error } = await supabase.from("ai_messages").insert({
    child_id: childId,
    parent_id: userId,
    role,
    body,
  });
  return error;
}

export async function insertGeneratedActivity(
  userId: string,
  childId: string,
  activity: { id: string; title: string; subject: string; description: string; language: string; instructions: string },
) {
  const { error } = await supabase.from("generated_activities").insert({
    id: activity.id,
    child_id: childId,
    parent_id: userId,
    title: activity.title,
    subject: activity.subject,
    description: activity.description,
    language: activity.language,
    instructions: activity.instructions,
  });
  return error;
}

export async function insertAssessment(userId: string, test: LearningTest) {
  const { error } = await supabase.from("assessment_records").insert({
    id: test.id,
    child_id: test.childId,
    parent_id: userId,
    payload: test,
  });
  return error;
}

export async function insertAttempt(userId: string, attempt: TestAttempt) {
  const { error } = await supabase.from("assessment_attempts").insert({
    id: attempt.id,
    child_id: attempt.childId,
    parent_id: userId,
    test_id: attempt.testId,
    payload: attempt,
  });
  return error;
}

export async function saveLearningPath(
  userId: string,
  childId: string,
  path: { title: string; summary: string; status: "draft" | "approved"; payload: unknown },
) {
  const { data, error } = await supabase
    .from("learning_paths")
    .insert({
      child_id: childId,
      parent_id: userId,
      title: path.title,
      summary: path.summary,
      status: path.status,
      payload: path.payload,
    })
    .select("id")
    .single();
  return { id: data?.id as string | undefined, error };
}
