import { nextSuggestion } from "@/lib/learnly/assessment-model";
import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Compass, BookOpen, CalendarDays, FileText, Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputSubmit,
  PromptInputFooter,
} from "@/components/ai-elements/prompt-input";
import { useDemo } from "@/lib/learnly/store";
import { childActivities, type Recommendation } from "@/lib/learnly/data";
import { PageHeading, Back } from "./shared";
export function CoPilot() {
  const {
    child,
    history,
    plan,
    recommendations,
    addRecommendation,
    apply,
    messages,
    setMessages,
    printables,
    exploreAgeBand,
    childAge,
  } = useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [input, setInput] = useState("");
  const [approval, setApproval] = useState<Recommendation | null>(null);
  const [topic, setTopic] = useState("");
  const [teach, setTeach] = useState(false);
  const [rejected, setRejected] = useState<string[]>([]);
  const convo = messages[child.id] ?? [];
  const prompts = [
    "Suggest activities for today",
    "Explain this topic simply",
    "Create a worksheet",
    "Plan a gentle week",
  ];
  function send(text: string) {
    if (!text.trim()) return;
    const seen = recommendations.map((r) => r.activityId);
    const activity = nextSuggestion(childActivities(child), seen);
    const material = nextSuggestion(
      printables.filter((r) => r.ageBandId === exploreAgeBand && r.language === child.languages[0]),
      seen,
    );
    let answer = `Here’s an example idea for ${child.name}: try ${activity?.title ?? "a shared story"} for a few unhurried minutes. Follow their interest and take a break whenever you need.\n\nWhy: it connects to ${child.interests.join(", ").toLowerCase()} and creates a gentle opportunity to explore together.\n\nThis is a scripted demo suggestion, not a live AI response. Nothing in your plan has changed.`;
    if (/diagnos|disorder|medical|disabilit/i.test(text))
      answer =
        "This workspace is for educational support, not medical or developmental diagnosis. For health or developmental concerns, please speak with an appropriate qualified professional. No plan changes have been made.";
    else if ((/worksheet|material|resource|workbook/i.test(text) || !activity) && material) {
      answer = `Start with the existing material “${material.title}” for ages ${material.ageBandId}. It supports ${material.skill}. Preview it in the practice materials below before creating something new. ${childAge < 12 ? "Learning starts at 1 year; this is a future-stage preview, not an activity for today." : "Review suitability for your child before approving."} Nothing has been assigned. This is a curated demo suggestion, not live AI.`;
      addRecommendation({
        id: crypto.randomUUID(),
        childId: child.id,
        activityId: material.id,
        title: `Review ${material.title}`,
        why: `Existing ${material.type} for ages ${material.ageBandId}; parent suitability review required.`,
        status: "pending",
      });
    } else if (/progress/i.test(text))
      answer = `Your learning record for ${child.name} includes ${history.length} learning moments and observations. Look for curiosity, connection, and growing confidence. The Progress page brings these together without comparing your child to others. This is a demo summary.`;
    else if (activity) {
      addRecommendation({
        id: crypto.randomUUID(),
        childId: child.id,
        activityId: activity.id,
        title: `Make room for ${activity.title}`,
        why: `A gentle fit for ${child.name}'s interests in ${child.interests.join(", ")}.`,
        status: "pending",
      });
    }
    if (!activity && !material)
      answer =
        "All available demo suggestions have been shown for this context. Explore another age or subject for more materials. Your plan is unchanged.";
    setMessages((ms) => ({
      ...ms,
      [child.id]: [
        ...(ms[child.id] ?? []),
        { role: "user", text },
        { role: "assistant", text: answer },
      ],
    }));
    setInput("");
  }
  if (path.endsWith("/teach"))
    return (
      <>
        <Back to="/ai" />
        <PageHeading
          title="Teach Me"
          subtitle="A little clarity and confidence before you teach."
        />
        <div className="demo-disclaimer">
          Illustrative teaching template · not a live AI explanation.
        </div>
        <div className="form-grid mt-6">
          <input
            className="filter-input"
            aria-label="Topic to teach"
            placeholder="What would you like to teach?"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              setTeach(false);
            }}
          />
          <Button disabled={!topic.trim()} onClick={() => setTeach(true)}>
            Create teaching outline <ArrowRight />
          </Button>
        </div>
        {teach && (
          <>
            {[
              "What am I teaching?",
              "What it means",
              "Why it matters",
              "How to explain it",
              "Activity",
              "Questions to ask",
              "How to tell if your child understood",
              "If your child doesn’t understand",
              "Alternative explanation",
              "Extension",
            ].map((h, i) => (
              <div className="detail-section" key={h}>
                <h3>{h}</h3>
                <p>
                  {i === 0
                    ? topic
                    : i === 1
                      ? `Start with a familiar, concrete example of ${topic.toLowerCase()}.`
                      : i === 4
                        ? "Use an everyday object, a picture, or a short story. Invite your child to explore with you."
                        : i === 5
                          ? "“What do you notice?” “What do you think might happen?”"
                          : i === 6
                            ? "Notice engagement, a thoughtful question, or an attempt to explain in their own way."
                            : i === 7
                              ? "Pause, make the example simpler, and return another day."
                              : i === 8
                                ? "Show the same idea with real objects instead of words."
                                : "Connect this idea to something your child already knows. Keep the explanation short and follow their curiosity."}
                </p>
              </div>
            ))}
          </>
        )}
      </>
    );
  if (path.endsWith("/analyse"))
    return (
      <>
        <Back to="/ai" />
        <PageHeading
          title="Learning Detective"
          subtitle="Notice patterns, explore possibilities, and decide together."
        />
        <div className="info-band">
          <Search />
          <div>
            <h3>Educational insight, not diagnosis</h3>
            <p>
              Review observations and assessments to consider another explanation or teaching
              approach.
            </p>
          </div>
        </div>
        <Button asChild>
          <Link to="/assessments/$id/analysis" params={{ id: "listening-observation" }}>
            Review an example learning analysis
          </Link>
        </Button>
      </>
    );
  const focused = path.includes("/recommendation/");
  const chosen = focused ? recommendations.find((r) => r.id === path.split("/").at(-1)) : null;
  return (
    <>
      <PageHeading
        title={focused ? "Review a Recommendation" : "AI Learning Co-Pilot"}
        subtitle="A thoughtful partner for your family’s learning. You’re always in the driving seat."
      />
      <div className="demo-disclaimer mb-6">
        Demo Co-Pilot · suggestions are scripted examples. Live AI and saved conversations are not
        connected.
      </div>
      <div className="chat-layout">
        <div>
          {!convo.length && !focused && (
            <>
              <div className="chat-welcome">
                <span className="copilot-identity">
                  <Compass />
                </span>
                <h2>What shall we explore today?</h2>
                <p>
                  A little inspiration, a clearer explanation, or a gentle next step for{" "}
                  {child.name}.
                </p>
              </div>
              <div className="prompt-grid">
                {prompts.map((p, i) => {
                  const Icon = [Compass, BookOpen, FileText, CalendarDays][i] ?? Compass;
                  return (
                    <Button key={p} variant="outline" onClick={() => send(p)}>
                      <Icon />
                      {p}
                    </Button>
                  );
                })}
              </div>
            </>
          )}
          {!focused && (
            <Conversation className="max-h-[550px] min-h-0">
              <ConversationContent>
                {convo.map((m, i) => (
                  <Message from={m.role} key={`${child.id}-${i}`}>
                    <MessageContent>
                      <MessageResponse>{m.text}</MessageResponse>
                    </MessageContent>
                  </Message>
                ))}
              </ConversationContent>
              <ConversationScrollButton />
            </Conversation>
          )}
          {(focused ? (chosen ? [chosen] : []) : recommendations.slice(-1))
            .filter((r) => !rejected.includes(r.id))
            .map((r) => (
              <div className="recommendation-card" key={r.id}>
                <span className="eyebrow">RECOMMENDED CHANGE · DEMO</span>
                <h3>{r.title}</h3>
                {printables.some((p) => p.id === r.activityId) && (
                  <Link
                    className="text-link mt-3"
                    to="/library/resource/$id"
                    params={{ id: r.activityId }}
                  >
                    Preview the recommended material <ArrowRight size={14} />
                  </Link>
                )}
                <p>
                  <strong>Why:</strong> {r.why}
                </p>
                <p>
                  <strong>What will change:</strong> One activity will be added to Tuesday’s plan.
                  Your current activities stay as they are.
                </p>
                {r.status === "applied" ? (
                  <span className="status mt-4 inline-flex">Parent approved · Applied</span>
                ) : (
                  <div className="actions">
                    <Button onClick={() => setApproval(r)}>Review & Apply</Button>
                    <Button variant="outline" asChild>
                      <Link to="/plan">Edit in planner</Link>
                    </Button>
                    <Button variant="ghost" onClick={() => setRejected((rs) => [...rs, r.id])}>
                      Keep current plan
                    </Button>
                  </div>
                )}
              </div>
            ))}
          {focused && !chosen && (
            <p className="page-subtitle">
              No recommendation in this visit yet. Ask the demo Co-Pilot for a suggestion first.
            </p>
          )}
          {!focused && (
            <div className="mt-6">
              <Button
                variant="outline"
                className="mb-4"
                onClick={() => send("Show another suggestion")}
              >
                Show another suggestion
              </Button>
              <PromptInput onSubmit={({ text }) => send(text)}>
                <PromptInputTextarea
                  placeholder={`Ask about ${child.name}'s learning...`}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <PromptInputFooter>
                  <span className="text-xs text-muted-foreground">
                    Your plan changes only with your approval.
                  </span>
                  <PromptInputSubmit status="ready" disabled={!input.trim()} />
                </PromptInputFooter>
              </PromptInput>
            </div>
          )}
        </div>
        <aside className="chat-context">
          <div className="side-panel">
            <h3>Child Learning Context</h3>
            <div className="mt-5">
              <h3>{child.name}</h3>
              <p className="small">
                {child.age} · {child.stage}
              </p>
            </div>
            <span className="eyebrow mt-5">INTERESTS</span>
            <div className="chip-list">
              {child.interests.map((i) => (
                <span key={i} className="chip">
                  {i}
                </span>
              ))}
            </div>
            <span className="eyebrow mt-5">LANGUAGES</span>
            <p className="small">{child.languages.join(" · ")}</p>
            <span className="eyebrow mt-5">LEARNING SNAPSHOT</span>
            <p className="small">
              {history.length} recorded learning moments
              <br />
              {plan.length} activities in your plan
            </p>
          </div>
          <div className="side-panel">
            <h3>A little extra support</h3>
            <div className="flex flex-col gap-2 mt-4">
              <Button variant="ghost" className="justify-start" asChild>
                <Link to="/ai/teach">
                  <BookOpen />
                  Teach Me
                </Link>
              </Button>
              <Button variant="ghost" className="justify-start" asChild>
                <Link to="/ai/analyse">
                  <Search />
                  Learning Detective
                </Link>
              </Button>
              <Button variant="ghost" className="justify-start" asChild>
                <Link to="/library/create">
                  <FileText />
                  Create materials
                </Link>
              </Button>
            </div>
          </div>
          <div className="side-panel">
            <h3>Recent chats</h3>
            {convo.length ? (
              <Link to="/ai/chat/$id" params={{ id: child.id }} className="text-link mt-4">
                {convo[0]?.text.slice(0, 35)} <ArrowRight />
              </Link>
            ) : (
              <p className="small mt-3">Your conversations will appear here during this visit.</p>
            )}
          </div>
        </aside>
      </div>
      <Dialog
        open={!!approval}
        onOpenChange={(o) => {
          if (!o) setApproval(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Approve this learning suggestion?</DialogTitle>
          <DialogDescription>
            {approval?.title} for {child.name}. This adds one activity to Tuesday. Your current plan
            will not be replaced.
          </DialogDescription>
          <div className="action-row">
            <Button
              onClick={() => {
                if (approval) apply(approval, true);
                setApproval(null);
              }}
            >
              Approve & Apply
            </Button>
            <Button variant="outline" onClick={() => setApproval(null)}>
              Keep current plan
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
