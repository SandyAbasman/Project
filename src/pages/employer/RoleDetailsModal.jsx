import { Calendar, Clock, MapPin, X } from "lucide-react";
import { MobileModalStackedCloseHeader } from "../../components/MobileModalStackedCloseHeader";
import { Modal } from "../../components/employer/payment-history/modal";
import Button from "../../components/Button";
import { formatRoleLabel, formatDate, formatDuration, formatLocation } from "./BulkLaborRequestsCreate/formatters";

/** Format naira for role cards (invoice amount or legacy budget strings). */
function formatRoleAmountDisplay(value) {
  if (value == null || value === "") return "—";
  const n =
    typeof value === "number"
      ? value
      : Number(String(value).replace(/,/g, ""));
  if (!Number.isNaN(n)) {
    return `₦${n.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })}`;
  }
  return String(value);
}

/** Single role card – Job Role, Amount, Duration, Start Date, Location, Special Requirements. Exported for use in BulkRequestDetailModal. */
export function RoleDetailCard({ role, index }) {
  const title = role.title ?? formatRoleLabel(role.job_title) ?? formatRoleLabel(role.job_role) ?? "Role";
  const jobRole = formatRoleLabel(role.job_role) ?? role.job_role ?? "—";
  const amountDisplay =
    role.invoice_amount !== undefined && role.invoice_amount !== null
      ? formatRoleAmountDisplay(role.invoice_amount)
      : formatRoleAmountDisplay(role.budget);
  const duration = role.duration != null ? formatDuration(role.duration) : (role.duration_text ?? "—");
  const startDate = role.start_date ? formatDate(role.start_date) : (role.start_date_text ?? "—");
  const location = formatLocation(role.location) || role.location || "—";
  const specialRequirements = (role.notes ?? role.special_requirements ?? "").trim() || "None";

  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-2xl bg-neutral-98 p-4 md:p-6">
      <div className="flex items-center gap-2 border-b border-neutral-90 pb-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-40 text-Medium-Body-Small font-medium text-white">
          {index + 1}
        </span>
        <span className="min-w-0 truncate text-Semi-bold-Headline-Small text-neutral-20">{title}</span>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <img src="/images/suitcase.svg" alt="" className="h-4 w-4 opacity-70" style={{ filter: "brightness(0)" }} aria-hidden />
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="text-Regular-Body-Large text-neutral-40">Job Role</span>
            <span className="truncate text-Medium-Body-Small text-neutral-20">{jobRole}</span>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <span className="text-sm font-medium text-neutral-60" aria-hidden>₦</span>
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="text-Regular-Body-Large text-neutral-40">Amount</span>
            <span className="truncate text-Medium-Body-Small text-neutral-20">{amountDisplay}</span>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <Clock className="h-4 w-4 text-neutral-60" />
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="text-Regular-Body-Large text-neutral-40">Duration</span>
            <span className="truncate text-Medium-Body-Small text-neutral-20">{duration}</span>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <Calendar className="h-4 w-4 text-neutral-60" />
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="text-Regular-Body-Large text-neutral-40">Start Date</span>
            <span className="truncate text-Medium-Body-Small text-neutral-20">{startDate}</span>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2 sm:col-span-2 md:col-span-1">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-90">
            <MapPin className="h-4 w-4 text-neutral-60" />
          </span>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="text-Regular-Body-Large text-neutral-40">Location</span>
            <span className="truncate text-Medium-Body-Small text-neutral-20">{location}</span>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col items-start gap-2 rounded-lg bg-secondary-40 p-4">
        <h2 className="text-Semi-bold-Title-Medium text-white">Special Requirements</h2>
        <p className="min-w-0 break-words text-Regular-Body-Medium text-white whitespace-pre-wrap">
          {specialRequirements}
        </p>
      </div>
    </div>
  );
}

export const DEFAULT_ROLE_DETAILS = [
  {
    title: "Site Plumber",
    job_role: "plumber",
    budget: "900,000",
    duration: 30,
    start_date: "2025-06-26",
    location: "Lagos",
    notes: "All workers must have prior experience working on high-rise construction sites and must possess valid safety certification. Workers are required to bring their own personal protective equipment (PPE), including helmets, safety boots, and reflective vests. Preference will be given to candidates who can start within 48 hours and are familiar with using scaffolding equipment.",
  },
  {
    title: "Painter",
    job_role: "painter",
    budget: "450,000",
    duration: 30,
    start_date: "2025-06-26",
    location: "Lagos",
    notes: "All workers must have prior experience working on high-rise construction sites and must possess valid safety certification. Workers are required to bring their own personal protective equipment (PPE), including helmets, safety boots, and reflective vests. Preference will be given to candidates who can start within 48 hours and are familiar with using scaffolding equipment.",
  },
];

export function RoleDetailsModal({ isOpen, onClose, roles = DEFAULT_ROLE_DETAILS, onReject, onAccept }) {
  const list = Array.isArray(roles) && roles.length > 0 ? roles : DEFAULT_ROLE_DETAILS;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="5xl"
      contentClassName="px-0 pb-4 pt-5 sm:p-6 sm:pb-4 bg-white"
    >
      <div className="flex w-full flex-col gap-6 rounded-2xl bg-white px-4 py-2 sm:px-0">
        <MobileModalStackedCloseHeader
          title={
            <h2 className="font-inter text-[2rem] font-semibold leading-tight tracking-[0.15px] text-neutral-20">
              Role Details
            </h2>
          }
          onClose={onClose}
          className="!px-0"
        />
        <div className="hidden border-b border-neutral-90 pb-4 md:flex md:flex-row md:items-center md:justify-between">
          <h2 className="font-inter text-Semi-bold-Headline-Small tracking-[0.15px] text-neutral-20">
            Role Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-neutral-60 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-col gap-6 overflow-y-auto max-h-[60vh]">
          {list.map((role, idx) => (
            <RoleDetailCard key={idx} role={role} index={idx} />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-neutral-90 pt-4">
          <Button
            type="button"
            onClick={() => { onReject?.(); onClose(); }}
            className="flex w-[16.9375rem] items-center justify-center gap-2.5 rounded-[6.25rem] border border-[#FFA893] bg-[#FFF7F4] px-6 py-3 font-inter text-Medium-Body-Medium text-accent-60 hover:opacity-90"
          >
            Reject Offer
          </Button>
          <Button
            type="button"
            onClick={() => { onAccept?.(); onClose(); }}
            className="flex w-[16.9375rem] items-center justify-center gap-2.5 rounded-[6.25rem] bg-primary-40 px-6 py-3 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50"
          >
            Accept Offer
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default RoleDetailsModal;
