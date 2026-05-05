import { EMPLOYER_TOUR_STEPS } from "./employerTourSteps";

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
export async function runEmployerDriverTour({ onComplete } = {}) {
  const { driver } = await import("driver.js");
  await new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve));
  });

  const resolved = resolveActiveSteps();
  const steps = resolved.map((step, index) => ({
    ...step,
    popover: {
      ...step.popover,
      // Keep "previous" slot enabled on step 0; we use it as Skip (not Back).
      disableButtons: [],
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
      onComplete?.();
    },
  });

  driverObj.drive();
}
