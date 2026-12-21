import { describe, it, expect } from "vitest";
import { deriveParentName, resolveChildren } from "./persistence";
import { initialChildren } from "./data";
import { isOnboardingPath } from "./onboarding";

describe("Authenticated user isolation and parent identity", () => {
  it("never exposes Anvi or Aarav demo children when userId is authenticated", () => {
    const rows = resolveChildren({ demo: true, userId: "parent-123", rows: [] });
    expect(rows).toEqual([]);
    expect(rows.some((c) => c.id === "anvi" || c.id === "aarav")).toBe(false);
  });

  it("returns only the authenticated parent's own child records", () => {
    const realChild = {
      ...initialChildren[0],
      id: "real-child-1",
      name: "Meera",
    };
    const rows = resolveChildren({ demo: true, userId: "parent-123", rows: [realChild] });
    expect(rows).toHaveLength(1);
    expect(rows[0]?.name).toBe("Meera");
  });

  it("derives parent name from metadata or email without falling back to demo names", () => {
    expect(
      deriveParentName({ email: "priya@example.com", user_metadata: { full_name: "Priya Nair" } }),
    ).toBe("Priya Nair");
    expect(deriveParentName({ email: "arjun.sharma@example.com", user_metadata: {} })).toBe(
      "arjun.sharma",
    );
    expect(deriveParentName({ user_metadata: {} })).toBe("Parent");
  });

  it("recognizes onboarding routes for zero-child redirect gating", () => {
    expect(isOnboardingPath("/welcome")).toBe(true);
    expect(isOnboardingPath("/add-child")).toBe(true);
    expect(isOnboardingPath("/today")).toBe(false);
  });
});
