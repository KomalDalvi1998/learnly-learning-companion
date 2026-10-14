import type { PrintableResource } from "./types";
const norm = (s: string) => s.trim().toLocaleLowerCase().replace(/\s+/g, " ");
export function duplicateKind(
  a: PrintableResource,
  b: PrintableResource,
): "exact" | "similar" | null {
  if (a.ageBandId !== b.ageBandId || a.language !== b.language || a.subject !== b.subject)
    return null;
  const content = JSON.stringify(a.activityPages) === JSON.stringify(b.activityPages);
  if (
    content &&
    norm(a.title) === norm(b.title) &&
    norm(a.skill) === norm(b.skill) &&
    a.difficulty === b.difficulty &&
    a.includeIllustrations === b.includeIllustrations
  )
    return "exact";
  return content || (norm(a.title) === norm(b.title) && norm(a.skill) === norm(b.skill))
    ? "similar"
    : null;
}
