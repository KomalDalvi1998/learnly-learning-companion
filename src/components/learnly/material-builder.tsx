import { useState, useEffect } from "react";
import { useNavigate, useBlocker } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useDemo } from "@/lib/learnly/store";
import { materialSubjects } from "@/lib/learnly/resources/topic-catalogue";
import { languages } from "@/lib/learnly/config";
import {
  materialTypes,
  type PrintableResource,
  type ActivityPage,
} from "@/lib/learnly/resources/types";
import { buildResource } from "@/lib/learnly/resources/builder";
import { materialChoices, compatibleSkill } from "@/lib/learnly/resources/choices";
import { duplicateKind } from "@/lib/learnly/resources/duplicates";
import { Back, PageHeading } from "./shared";
import { SelectField } from "./library";
import { SearchSelect } from "./search-select";
import { ResourceActions, ResourcePreview, ParentGuidance } from "./printable";
const customTopic = "Other / Custom topic",
  customSkill = "Other / Custom skill";
export function MaterialBuilder({ initial }: { initial?: PrintableResource }) {
  const { child, children, setSelectedId, exploreAgeBand, printables, addPrintable } = useDemo();
  const nav = useNavigate();
  const [subject, setSubject] = useState(initial?.subject ?? "Language"),
    [language, setLanguage] = useState(initial?.language ?? "English"),
    [type, setType] = useState(initial?.type ?? "Worksheet");
  const [topic, setTopic] = useState(""),
    [skill, setSkill] = useState(""),
    [ct, setCt] = useState(""),
    [cs, setCs] = useState("");
  const [difficulty, setDifficulty] = useState(initial?.difficulty ?? "Gentle"),
    [pages, setPages] = useState(initial?.pages ?? 1),
    [illustrations, setIllustrations] = useState(initial?.includeIllustrations !== false),
    [guidance, setGuidance] = useState(true),
    [answers, setAnswers] = useState(false);
  const [draft, setDraft] = useState<PrintableResource | null>(initial ?? null),
    [baseline, setBaseline] = useState<PrintableResource | null>(initial ?? null),
    [editing, setEditing] = useState(!!initial),
    [duplicates, setDuplicates] = useState<{ resource: PrintableResource; kind: string }[]>([]),
    [saving, setSaving] = useState(false);
  const dirty = !!draft && JSON.stringify(draft) !== JSON.stringify(baseline);
  const blocker = useBlocker({
    shouldBlockFn: () => dirty && !saving,
    enableBeforeUnload: dirty,
    withResolver: true,
  });
  const choices = materialChoices(exploreAgeBand, subject, language, type);
  useEffect(() => {
    setTopic("");
    setSkill("");
  }, [exploreAgeBand, subject, language, type]);
  const finalTopic = topic === customTopic ? ct : topic,
    finalSkill = skill === customSkill ? cs : skill;
  function generate() {
    if (dirty && !window.confirm("Discard unsaved edits and generate a new material?")) return;
    try {
      setDraft({
        ...buildResource({
          ageBandId: exploreAgeBand,
          subject,
          topic: finalTopic,
          skill: finalSkill,
          type,
          language,
          difficulty,
          pages,
          illustrations,
          answerKey: answers,
          parentGuidance: guidance,
        }),
        childId: child.id,
      });
      setEditing(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Unable to generate material");
    }
  }
  function editPage(i: number, patch: Partial<ActivityPage>) {
    if (draft)
      setDraft({
        ...draft,
        activityPages: draft.activityPages.map((p, j) => (j === i ? { ...p, ...patch } : p)),
      });
  }
  function save(copy = false) {
    if (!draft) return;
    setSaving(true);
    try {
      const isUpdate = initial?.childId === child.id && !copy;
      const resource = {
        ...draft,
        id: isUpdate ? initial.id : crypto.randomUUID(),
        childId: child.id,
      };
      addPrintable(resource);
      setBaseline(resource);
      setDraft(resource);
      setDuplicates([]);
      toast.success("Saved for this demo session");
      setTimeout(() => nav({ to: "/library/resource/$id", params: { id: resource.id } }), 0);
    } catch (e) {
      setSaving(false);
      toast.error("Material could not be saved; your edits are still here");
    }
  }
  function reviewSave() {
    if (!draft) return;
    const matches = printables
      .filter((r) => r.id !== initial?.id)
      .map((r) => ({ resource: r, kind: duplicateKind(draft, r) }))
      .filter((m): m is { resource: PrintableResource; kind: "exact" | "similar" } => !!m.kind);
    if (matches.length) setDuplicates(matches);
    else save();
  }
  return (
    <>
      <Back to="/library" />
      <PageHeading
        title={initial ? "Edit Learning Material" : "Create Learning Materials"}
        subtitle={`${child.name} · Exploring ages ${exploreAgeBand}`}
      />
      <div className="demo-disclaimer">
        Demo session only · saved materials and edits reset when the page is reloaded.
      </div>
      <div className="form-grid my-6">
        <SelectField
          label="Child/profile"
          value={child.id}
          options={children.map((c) => ({ value: c.id, label: c.name }))}
          onChange={(v) => {
            if (!dirty || window.confirm("Discard this child’s unsaved edits?")) setSelectedId(v);
          }}
        />
        <SelectField
          label="Subject/domain"
          value={subject}
          onChange={setSubject}
          options={materialSubjects}
        />
        <SelectField
          label="Material type"
          value={type}
          onChange={(v) => {
            setType(v);
            if (v === "Multi-page workbook") setPages(5);
          }}
          options={materialTypes.filter((t) => t !== "Test" && t !== "Quiz")}
        />
        <SelectField label="Language" value={language} onChange={setLanguage} options={languages} />
        <SearchSelect
          label="Topic"
          value={topic}
          options={[...choices.map((c) => c.value), customTopic]}
          onChange={(v) => {
            setTopic(v);
            if (!compatibleSkill(v, skill, choices)) setSkill("");
          }}
        />
        {topic === customTopic && (
          <label className="field-label">
            Custom topic
            <input
              className="filter-input mt-2"
              value={ct}
              onChange={(e) => setCt(e.target.value)}
              placeholder="Enter your topic"
            />
          </label>
        )}
        <SearchSelect
          label="Specific skill"
          value={skill}
          options={[...(choices.find((c) => c.value === topic)?.skills ?? []), customSkill]}
          onChange={setSkill}
        />
        {skill === customSkill && (
          <label className="field-label">
            Custom skill
            <input
              className="filter-input mt-2"
              value={cs}
              onChange={(e) => setCs(e.target.value)}
              placeholder="Enter the skill to practise"
            />
          </label>
        )}
        <SelectField
          label="Difficulty"
          value={difficulty}
          onChange={setDifficulty}
          options={["Gentle", "A little stretch", "More challenging"]}
        />
        <label className="field-label">
          Number of pages
          <input
            className="filter-input mt-2"
            type="number"
            min={1}
            max={8}
            value={pages}
            onChange={(e) => setPages(Math.max(1, Math.min(8, +e.target.value || 1)))}
          />
        </label>
      </div>
      <div className="action-row mb-4">
        <label className="check-label">
          <input
            type="checkbox"
            checked={illustrations}
            onChange={(e) => {
              setIllustrations(e.target.checked);
              if (draft) setDraft({ ...draft, includeIllustrations: e.target.checked });
            }}
          />
          Include illustrations
        </label>
        <label className="check-label">
          <input type="checkbox" checked={answers} onChange={(e) => setAnswers(e.target.checked)} />
          Prepare answer key where available
        </label>
        <label className="check-label">
          <input
            type="checkbox"
            checked={guidance}
            onChange={(e) => setGuidance(e.target.checked)}
          />
          Include separate parent guidance
        </label>
      </div>
      <p className="small mb-4">
        Essential pictures and diagrams stay in picture-based tasks. Tracing uses formation guides,
        not decorative illustrations. Custom topics use a curated starting task; review and edit its
        content.
      </p>
      <Button onClick={generate} disabled={!finalTopic.trim() || !finalSkill.trim()}>
        Generate material
      </Button>
      {(!finalTopic.trim() || !finalSkill.trim()) && (
        <p className="small mt-2">Choose a topic and skill, or enter both custom values.</p>
      )}
      {draft && (
        <>
          <div className="action-row mt-6 mb-4">
            <Button variant="outline" onClick={() => setEditing(!editing)}>
              {editing ? "Done editing" : "Edit content"}
            </Button>
            <Button onClick={reviewSave} disabled={saving || !draft.title.trim()}>
              Save to Library
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                if (!dirty || window.confirm("Discard unsaved changes?")) {
                  setDraft(baseline);
                  setEditing(false);
                }
              }}
            >
              Cancel changes
            </Button>
            <span role="status" className="small">
              {dirty ? "Unsaved changes" : "No unsaved changes"}
            </span>
          </div>
          {editing && (
            <div className="mb-6">
              <label className="field-label">
                Material title
                <input
                  className="filter-input mt-2"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                />
              </label>
              {draft.activityPages.map((p, i) => (
                <section key={i} className="detail-section">
                  <div className="action-row">
                    <h3>Page {i + 1}</h3>
                    <Button
                      variant="outline"
                      disabled={!i}
                      onClick={() => {
                        const ps = [...draft.activityPages];
                        [ps[i - 1], ps[i]] = [ps[i] as ActivityPage, ps[i - 1] as ActivityPage];
                        setDraft({ ...draft, activityPages: ps });
                      }}
                    >
                      Move page up
                    </Button>
                  </div>
                  <div className="form-grid mt-4">
                    <label className="field-label">
                      Page {i + 1} title
                      <input
                        className="filter-input mt-2"
                        value={p.title}
                        onChange={(e) => editPage(i, { title: e.target.value })}
                      />
                    </label>
                    <label className="field-label">
                      Instructions · page {i + 1}
                      <textarea
                        className="filter-input mt-2"
                        value={p.instruction}
                        onChange={(e) => editPage(i, { instruction: e.target.value })}
                      />
                    </label>
                    {(p.passage !== undefined ||
                      ["reading", "science", "project"].includes(p.kind)) && (
                      <label className="field-label">
                        Reading text · page {i + 1}
                        <textarea
                          className="filter-input mt-2 h-32!"
                          value={p.passage ?? ""}
                          onChange={(e) => editPage(i, { passage: e.target.value })}
                        />
                      </label>
                    )}
                    {p.prompts && (
                      <label className="field-label">
                        Questions · page {i + 1} (one per line)
                        <textarea
                          className="filter-input mt-2 h-32!"
                          value={p.prompts.join("\n")}
                          onChange={(e) => editPage(i, { prompts: e.target.value.split("\n") })}
                        />
                      </label>
                    )}
                    {p.trace && (
                      <label className="field-label">
                        Tracing characters · page {i + 1} (one per line)
                        <textarea
                          className="filter-input mt-2"
                          value={p.trace.join("\n")}
                          onChange={(e) =>
                            editPage(i, { trace: e.target.value.split("\n").filter(Boolean) })
                          }
                        />
                      </label>
                    )}
                    {p.answers && (
                      <label className="field-label">
                        Answer key · page {i + 1}
                        <textarea
                          className="filter-input mt-2"
                          value={p.answers.join("\n")}
                          onChange={(e) => editPage(i, { answers: e.target.value.split("\n") })}
                        />
                      </label>
                    )}
                  </div>
                </section>
              ))}
            </div>
          )}
          <ResourceActions resource={draft} />
          <ParentGuidance resource={draft} />
          <ResourcePreview resource={draft} />
        </>
      )}
      <Dialog
        open={duplicates.length > 0}
        onOpenChange={(o) => {
          if (!o) setDuplicates([]);
        }}
      >
        <DialogContent>
          <DialogTitle>Review possible duplicate</DialogTitle>
          <DialogDescription>
            {duplicates[0]?.kind === "exact"
              ? "An exact duplicate already exists."
              : "A similar material exists; its version or difficulty may differ."}{" "}
            Nothing will be overwritten.
          </DialogDescription>
          <p>{duplicates[0]?.resource.title}</p>
          <Button onClick={() => save(true)}>Save as a copy</Button>
          <Button
            variant="outline"
            onClick={() => {
              const r = duplicates[0]?.resource;
              if (r) {
                setSaving(true);
                setDuplicates([]);
                nav({ to: "/library/resource/$id", params: { id: r.id } });
              }
            }}
          >
            Open existing resource
          </Button>
          <Button variant="ghost" onClick={() => setDuplicates([])}>
            Cancel
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog open={blocker.status === "blocked"}>
        <DialogContent>
          <DialogTitle>Unsaved material changes</DialogTitle>
          <DialogDescription>
            Stay to save your changes, or discard them before leaving.
          </DialogDescription>
          <Button onClick={() => blocker.reset?.()}>Keep editing</Button>
          <Button variant="outline" onClick={() => blocker.proceed?.()}>
            Discard and leave
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
