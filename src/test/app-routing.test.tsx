import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it.each([
    "/today",
    "/learn",
    "/learn/subject/language",
    "/learn/skill/language",
    "/learn/collection/discovery",
    "/learning-path",
    "/learning-path/stage/explore",
    "/learning-path/skill/language",
    "/plan",
    "/plan/week",
    "/plan/month",
    "/plan/activity/p1",
    "/plan/settings",
    "/calendar",
    "/progress",
    "/progress/skills",
    "/progress/activities",
    "/progress/milestones",
    "/progress/subjects",
    "/progress/growth",
    "/progress/history",
    "/progress/reports",
    "/progress/milestones/familiar-voice",
    "/assessments",
    "/assessments/create",
    "/assessments/listening-observation",
    "/assessments/listening-observation/take",
    "/assessments/listening-observation/results",
    "/assessments/listening-observation/analysis",
    "/assessments/listening-observation/reinforcement",
    "/library",
    "/library/create",
    "/library/create/preview",
    "/library/create/edit",
    "/library/resource/first-words",
    "/library/collection/discovery",
    "/library/saved",
    "/library/downloads",
    "/ai",
    "/ai/chat/anvi",
    "/ai/teach",
    "/ai/analyse",
    "/ai/create",
    "/ai/recommendation/r1",
    "/activity/story-time",
    "/activity/story-time/start",
    "/activity/story-time/reflection",
    "/child-profile",
    "/settings",
    "/welcome",
    "/family-setup",
    "/add-child",
    "/child-interests",
    "/learning-preferences",
    "/languages",
    "/parent-goals",
    "/curriculum-recommendation",
    "/recommended-learning-path",
    "/complete",
    "/search",
    "/notifications",
  ])("matches the requested supporting page %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.pathname.replace(/\/$/, "")).toBe(path);
  });
});
