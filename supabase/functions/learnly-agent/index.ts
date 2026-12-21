import { createClient } from "https://esm.sh/@supabase/supabase-js@2.117.3";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type LibraryItem = {
  id: string;
  title: string;
  subject: string;
  minutes: number;
  skill: string;
  minAge: number;
};

type Body = {
  childId?: string;
  action?: string;
  message?: string;
  library?: LibraryItem[];
};

function json(status: number, payload: unknown) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

const responseSchema = {
  type: "object",
  properties: {
    reply: { type: "string" },
    recommendations: {
      type: "array",
      items: {
        type: "object",
        properties: {
          activityId: { type: "string" },
          title: { type: "string" },
          why: { type: "string" },
          generated: { type: "boolean" },
          subject: { type: "string" },
          description: { type: "string" },
        },
        required: ["activityId", "title", "why"],
      },
    },
    profile: {
      type: "object",
      properties: {
        approach: { type: "string" },
        startingLevel: { type: "string" },
        learningAreas: { type: "array", items: { type: "string" } },
        schedule: { type: "string" },
        notes: { type: "string" },
      },
      required: ["approach", "startingLevel", "learningAreas", "schedule", "notes"],
    },
    path: {
      type: "object",
      properties: {
        title: { type: "string" },
        summary: { type: "string" },
        goals: {
          type: "array",
          items: {
            type: "object",
            properties: {
              subject: { type: "string" },
              goal: { type: "string" },
              milestones: { type: "array", items: { type: "string" } },
            },
            required: ["subject", "goal", "milestones"],
          },
        },
      },
      required: ["title", "summary", "goals"],
    },
    plan: {
      type: "array",
      items: {
        type: "object",
        properties: {
          activityId: { type: "string" },
          day: { type: "integer" },
          note: { type: "string" },
          generated: { type: "boolean" },
          title: { type: "string" },
        },
        required: ["activityId", "day"],
      },
    },
  },
  required: ["reply"],
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json(405, { error: "method_not_allowed", message: "Use POST." });

  const apiKey = Deno.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return json(503, {
      error: "missing_gemini_key",
      message: "GEMINI_API_KEY is not set on the learnly-agent Edge Function.",
    });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnon = Deno.env.get("SUPABASE_ANON_KEY");
  const authHeader = req.headers.get("Authorization");
  if (!supabaseUrl || !supabaseAnon || !authHeader) {
    return json(401, { error: "unauthenticated", message: "Sign in before using the learning assistant." });
  }

  const supabase = createClient(supabaseUrl, supabaseAnon, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    return json(401, { error: "unauthenticated", message: "Sign in before using the learning assistant." });
  }

  let body: Body;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: "invalid_request", message: "Request body must be JSON." });
  }

  if (!body.childId) return json(400, { error: "invalid_request", message: "A child id is required." });

  const { data: child, error: childError } = await supabase
    .from("children")
    .select("id, name, dob, interests, languages, goals, notes")
    .eq("id", body.childId)
    .eq("parent_id", userData.user.id)
    .maybeSingle();

  if (childError || !child) {
    return json(403, { error: "not_found", message: "That child profile is not available for this account." });
  }

  const profileResult = await supabase
    .from("child_profiles")
    .select("experience, learning_styles, subjects, expectations, support_areas, available_minutes, preferred_days, materials, involvement, learning_profile")
    .eq("child_id", child.id)
    .eq("parent_id", userData.user.id)
    .maybeSingle();

  const historyResult = await supabase
    .from("learning_events")
    .select("title, kind, note")
    .eq("child_id", child.id)
    .eq("parent_id", userData.user.id)
    .order("happened_on", { ascending: false })
    .limit(12);

  const library = Array.isArray(body.library) ? body.library.slice(0, 40) : [];
  const action = body.action ?? "chat";
  const completed = (historyResult.data ?? [])
    .filter((row) => row.kind === "Activity")
    .map((row) => row.title);

  const instructions = [
    "You are Learnly, a parent-facing early-learning assistant for children about 1 to 10 years old.",
    "Use only the supplied child profile, library, and completed activities. Do not invent verified facts about the child.",
    "Prefer activityId values from the library. Set generated to true only when no library activity fits, and label that suggestion as a new idea.",
    "Do not diagnose developmental, medical, or learning disorders. If asked, refuse and suggest a qualified professional.",
    "Do not claim an assessment is a professional evaluation.",
    "Recommend age-appropriate, supervised, low-risk activities. Avoid water, small choking hazards, tools, and unsupervised outdoor risks unless you tell the parent to stay within arm's reach and simplify.",
    "Recommendations are suggestions. Never say a plan was changed.",
    "Keep durations realistic for available_minutes when that value is present.",
    "If completed activities show a repeated subject, suggest a different library area next.",
    "Return JSON only, matching the schema. reply is required and must be parent-facing plain text.",
  ].join(" ");

  const prompt = JSON.stringify({
    action,
    parentMessage: body.message ?? "",
    child,
    profile: profileResult.data ?? null,
    completedActivities: completed,
    recentNotes: (historyResult.data ?? []).map((row) => row.note).filter(Boolean),
    library,
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: instructions }] },
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: "application/json",
            responseSchema,
          },
        }),
      },
    );
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      const message =
        response.status === 429
          ? "Gemini is rate limiting requests. Wait a moment and try again. Nothing was saved."
          : "Gemini could not complete this request. Nothing was saved.";
      return json(502, { error: "api_failure", message, status: response.status });
    }
    const text = payload?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? "").join("") ?? "";
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      return json(502, { error: "invalid_response", message: "Gemini returned data that was not valid JSON." });
    }
    if (!parsed || typeof parsed !== "object" || typeof (parsed as { reply?: unknown }).reply !== "string") {
      return json(502, { error: "invalid_response", message: "Gemini returned a response without a reply." });
    }
    return json(200, parsed);
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === "AbortError";
    return json(504, {
      error: "api_failure",
      message: aborted
        ? "Gemini took too long to respond. Nothing was saved."
        : "The learning assistant could not be reached. Nothing was saved.",
    });
  } finally {
    clearTimeout(timer);
  }
});
