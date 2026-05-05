import { ADMIN_TOUR_STEPS } from "./adminTourSteps";
import { adminTourDataAttrs, tourSelector } from "./tour-targets";

const ADMIN_TOUR_SIDEBAR_NAV_ROUTES = new Map([
  [tourSelector(adminTourDataAttrs.sidebarDashboard), "/admin/dashboard"],
  [tourSelector(adminTourDataAttrs.sidebarJobManagement), "/admin/jobmanagement"],
  [
    tourSelector(adminTourDataAttrs.sidebarBulkLaborRequests),
    "/admin/bulk-labor-requests",
  ],
  [tourSelector(adminTourDataAttrs.sidebarNotification), "/admin/notification"],
  [tourSelector(adminTourDataAttrs.sidebarEmployers), "/admin/employers"],
  [tourSelector(adminTourDataAttrs.sidebarEmployees), "/admin/employees"],
  [tourSelector(adminTourDataAttrs.sidebarBlog), "/admin/blog"],
  [tourSelector(adminTourDataAttrs.sidebarProject), "/admin/project-management"],
  [tourSelector(adminTourDataAttrs.sidebarPayment), "/admin/payment"],
  [tourSelector(adminTourDataAttrs.sidebarSupport), "/admin/support"],
]);

function prependRouteNavigateToSteps(steps, navigate) {
  if (typeof navigate !== "function") return steps;
  return steps.map((step) => {
    const path =
      typeof step.element === "string"
        ? ADMIN_TOUR_SIDEBAR_NAV_ROUTES.get(step.element)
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
  return ADMIN_TOUR_STEPS.filter((step) => {
    const sel = step.element;
    if (typeof sel !== "string") return true;
    return Boolean(document.querySelector(sel));
  });
}

export async function runAdminDriverTour({ onComplete, navigate } = {}) {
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
                "Some highlights are hidden on this screen. Try the tour again on a larger screen or from the dashboard.",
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
