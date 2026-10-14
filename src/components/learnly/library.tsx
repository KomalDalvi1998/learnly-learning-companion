import { MaterialBuilder } from "./material-builder";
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
  if (creation) return <MaterialBuilder key={child.id} />;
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
            <ResourceEditor resource={resource} />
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
      r.type !== "Test" &&
      r.type !== "Quiz" &&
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
function ResourceEditor({ resource }: { resource: PrintableResource }) {
  const [edit, setEdit] = useState(false);
  return (
    <>
      <Button variant="outline" className="my-4" onClick={() => setEdit(!edit)}>
        {edit ? "Close editor" : "Edit material"}
      </Button>
      {edit && <MaterialBuilder initial={resource} />}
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
