import { parseIsoDate, todayIsoDate } from "./dates";

export const ageBands = [
  { id: "1-2", label: "1–2 years", min: 12, max: 24, stage: "Explore" },
  { id: "2-3", label: "2–3 years", min: 24, max: 36, stage: "Build" },
  { id: "3-5", label: "3–5 years", min: 36, max: 60, stage: "Build" },
  { id: "5-8", label: "5–8 years", min: 60, max: 96, stage: "Expand" },
  { id: "8-10", label: "8–10 years", min: 96, max: 120, stage: "Grow" },
  { id: "10-12", label: "10–12 years", min: 120, max: 144, stage: "Grow" },
  { id: "12-15", label: "12–15 years", min: 144, max: 180, stage: "Advance" },
  { id: "15+", label: "15+ years", min: 180, max: null, stage: "Advance" },
] as const;
export type AgeBandId = (typeof ageBands)[number]["id"];
export function ageMonths(dob: string, now?: Date) {
  const birth = new Date(`${dob}T00:00:00Z`);
  if (!Number.isFinite(birth.getTime())) return 0;
  const ref = now ?? parseIsoDate(todayIsoDate());
  return Math.max(
    0,
    (ref.getUTCFullYear() - birth.getUTCFullYear()) * 12 +
      ref.getUTCMonth() -
      birth.getUTCMonth() -
      (ref.getUTCDate() < birth.getUTCDate() ? 1 : 0),
  );
}
export function bandForMonths(months: number) {
  return ageBands.find((b) => months >= b.min && (b.max === null || months < b.max)) ?? ageBands[0];
}
export function bandById(id: string) {
  return ageBands.find((b) => b.id === id) ?? ageBands[0];
}
export function calculatedAge(dob: string, now?: Date) {
  const months = ageMonths(dob, now);
  return months < 12
    ? `${months} months`
    : `${Math.floor(months / 12)} ${months < 24 ? "year" : "years"}`;
}
