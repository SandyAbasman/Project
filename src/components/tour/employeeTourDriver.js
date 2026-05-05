import { EMPLOYEE_TOUR_STEPS } from "./employeeTourSteps";
import { employeeTourDataAttrs, tourSelector } from "./tour-targets";

function isSelectorVisible(sel) {
  const el = document.querySelector(sel);
  if (!el) return false;
  const { width, height } = el.getBoundingClientRect();
  return width > 0 && height > 0;
}

const findJobsNavSel = tourSelector(employeeTourDataAttrs.findJobsCta);
const findJobsSidebarSel = tourSelector(employeeTourDataAttrs.sidebarFindJobs);
const notificationsBellSel = tourSelector(employeeTourDataAttrs.notificationsBell);
const notificationsSidebarSel = tourSelector(employeeTourDataAttrs.sidebarNotification);

/** Routes aligned with DashboardLayout employee nav links for sidebar spotlight steps */
const EMPLOYEE_TOUR_SIDEBAR_NAV_ROUTES = new Map([
  [tourSelector(employeeTourDataAttrs.sidebarDashboard), "/employee/dashboard"],
  [tourSelector(employeeTourDataAttrs.sidebarFindJobs), "/employee/searchjobs"],
  [tourSelector(employeeTourDataAttrs.sidebarResume), "/employee/resume"],
  [tourSelector(employeeTourDataAttrs.sidebarNotification), "/employee/notification"],
  [tourSelector(employeeTourDataAttrs.sidebarBlog), "/employee/blog"],
  [tourSelector(employeeTourDataAttrs.sidebarManageJobs), "/employee/managejobs"],
  [tourSelector(employeeTourDataAttrs.sidebarPortfolio), "/employee/portfolio"],
  [tourSelector(employeeTourDataAttrs.sidebarProfile), "/employee/profile"],
  [tourSelector(employeeTourDataAttrs.sidebarPayment), "/employee/payment"],
  [tourSelector(employeeTourDataAttrs.sidebarSupport), "/employee/support"],
  [tourSelector(employeeTourDataAttrs.sidebarSettings), "/employee/settings"],
]);

function prependRouteNavigateToSteps(steps, navigate) {
  if (typeof navigate !== "function") return steps;
  return steps.map((step) => {
    const path =
      typeof step.element === "string"
        ? EMPLOYEE_TOUR_SIDEBAR_NAV_ROUTES.get(step.element)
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
  return EMPLOYEE_TOUR_STEPS.map((step) => {
    if (
      typeof step.element === "string" &&
      step.element === findJobsNavSel &&
      !isSelectorVisible(findJobsNavSel)
    ) {
      return {
        ...step,
        element: findJobsSidebarSel,
        popover: {
          ...step.popover,
          side: "right",
          align: "center",
        },
      };
    }
    if (
      typeof step.element === "string" &&
      step.element === notificationsBellSel &&
      !isSelectorVisible(notificationsBellSel)
    ) {
      return {
        ...step,
        element: notificationsSidebarSel,
        popover: {
          ...step.popover,
          side: "right",
          align: "center",
        },
      };
    }
    return step;
  }).filter((step) => {
    const sel = step.element;
    if (typeof sel !== "string") return true;
    return Boolean(document.querySelector(sel));
  });
}

/**
 * Employee driver.js spotlight. Reuses guided popover styling (employer-guided-driver-popover).
 */
export async function runEmployeeDriverTour({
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
      disableButtons: [],
      ...(index === resolved.length - 1
        ? {
            onNextClick: (_element, _step, { driver }) => {
              completedByDone = true;
              driver.destroy();
            },
          }
        : {}),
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
                "Some highlights are hidden on this screen. Try the tour again on a larger screen or from your dashboard.",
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
