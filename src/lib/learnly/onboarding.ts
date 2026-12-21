export const onboardingRoutes = [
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
] as const;

export function isOnboardingPath(pathname: string) {
  return onboardingRoutes.some((route) => route === pathname);
}
