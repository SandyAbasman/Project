import { EMPLOYER_TOUR_STEPS } from "./employerTourSteps";
import { employerTourDataAttrs, tourSelector } from "./tour-targets";

/** Routes aligned with DashboardLayout employer nav links for sidebar spotlight steps */
const EMPLOYER_TOUR_SIDEBAR_NAV_ROUTES = new Map([
  [tourSelector(employerTourDataAttrs.sidebarCreateJobs), "/employer/createjobs"],
  [tourSelector(employerTourDataAttrs.sidebarMyJobs), "/employer/jobs"],
  [
    tourSelector(employerTourDataAttrs.sidebarBulkLaborRequests),
    "/employer/bulk-labor-requests",
  ],
  [tourSelector(employerTourDataAttrs.sidebarProjects), "/employer/projects"],
  [tourSelector(employerTourDataAttrs.sidebarPayments), "/employer/payments"],
  [tourSelector(employerTourDataAttrs.sidebarProfile), "/employer/profile"],
  [tourSelector(employerTourDataAttrs.sidebarSupport), "/employer/support"],
  [tourSelector(employerTourDataAttrs.sidebarSettings), "/employer/settings"],
]);

function prependRouteNavigateToSteps(steps, navigate) {
  if (typeof navigate !== "function") return steps;
  return steps.map((step) => {
    const path =
      typeof step.element === "string"
        ? EMPLOYER_TOUR_SIDEBAR_NAV_ROUTES.get(step.element)
        : undefined;
    if (!path) return step;
    const priorStart = step.onHighlightStarted;
    return {
      ...step,
      onHighlightStarted(element, driveStep, ctx) {
        navigate(path);
        priorStart?.(element, driveStep, ctx);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            ctx.driver.refresh();
          });
        });
      },
    };
  });
}

function resolveActiveSteps() {
  return EMPLOYER_TOUR_STEPS.filter((step) => {
    const sel = step.element;
    if (typeof sel !== "string") return true;
    return Boolean(document.querySelector(sel));
  });
}

/**
 * Runs driver.js spotlight tour (lazy-loaded). Calls onComplete when the driver is destroyed.
 */
export async function runEmployerDriverTour({
  onComplete,
  navigate,
} = {}) {
  const { driver } = await import("driver.js");
  await new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve));
  });

  let completedByDone = false;
  const resolved = prependRouteNavigateToSteps(resolveActiveSteps(), navigate);
  const steps = resolved.map((step, index) => ({
    ...step,
    popover: {
      ...step.popover,
      // Keep "previous" slot enabled on step 0; we use it as Skip (not Back).
      disableButtons: [],
      ...(index === resolved.length - 1
        ? {
            onNextClick: (_element, _step, { driver }) => {
              completedByDone = true;
              driver.destroy();
            },
          }
        : {}),
      // Final step: only Done (driver uses doneBtnText when there is no next step).
      ...(index === resolved.length - 1 ? { showButtons: ["next"] } : {}),
    },
  }));
  const safeSteps =
    steps.length > 0
      ? steps
      : [
          {
            popover: {
              title: "Quick tour",
              description:
                "Some highlights are hidden on this screen size. Try the tour again on a larger screen or from the dashboard.",
              side: "over",
              align: "center",
              showButtons: ["next"],
            },
          },
        ];

  const driverObj = driver({
    showProgress: false,
    popoverClass: "employer-guided-driver-popover",
    overlayColor: "rgb(147, 147, 147)",
    overlayOpacity: 0.5,
    stagePadding: 10,
    stageRadius: 8,
    popoverOffset: 16,
    nextBtnText: "Next",
    prevBtnText: "Skip for now",
    doneBtnText: "Done",
    smoothScroll: true,
    onPrevClick: (_element, _step, { driver }) => {
      driver.destroy();
    },
    steps: safeSteps,
    onDestroyed: () => {
      onComplete?.({ completedByDone });
    },
  });

  driverObj.drive();
}
