import { useState } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  Search,
  Plus,
  FileText,
  Bookmark,
  Download,
  Printer,
  ArrowRight,
  Pencil,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useDemo } from "@/lib/learnly/store";
import { subjects, type Resource } from "@/lib/learnly/data";
import { languages, brand } from "@/lib/learnly/config";
import { PageHeading, Tabs, Back, EmptyState } from "./shared";
const types = [
  "Worksheet",
  "Workbook",
  "Test",
  "Quiz",
  "Flashcards",
  "Story",
  "Activity sheet",
  "Experiment sheet",
  "Revision pack",
];
export function LibraryScreen() {
  const { child, resources, saved, toggleSave, addResource } = useDemo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const nav = useNavigate();
  const [tab, setTab] = useState("All");
  const [query, setQuery] = useState("");
  const [material, setMaterial] = useState("Worksheet");
  const [subject, setSubject] = useState("Language");
  const [topic, setTopic] = useState("Familiar sounds and first words");
  const [pages, setPages] = useState(3);
  const [language, setLanguage] = useState("English");
  const [level, setLevel] = useState("Exploring");
  const [difficulty, setDifficulty] = useState("Gentle");
  const [answerKey, setAnswerKey] = useState(true);
  const [illustrations, setIllustrations] = useState(false);
  const [revision, setRevision] = useState(false);
  const [content, setContent] = useState("");
  const [preview, setPreview] = useState(path.includes("/preview") || path.includes("/edit"));
  const [editing, setEditing] = useState(path.includes("/edit"));
  const [downloaded, setDownloaded] = useState<string[]>([]);
  const creation = path.includes("/create") || path === "/ai/create";
  const id = path.split("/").at(-1);
  const resource = resources.find((r) => r.id === id);
  const filterSaved = path.endsWith("/saved");
  const filterDownloads = path.endsWith("/downloads");
  function makeContent() {
    return `${topic}\n\nA parent-led ${material.toLowerCase()} for ${child.name}.\nLanguage: ${language} · Level: ${level} · ${difficulty}\n\n1. Explore together\nChoose a familiar object, picture, or everyday example. Describe it slowly and invite your child to notice.\n\n2. Try a little activity\n${child.stage === "Explore" ? "Point, name, and pause. Look for a glance, a sound, or a gesture." : "Ask your child to explain what they notice. Draw or write one idea, then try a new example."}\n\n3. Reflect\nWhat caught your child’s attention? What would you like to try again?\n\n${answerKey ? "Parent guidance: responses may vary. Notice curiosity, engagement, and emerging understanding." : ""}\n${revision ? "Revision: revisit a familiar example before trying something new." : ""}\n${illustrations ? "Illustration space: add a familiar picture or drawing." : ""}`;
  }
  function download(r: Resource, word = false) {
    const text =
      r.content ??
      `${r.title}\n\n${r.description}\n\nExplore a familiar example together.\nNotice what catches your child’s interest.\nRecord one observation and a next step.`;
    const body = word
      ? `<html><meta charset="utf-8"><body><h1>${escapeHtml(r.title)}</h1><p>${escapeHtml(text).replaceAll("\n", "<br/>")}</p></body></html>`
      : text;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([body], { type: word ? "application/msword" : "text/plain" }),
    );
    link.download = `${r.title}.${word ? "doc" : "txt"}`;
    link.click();
    URL.revokeObjectURL(link.href);
    setDownloaded((ds) => [...ds, r.id]);
    toast.success("Demo material downloaded");
  }
  const draft: Resource = {
    id: "draft",
    title: topic,
    type: material,
    subject,
    description: "Parent-created demo learning material",
    pages,
    language,
    content: content || makeContent(),
  };
  if (creation)
    return (
      <>
        <Back to="/library" />
        <PageHeading
          title={preview ? "Your Material Preview" : "Create Learning Materials"}
          subtitle="A thoughtful little resource, shaped around your child."
        >
          <span className="status">Demo material builder</span>
        </PageHeading>
        <div className="demo-disclaimer mb-6">
          This builder creates an editable example template, not AI-generated content. Downloads are
          Word-compatible documents or text; PDF uses your browser’s Print → Save as PDF.
        </div>
        {preview ? (
          <>
            <div className="action-row">
              <Button variant="outline" onClick={() => setEditing((e) => !e)}>
                <Pencil />
                {editing ? "Done editing" : "Edit"}
              </Button>
              <Button
                onClick={() => {
                  const r = { ...draft, id: crypto.randomUUID(), childId: child.id };
                  addResource(r);
                  toast.success("Saved to Library");
                  nav({ to: "/library/resource/$id", params: { id: r.id } });
                }}
              >
                Save to Library
              </Button>
              <Button variant="outline" onClick={() => download(draft, true)}>
                <Download />
                Download Word
              </Button>
              <Button variant="outline" onClick={() => window.print()}>
                <Printer />
                Print / Save PDF
              </Button>
              <Button variant="ghost" onClick={() => setPreview(false)}>
                Back to options
              </Button>
            </div>
            <div className="document-page">
              <span className="eyebrow">
                {brand.name} · {material} · {language}
              </span>
              <h2>{topic}</h2>
              {editing ? (
                <textarea
                  className="filter-input h-96!"
                  aria-label="Edit material content"
                  value={content || makeContent()}
                  onChange={(e) => setContent(e.target.value)}
                />
              ) : (
                <p>{content || makeContent()}</p>
              )}
              {Array.from({ length: 3 }, (_, i) => (
                <div key={i} className="document-line" />
              ))}
            </div>
          </>
        ) : (
          <div className="detail-body">
            <div className="form-grid">
              <SelectField
                label="Material type"
                value={material}
                onChange={setMaterial}
                options={types}
              />
              <div>
                <label className="field-label">Child</label>
                <input className="filter-input" readOnly value={`${child.name} · ${child.age}`} />
              </div>
              <SelectField
                label="Subject"
                value={subject}
                onChange={setSubject}
                options={subjects.map((s) => s.name)}
              />
              <div>
                <label className="field-label">Topic or skill</label>
                <input
                  className="filter-input"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
              </div>
              <SelectField
                label="Current level"
                value={level}
                onChange={setLevel}
                options={["Exploring", "Practicing", "Growing", "Confident"]}
              />
              <SelectField
                label="Difficulty"
                value={difficulty}
                onChange={setDifficulty}
                options={["Gentle", "A little stretch", "More challenging"]}
              />
              <div>
                <label className="field-label">Number of pages</label>
                <input
                  className="filter-input"
                  type="number"
                  min="1"
                  max="30"
                  value={pages}
                  onChange={(e) => setPages(Math.max(1, Math.min(30, Number(e.target.value))))}
                />
              </div>
              <SelectField
                label="Language"
                value={language}
                onChange={setLanguage}
                options={languages}
              />
              <div className="form-field full action-row">
                <label className="check-label">
                  <input
                    type="checkbox"
                    checked={answerKey}
                    onChange={(e) => setAnswerKey(e.target.checked)}
                  />
                  Parent guidance / answer key
                </label>
                <label className="check-label">
                  <input
                    type="checkbox"
                    checked={illustrations}
                    onChange={(e) => setIllustrations(e.target.checked)}
                  />
                  Illustration spaces
                </label>
                <label className="check-label">
                  <input
                    type="checkbox"
                    checked={revision}
                    onChange={(e) => setRevision(e.target.checked)}
                  />
                  Revision mode
                </label>
              </div>
            </div>
            <div className="form-actions">
              <Button
                disabled={!topic.trim()}
                onClick={() => {
                  setContent(makeContent());
                  setPreview(true);
                }}
              >
                Create demo template <ArrowRight />
              </Button>
            </div>
          </div>
        )}
      </>
    );
  if (path.includes("/resource/"))
    return (
      <>
        <Back to="/library" />
        {!resource ? (
          <EmptyState text="This resource is not available in this demo visit." />
        ) : (
          <>
            <PageHeading
              title={resource.title}
              subtitle={`${resource.type} · ${resource.subject} · ${resource.pages} pages · ${resource.language}`}
            />
            <div className="action-row">
              <Button onClick={() => toggleSave(resource.id)}>
                <Bookmark />
                {saved.includes(resource.id) ? "Saved" : "Save"}
              </Button>
              <Button variant="outline" onClick={() => download(resource, true)}>
                <Download />
                Download Word
              </Button>
              <Button variant="outline" onClick={() => window.print()}>
                <Printer />
                Print / Save PDF
              </Button>
            </div>
            <div className="document-page">
              <span className="eyebrow">{brand.name} · PARENT-LED LEARNING</span>
              <h2>{resource.title}</h2>
              <p>
                {resource.content ??
                  `${resource.description}\n\nExplore together\nChoose a familiar example and follow your child’s interest.\n\nNotice & connect\nWhat can you see? What happens next?\n\nParent observation\nRecord a little moment of curiosity, connection, or discovery.`}
              </p>
              {Array.from({ length: 4 }, (_, i) => (
                <div className="document-line" key={i} />
              ))}
            </div>
          </>
        )}
      </>
    );
  const filtered = resources.filter(
    (r) =>
      (!filterSaved || saved.includes(r.id)) &&
      (!filterDownloads || downloaded.includes(r.id)) &&
      (tab === "All" || r.type.toLowerCase().includes(tab.toLowerCase().replace(/s$/, ""))) &&
      (r.title + " " + r.subject + " " + r.language).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageHeading
        title={
          filterSaved ? "Saved Resources" : filterDownloads ? "Downloaded Resources" : "Library"
        }
        subtitle="Good things to read, make, try, and return to."
      >
        <Button asChild>
          <Link to="/library/create">
            <Plus />
            Create Material
          </Link>
        </Button>
      </PageHeading>
      <Tabs
        items={[
          "All",
          "Workbooks",
          "Worksheets",
          "Stories",
          "Activities",
          "Flashcards",
          "Printables",
        ]}
        value={tab}
        onChange={setTab}
      />
      <div className="search-field">
        <Search />
        <input
          className="filter-input"
          placeholder="Search by resource, subject, or language..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="content-grid">
        <div className="item-grid">
          {filtered.map((r) => (
            <Link
              key={r.id}
              to="/library/resource/$id"
              params={{ id: r.id }}
              className="resource-card"
            >
              <div className="resource-cover">
                <FileText />
                <span>{r.type}</span>
              </div>
              <h3>{r.title}</h3>
              <p>{r.description}</p>
              <div className="resource-meta">
                <span>
                  {r.subject} · {r.pages} pages
                </span>
                <ArrowRight size={13} />
              </div>
            </Link>
          ))}
        </div>
        <aside>
          <div className="side-panel">
            <h3>Quick Access</h3>
            <div className="flex flex-col gap-2 mt-4">
              <Button variant="ghost" className="justify-start" asChild>
                <Link to="/library/saved">
                  <Bookmark />
                  Saved resources
                </Link>
              </Button>
              <Button variant="ghost" className="justify-start" asChild>
                <Link to="/library/downloads">
                  <Download />
                  Downloaded
                </Link>
              </Button>
              <Button variant="ghost" className="justify-start" asChild>
                <Link to="/library/collection/$id" params={{ id: "discovery" }}>
                  <BookOpen />
                  Collections
                </Link>
              </Button>
            </div>
          </div>
          <div className="side-panel">
            <h3>Subjects</h3>
            {subjects.map((s) => (
              <Button
                variant="ghost"
                className="w-full justify-start text-xs mt-1"
                key={s.id}
                onClick={() => {
                  setQuery(s.name);
                  setTab("All");
                }}
              >
                {s.name}
              </Button>
            ))}
          </div>
        </aside>
      </div>
      {!filtered.length && <EmptyState />}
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
  options: readonly string[];
}) {
  return (
    <div>
      <label className="field-label">{label}</label>
      <select className="filter-input" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
