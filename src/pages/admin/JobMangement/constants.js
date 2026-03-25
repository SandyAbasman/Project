export const DEFAULT_JOB_STATUS = "active";

/** Server page size for `/admin/get-jobs-all/:page/` (align with admin Employees table). */
export const JOB_MANAGEMENT_PAGE_SIZE = 10;

/** Display label for job status (admin applications table — Figma). */
export function formatJobStatusLabel(status) {
  const s = String(status ?? "")
    .trim()
    .toLowerCase();
  if (s === "review" || s === "pending") return "Under Review";
  if (s === "interview") return "Interview";
  if (s === "hired") return "Hired";
  if (s === "completed" || s === "closed") return "Completed";
  if (s === "active") return "Active";
  if (s === "draft") return "Draft";
  if (!s) return "N/A";
  return String(status).replace(/_/g, " ");
}

/** Title-case each whitespace-delimited word for admin POSITION column (display only). */
export function formatJobTitleAsTitleCase(title) {
  const s = String(title ?? "").trim();
  if (!s) return "";
  return s
    .split(/\s+/)
    .map((word) => {
      if (!word) return word;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

/** Pill styles per status — tokens aligned with Figma 1442:27117 rows. */
export function jobStatusBadgeClass(status) {
  const s = String(status ?? "")
    .trim()
    .toLowerCase();
  if (s === "review" || s === "pending")
    return "bg-accent-98 text-accent-30";
  if (s === "interview") return "bg-success-98 text-success-30";
  if (s === "hired" || s === "active")
    return "bg-primary-95 text-primary-20";
  if (s === "completed" || s === "closed")
    return "bg-neutral-95 text-neutral-30";
  if (s === "draft") return "bg-neutral-95 text-neutral-40";
  return "bg-neutral-95 text-neutral-40";
}

function shortlistedCount(job) {
  const n = Number(job?.shortlisted_count);
  return Number.isFinite(n) ? n : 0;
}

function isJobCompletedOrClosed(job) {
  const s = String(job?.status ?? "").trim().toLowerCase();
  return s === "completed" || s === "closed";
}

/** Figma 1442:27277 — Neutral-95 bg, Neutral-40 text (job STATUS “Completed”) */
export const adminJobCompletedStatusPillClassName = [
  "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
  "items-center justify-center rounded-[6.25rem] text-center",
  "bg-neutral-95 font-inter text-Medium-Body-Medium not-italic leading-[normal] text-neutral-40",
].join(" ");

/**
 * Figma 1442:28605 — Application `status: "pending"` → “Applied” (admin candidate table).
 * Neutral-90 bg, Neutral-20 text.
 */
export const adminCandidateAppliedPillClassName = [
  "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
  "items-center justify-center rounded-[6.25rem] text-center",
  "bg-neutral-90 font-inter text-Medium-Body-Medium not-italic leading-[normal] text-neutral-20",
].join(" ");

/** Application `status: "rejected"` — JOB STATUS column in expanded candidate table. */
export const adminCandidateRejectedJobStatusPillClassName = [
  "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
  "items-center justify-center rounded-[6.25rem] text-center",
  "bg-error-95 font-inter text-Medium-Body-Medium not-italic leading-[normal] text-error-40",
].join(" ");

/** Figma 1442:28642 (Hired) — same Success-98 / Success-30 pill as Interview. */
export const adminJobSuccessStatusPillClassName = [
  "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
  "items-center justify-center rounded-[6.25rem] text-center",
  "bg-[#F5FCF7] font-inter text-Medium-Body-Medium not-italic leading-[normal] text-success-30",
].join(" ");

/**
 * STATUS column for admin jobs list.
 * - job.status completed/closed → "Completed" (Figma 1442:27277)
 * - candidate_hired === true → "Hired" (Figma 1442:28642)
 * - shortlisted_count > 0 → "Interview" (Figma 1442:27158)
 * - candidate_hired === false → "Under Review" (Figma 1442:28582)
 * - else → server status label
 */
export function formatAdminJobTableStatusLabel(job) {
  if (job && isJobCompletedOrClosed(job)) {
    return "Completed";
  }
  if (job && job.candidate_hired === true) {
    return "Hired";
  }
  if (job && shortlistedCount(job) > 0) {
    return "Interview";
  }
  if (job && job.candidate_hired === false) {
    return "Under Review";
  }
  return formatJobStatusLabel(job?.status);
}

/** Label typography inside admin **job** STATUS chips — Neutral-20, Medium/Body/Medium. */
const adminJobStatusChipLabelClassName =
  "font-inter text-Medium-Body-Medium not-italic leading-[normal] text-neutral-20";

/**
 * Figma 4753:14925 (Interview) & 1442:28642 (Hired) — Success-98 (#F5FCF7), Success-30 label, p-2.5, pill.
 */
const adminJobInterviewChipLabelClassName =
  "font-inter text-Medium-Body-Medium not-italic leading-[normal] text-success-30";

/** Figma 1442:28582 — Under Review chip: Accent-98, Accent-30 label, p-[10px] → p-2.5, pill. */
const adminJobUnderReviewChipLabelClassName =
  "font-inter text-Medium-Body-Medium not-italic leading-[normal] text-accent-30";

function isUnderReviewServerStatus(job) {
  const s = String(job?.status ?? "")
    .trim()
    .toLowerCase();
  return s === "review" || s === "pending";
}

function isHiredServerStatus(job) {
  return String(job?.status ?? "")
    .trim()
    .toLowerCase() === "hired";
}

function jobStatusBadgeBgOnly(status) {
  const full = jobStatusBadgeClass(status);
  return full
    .split(/\s+/)
    .filter((c) => c && !c.startsWith("text-"))
    .join(" ");
}

/** Full className for the STATUS pill span on the main jobs table & JOB STATUS in CandidateTable. */
export function adminJobTableStatusPillClasses(job) {
  if (job && isJobCompletedOrClosed(job)) {
    return [
      "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
      "items-center justify-center rounded-[6.25rem] text-center bg-neutral-95",
      adminJobStatusChipLabelClassName,
    ].join(" ");
  }
  if (job && job.candidate_hired === true) {
    return [
      "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
      "items-center justify-center rounded-[6.25rem] text-center",
      "bg-[#F5FCF7]",
      adminJobInterviewChipLabelClassName,
    ].join(" ");
  }
  if (job && shortlistedCount(job) > 0) {
    return [
      "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
      "items-center justify-center rounded-[6.25rem] text-center",
      "bg-[#F5FCF7]",
      adminJobInterviewChipLabelClassName,
    ].join(" ");
  }
  if (job && job.candidate_hired === false) {
    return [
      "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
      "items-center justify-center rounded-[6.25rem] text-center bg-accent-98",
      adminJobUnderReviewChipLabelClassName,
    ].join(" ");
  }
  if (
    job &&
    String(job?.status ?? "")
      .trim()
      .toLowerCase() === "interview"
  ) {
    return [
      "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
      "items-center justify-center rounded-[6.25rem] text-center",
      "bg-[#F5FCF7]",
      adminJobInterviewChipLabelClassName,
    ].join(" ");
  }
  if (job && isUnderReviewServerStatus(job)) {
    return [
      "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
      "items-center justify-center rounded-[6.25rem] text-center bg-accent-98",
      adminJobUnderReviewChipLabelClassName,
    ].join(" ");
  }
  if (job && isHiredServerStatus(job)) {
    return [
      "inline-flex w-[8.3125rem] shrink-0 gap-2.5 p-2.5",
      "items-center justify-center rounded-[6.25rem] text-center",
      "bg-[#F5FCF7]",
      adminJobInterviewChipLabelClassName,
    ].join(" ");
  }
  return [
    "inline-flex min-h-[2.25rem] min-w-[6.5rem] items-center justify-center",
    "rounded-full px-2.5 py-2 text-center",
    adminJobStatusChipLabelClassName,
    jobStatusBadgeBgOnly(job?.status),
  ].join(" ");
}

/** Submitted column: YYYY-MM-DD (local) to match Figma. */
export function formatSubmittedIsoDate(isoString) {
  if (isoString == null || isoString === "") return "—";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "—";
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
