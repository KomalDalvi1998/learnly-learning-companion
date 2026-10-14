import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Download, Printer, Bookmark, CalendarPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { PrintableResource } from "@/lib/learnly/resources/types";
import { pageSvg, svgData } from "@/lib/learnly/resources/templates";
import { exportResource, printResource } from "@/lib/learnly/resources/export";
import { useDemo } from "@/lib/learnly/store";
import { subjects } from "@/lib/learnly/data";
export function ResourcePreview({
  resource,
  illustrations = resource.includeIllustrations !== false,
}: {
  resource: PrintableResource;
  illustrations?: boolean;
}) {
  return (
    <div className="printable-preview" aria-label="Worksheet preview">
      {resource.activityPages.map((p, i) => (
        <figure className="worksheet-sheet" key={i}>
          <img
            src={svgData(pageSvg(p, resource, i + 1, resource.pages, illustrations))}
            alt={`${p.title}: ${p.instruction}`}
            width={1000}
            height={1414}
          />
          <figcaption className="small text-center">
            Page {i + 1} of {resource.pages}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
export function ResourceActions({ resource }: { resource: PrintableResource }) {
  const { saved, toggleSave, markDownloaded, addPlan, child, childAge } = useDemo();
  const [parent, setParent] = useState(false);
  const [answers, setAnswers] = useState(false);
  const [busy, setBusy] = useState("");
  const [confirm, setConfirm] = useState(false);
  async function download(format: "pdf" | "docx") {
    setBusy(format);
    try {
      await exportResource(resource, format, parent, answers);
      markDownloaded(resource.id);
      toast.success("Your material is ready");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not create the document");
    } finally {
      setBusy("");
    }
  }
  const subject = subjects.find((s) => s.name === resource.subject) ?? subjects[0];
  return (
    <div className="resource-actions">
      <div className="action-row">
        <Button onClick={() => toggleSave(resource.id)} variant="outline">
          <Bookmark />
          {saved.includes(resource.id) ? "Saved" : "Save"}
        </Button>
        <Button disabled={!!busy} onClick={() => download("pdf")}>
          <Download />
          {busy === "pdf" ? "Preparing…" : "Download PDF"}
        </Button>
        <Button disabled={!!busy} variant="outline" onClick={() => download("docx")}>
          <Download />
          {busy === "docx" ? "Preparing…" : "Download Word"}
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            try {
              printResource(resource, parent, answers);
            } catch (e) {
              toast.error(String(e));
            }
          }}
        >
          <Printer />
          Print
        </Button>
        <Button variant="outline" onClick={() => setConfirm(!confirm)}>
          <CalendarPlus />
          Add to Plan
        </Button>
      </div>
      <div className="action-row mt-3">
        <label className="check-label">
          <input type="checkbox" checked={parent} onChange={(e) => setParent(e.target.checked)} />
          Include separate parent guidance
        </label>
        {resource.activityPages.some((p) => p.answers?.length) && (
          <label className="check-label">
            <input
              type="checkbox"
              checked={answers}
              onChange={(e) => setAnswers(e.target.checked)}
            />
            Include answer key
          </label>
        )}
      </div>
      {confirm && (
        <div className="info-band mt-4">
          <div className="min-w-0">
            <h3>Assign to {child.name}?</h3>
            <p>
              This material is for ages {resource.ageBandId}; {child.name} is {child.age}. Confirm
              suitability before adding it.
            </p>
            {childAge < 12 && (
              <p>Learning starts at 1 year. You can plan a future caregiver-supported activity.</p>
            )}
          </div>
          <Button
            onClick={() => {
              addPlan(
                resource.id,
                1,
                `Parent selected ages ${resource.ageBandId}; suitability reviewed`,
              );
              setConfirm(false);
            }}
          >
            Confirm and add
          </Button>
        </div>
      )}
      <div className="action-row mt-4">
        <Link
          className="text-link"
          to="/learn/subject/$subjectId"
          params={{ subjectId: subject.id }}
        >
          Explore {resource.subject}
        </Link>
        <Link className="text-link" to="/learn/skill/$skillId" params={{ skillId: subject.id }}>
          Related skill: {resource.skill}
        </Link>
      </div>
    </div>
  );
}
export function ParentGuidance({ resource }: { resource: PrintableResource }) {
  return (
    <>
      {resource.parentGuidance && (
        <details className="parent-guidance">
          <summary>For the parent</summary>
          <p className="page-subtitle mt-3">{resource.parentGuidance}</p>
          <p className="small mt-3">
            Skill: {resource.skill}. Follow the learner’s abilities and interest; age bands are
            guidance.
          </p>
        </details>
      )}
    </>
  );
}
