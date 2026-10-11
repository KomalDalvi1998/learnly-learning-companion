import { useState } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { Plus, ArrowRight, Pencil, Bookmark, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/learnly/store";
import { subjects } from "@/lib/learnly/data";
import { languages } from "@/lib/learnly/config";
import { materialTypes, type PrintableResource } from "@/lib/learnly/resources/types";
import { buildResource } from "@/lib/learnly/resources/builder";
import { svgData, pageSvg } from "@/lib/learnly/resources/templates";
import { PageHeading, Back, EmptyState } from "./shared";
import { ResourcePreview, ResourceActions, ParentGuidance } from "./printable";
export function LibraryScreen() {
  const {
    child,
    children,
    setSelectedId,
    exploreAgeBand,
    printables,
    saved,
    downloaded,
    addPrintable,
  } = useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All types");
  const [subject, setSubject] = useState("All subjects");
  const [language, setLanguage] = useState("All languages");
  const [material, setMaterial] = useState("Worksheet");
  const [buildSubject, setBuildSubject] = useState("Language");
  const [buildLanguage, setBuildLanguage] = useState("English");
  const [topic, setTopic] = useState("Picture discoveries");
  const [skill, setSkill] = useState("Picture recognition");
  const [difficulty, setDifficulty] = useState("Gentle");
  const [pages, setPages] = useState(1);
  const [illustrations, setIllustrations] = useState(true);
  const [answerKey, setAnswerKey] = useState(false);
  const [guidance, setGuidance] = useState(true);
  const [draft, setDraft] = useState<PrintableResource | null>(null);
  const [editing, setEditing] = useState(false);
  const creation = path.includes("/create");
  const resource = printables.find((r) => r.id === path.split("/").at(-1));
  const pool = printables.filter((r) => r.ageBandId === exploreAgeBand);
  function generate() {
    setDraft(
      buildResource({
        ageBandId: exploreAgeBand,
        subject: buildSubject,
        topic,
        skill,
        type: material,
        language: buildLanguage,
        difficulty,
        pages,
        illustrations,
        answerKey,
        parentGuidance: guidance,
      }),
    );
    setEditing(false);
  }
  if (creation)
    return (
      <>
        <Back to="/library" />
        <PageHeading
          title={draft ? "Your Material Preview" : "Create Learning Materials"}
          subtitle="Real tasks, shaped around the learner’s age and skills."
        />
        <div className="form-grid mb-6">
          <SelectField
            label="Child/profile"
            value={child.id}
            onChange={setSelectedId}
            options={children.map((c) => ({ value: c.id, label: c.name }))}
          />
          <SelectField
            label="Subject/domain"
            value={buildSubject}
            onChange={setBuildSubject}
            options={subjects.map((s) => s.name)}
          />
          <SelectField
            label="Material type"
            value={material}
            onChange={(v) => {
              setMaterial(v);
              if (v === "Multi-page workbook") setPages(5);
            }}
            options={materialTypes}
          />
          <SelectField
            label="Language"
            value={buildLanguage}
            onChange={setBuildLanguage}
            options={languages}
          />
          <label className="field-label">
            Topic
            <input
              className="filter-input mt-2"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              aria-label="Topic"
            />
          </label>
          <label className="field-label">
            Specific skill
            <input
              className="filter-input mt-2"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            />
          </label>
          <SelectField
            label="Difficulty"
            value={difficulty}
            onChange={setDifficulty}
            options={["Gentle", "A little stretch", "More challenging"]}
          />
          <label className="field-label">
            Number of pages
            <input
              type="number"
              min={1}
              max={8}
              value={pages}
              className="filter-input mt-2"
              onChange={(e) => setPages(Math.max(1, Math.min(8, Number(e.target.value) || 1)))}
            />
          </label>
        </div>
        <div className="action-row mb-5">
          <label className="check-label">
            <input
              type="checkbox"
              checked={illustrations}
              onChange={(e) => setIllustrations(e.target.checked)}
            />
            Include illustrations
          </label>
          <label className="check-label">
            <input
              type="checkbox"
              checked={answerKey}
              onChange={(e) => setAnswerKey(e.target.checked)}
            />
            Include answer key, where appropriate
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
          Materials use the curated age-appropriate task bank. Topic labels and skills can be
          edited; no live AI is used.
        </p>
        <Button disabled={!topic.trim()} onClick={generate}>
          Generate <ArrowRight />
        </Button>
        {draft && (
          <>
            <div className="action-row mt-6 mb-5">
              <Button variant="outline" onClick={() => setEditing(!editing)}>
                <Pencil />
                {editing ? "Done editing" : "Edit"}
              </Button>
              <Button
                onClick={() => {
                  const existing = printables.find((r) => r.id === `${draft.id}-${child.id}`);
                  const r = {
                    ...draft,
                    id: existing?.id ?? `${draft.id}-${child.id}`,
                    childId: child.id,
                  };
                  addPrintable(r);
                  navigate({ to: "/library/resource/$id", params: { id: r.id } });
                }}
              >
                Save to Library
              </Button>
            </div>
            {editing && (
              <div className="form-grid mb-6">
                {draft.activityPages.map((p, i) => (
                  <div key={i}>
                    <label className="field-label">
                      Page {i + 1} title
                      <input
                        className="filter-input"
                        value={p.title}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            activityPages: draft.activityPages.map((x, j) =>
                              j === i ? { ...x, title: e.target.value } : x,
                            ),
                          })
                        }
                      />
                    </label>
                    <label className="field-label mt-3">
                      Learner instruction
                      <textarea
                        className="filter-input"
                        value={p.instruction}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            activityPages: draft.activityPages.map((x, j) =>
                              j === i ? { ...x, instruction: e.target.value } : x,
                            ),
                          })
                        }
                      />
                    </label>
                    {p.prompts && (
                      <label className="field-label mt-3">
                        Tasks (one per line)
                        <textarea
                          className="filter-input h-32!"
                          value={p.prompts.join("\n")}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              activityPages: draft.activityPages.map((x, j) =>
                                j === i
                                  ? { ...x, prompts: e.target.value.split("\n").filter(Boolean) }
                                  : x,
                              ),
                            })
                          }
                        />
                      </label>
                    )}
                  </div>
                ))}
              </div>
            )}
            <ResourceActions resource={draft} />
            <ParentGuidance resource={draft} />
            <ResourcePreview resource={draft} illustrations={illustrations} />
          </>
        )}
      </>
    );
  if (path.includes("/resource/"))
    return (
      <>
        <Back to="/library" />
        {resource ? (
          <>
            <PageHeading
              title={resource.title}
              subtitle={`${resource.type} · Ages ${resource.ageBandId} · ${resource.language} · ${resource.pages} ${resource.pages === 1 ? "page" : "pages"}`}
            />
            <ResourceActions resource={resource} />
            <ParentGuidance resource={resource} />
            <ResourcePreview resource={resource} />
          </>
        ) : (
          <EmptyState text="This material is not available in this visit." />
        )}
      </>
    );
  const filtered = pool.filter(
    (r) =>
      (!path.endsWith("/saved") || saved.includes(r.id)) &&
      (!path.endsWith("/downloads") || downloaded.includes(r.id)) &&
      (type === "All types" || r.type === type) &&
      (subject === "All subjects" || r.subject === subject) &&
      (language === "All languages" || r.language === language) &&
      (r.title + " " + r.subject + " " + r.skill + " " + r.tags.join(" "))
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <PageHeading
        title={
          path.endsWith("/saved")
            ? "Saved Resources"
            : path.endsWith("/downloads")
              ? "Downloaded Resources"
              : path.includes("/collection/")
                ? "Learning Collection"
                : "Library"
        }
        subtitle="Illustrated activity sheets, meaningful practice and complete workbooks."
      >
        <Button asChild>
          <Link to="/library/create">
            <Plus />
            Create Material
          </Link>
        </Button>
      </PageHeading>
      <div className="form-grid mb-5">
        <label className="field-label">
          Search resources
          <input
            className="filter-input mt-2"
            aria-label="Search resources"
            placeholder="Title, subject or skill…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <SelectField
          label="Resource type"
          value={type}
          onChange={setType}
          options={["All types", ...materialTypes]}
        />
        <SelectField
          label="Subject"
          value={subject}
          onChange={setSubject}
          options={["All subjects", ...subjects.map((s) => s.name)]}
        />
        <SelectField
          label="Content language"
          value={language}
          onChange={setLanguage}
          options={["All languages", ...languages]}
        />
      </div>
      <div className="action-row mb-6">
        <Link to="/library/saved" className="text-link">
          <Bookmark size={14} />
          Saved resources
        </Link>
        <Link to="/library/downloads" className="text-link">
          <Download size={14} />
          Downloaded
        </Link>
        <span className="small">
          {filtered.length} materials · Ages {exploreAgeBand}
        </span>
      </div>
      <div className="item-grid">
        {filtered.map((r) => (
          <Link
            className="resource-card printable-card"
            key={r.id}
            to="/library/resource/$id"
            params={{ id: r.id }}
          >
            <div className="resource-thumbnail">
              <img
                src={svgData(pageSvg(r.activityPages[0], r))}
                alt={`${r.title} activity preview`}
                loading="lazy"
                width={1000}
                height={1414}
              />
            </div>
            <span className="eyebrow">
              {r.type} · {r.language}
            </span>
            <h3 className="mt-2">{r.title}</h3>
            <p className="small mt-2">{r.skill}</p>
            <div className="resource-meta">
              <span>
                {r.pages} {r.pages === 1 ? "page" : "pages"} · {r.subject}
              </span>
              <ArrowRight size={14} />
            </div>
          </Link>
        ))}
      </div>
      {!filtered.length && (
        <EmptyState text="No matching materials. Try another age or change a filter." />
      )}
    </>
  );
}
export function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly (string | { value: string; label: string })[];
}) {
  return (
    <label className="field-label">
      {label}
      <select
        className="filter-input mt-2"
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option
            key={typeof o === "string" ? o : o.value}
            value={typeof o === "string" ? o : o.value}
          >
            {typeof o === "string" ? o : o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
