import { z } from "zod";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import { ageMonths } from "./ages";
import { activities, type Child, type HistoryItem, type PlanItem } from "./data";

export type AgentAction = "chat" | "generate_profile" | "generate_path" | "generate_plan" | "teach";

const recommendationSchema = z.object({
  activityId: z.string(),
  title: z.string(),
  why: z.string(),
  generated: z.boolean().optional(),
  subject: z.string().optional(),
  description: z.string().optional(),
});

export const agentPayloadSchema = z.object({
  reply: z.string().min(1),
  recommendations: z.array(recommendationSchema).optional(),
  profile: z
    .object({
      approach: z.string(),
      startingLevel: z.string(),
      learningAreas: z.array(z.string()),
      schedule: z.string(),
      notes: z.string(),
    })
    .optional(),
  path: z
    .object({
      title: z.string(),
      summary: z.string(),
      goals: z.array(
        z.object({
          subject: z.string(),
          goal: z.string(),
          milestones: z.array(z.string()),
        }),
      ),
    })
    .optional(),
  plan: z
    .array(
      z.object({
        activityId: z.string(),
        day: z.number().int().min(0).max(6),
        note: z.string().optional(),
        generated: z.boolean().optional(),
        title: z.string().optional(),
      }),
    )
    .optional(),
});

export type AgentPayload = z.infer<typeof agentPayloadSchema>;

export class AgentError extends Error {
  code: "missing_gemini_key" | "api_failure" | "invalid_response" | "unauthenticated" | "not_configured";

  constructor(
    code: AgentError["code"],
    message: string,
  ) {
    super(message);
    this.code = code;
    this.name = "AgentError";
  }
}

export function libraryForChild(child: Child) {
  const months = ageMonths(child.dob);
  return activities
    .filter((activity) => months >= activity.minAge && (months < 60 ? activity.minAge === 12 : activity.minAge >= 60))
    .map((activity) => ({
      id: activity.id,
      title: activity.title,
      subject: activity.subject,
      minutes: activity.minutes,
      skill: activity.skill,
      minAge: activity.minAge,
    }));
}

export function buildAgentContext(input: {
  child: Child;
  action: AgentAction;
  message?: string;
  history: HistoryItem[];
  plan: PlanItem[];
}) {
  return {
    childId: input.child.id,
    action: input.action,
    message: input.message ?? "",
    library: libraryForChild(input.child),
    completedTitles: input.history.filter((item) => item.type === "Activity").map((item) => item.title),
    observations: input.history.filter((item) => item.type === "Observation").map((item) => item.note),
    planActivityIds: input.plan.map((item) => item.activityId),
    availableMinutes: input.child.availableMinutes ?? null,
    interests: input.child.interests,
    goals: input.child.goals,
  };
}

export function parseAgentPayload(data: unknown): AgentPayload {
  const parsed = agentPayloadSchema.safeParse(data);
  if (!parsed.success) {
    throw new AgentError(
      "invalid_response",
      "The learning assistant returned an unexpected response. Nothing was saved.",
    );
  }
  return parsed.data;
}

export function classifyAgentFailure(input: { errorMessage?: string; data?: unknown }) {
  const data = input.data as { error?: string; message?: string } | null;
  const blob = `${data?.error ?? ""} ${data?.message ?? ""} ${input.errorMessage ?? ""}`;
  if (/missing_gemini_key|GEMINI_API_KEY/i.test(blob)) {
    return new AgentError(
      "missing_gemini_key",
      "Gemini is not configured yet. Add the GEMINI_API_KEY secret to the learnly-agent Edge Function, then try again.",
    );
  }
  if (data?.error === "invalid_response") {
    return new AgentError("invalid_response", data.message || "The learning assistant returned an unexpected response.");
  }
  if (/jwt|not authenticated|unauthenticated/i.test(blob)) {
    return new AgentError("unauthenticated", "Please sign in again before asking the learning assistant.");
  }
  return new AgentError(
    "api_failure",
    data?.message || input.errorMessage || "The learning assistant could not respond. Your plans were not changed.",
  );
}

export function parentProfileFromAnswers(child: Child): AgentPayload["profile"] {
  return {
    approach: child.learningStyles?.length
      ? `Favour ${child.learningStyles.join(", ").toLowerCase()}, with the parent setting the pace.`
      : "Short, playful sessions led by the parent.",
    startingLevel: "Parent-described starting point. This is not an assessed level.",
    learningAreas: child.subjects?.length ? child.subjects : child.interests,
    schedule: child.availableMinutes
      ? `About ${child.availableMinutes} minutes on ${(child.preferredDays ?? []).join(", ") || "flexible days"}.`
      : "Flexible family schedule.",
    notes: "Built from the parent's answers because Gemini did not return a profile. These are preferences, not measured abilities.",
  };
}

export async function requestAgent(body: ReturnType<typeof buildAgentContext>) {
  if (!supabaseConfigured) {
    throw new AgentError(
      "not_configured",
      "Supabase is not configured, so the learning assistant cannot be reached.",
    );
  }
  if (!body.childId) {
    throw new AgentError("unauthenticated", "Save a child profile before asking the learning assistant.");
  }

  const { data, error } = await supabase.functions.invoke("learnly-agent", { body });
  if (error) {
    let payload: unknown = data;
    const context = (error as { context?: Response }).context;
    if (context && typeof context.json === "function") {
      payload = await context.json().catch(() => data);
    }
    throw classifyAgentFailure({ errorMessage: error.message, data: payload });
  }
  if (data && typeof data === "object" && "error" in data && data.error) {
    throw classifyAgentFailure({ data });
  }
  return parseAgentPayload(data);
}
