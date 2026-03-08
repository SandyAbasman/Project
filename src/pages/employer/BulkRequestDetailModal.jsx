import { useState } from "react";
import { useNavigate } from "react-router";
import { X } from "lucide-react";
import { Modal } from "../../components/employer/payment-history/modal";
import Button from "../../components/Button";
import { RoleDetailCard, DEFAULT_ROLE_DETAILS } from "./RoleDetailsModal";

const STATUS_PILL_STYLES = {
  "Pending Review": "bg-[#FFEAE4] text-[#990009]", /* Error-95, Error-30 per Figma 5440-15026 */
  "Under Review": "bg-accent-95 text-accent-60",
  Paid: "bg-[#F5FCF7] text-success-40", /* Success-98 per Figma */
  Completed: "bg-neutral-95 text-neutral-20",
};

const DEFAULT_ADMIN_RESPONSE =
  "Your bulk labor request will be reviewed shortly by the admin.";

const UNDER_REVIEW_RESPONSE =
  "We have 6 out of 8 requested talents available. 5 plumbers and 1 electrician. We can source the remaining 2 electricians within 48 hours.";

/**
 * Bulk request detail modal. All data can come from backend:
 * - request: { id, rolesRequested, dateCompleted, status }
 * - adminResponse, availableCount, requestedCount: from backend when status is Under Review
 * - roleDetails: array of { title?, job_role, budget, duration, start_date, location, notes } for View Details section
 * - invoice: passed to parent for ViewInvoiceModal when opened via onViewInvoice
 */
export function BulkRequestDetailModal({
  isOpen,
  onClose,
  request = null,
  adminResponse,
  availableCount,
  requestedCount,
  roleDetails,
  invoice,
  onViewInvoice,
}) {
  const navigate = useNavigate();
  const [showRoleDetails, setShowRoleDetails] = useState(false);
  const [offerAccepted, setOfferAccepted] = useState(false);

  if (!request) return null;

  const roleList = (roleDetails ?? DEFAULT_ROLE_DETAILS);

  const isUnderReview = request.status === "Under Review";
  const responseText = adminResponse ?? (isUnderReview ? UNDER_REVIEW_RESPONSE : DEFAULT_ADMIN_RESPONSE);
  const available = availableCount ?? (isUnderReview ? 6 : 0);
  const requested = requestedCount ?? (isUnderReview ? 8 : 0);

  const statusPillClass =
    STATUS_PILL_STYLES[request.status] ?? "bg-neutral-95 text-neutral-40";

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="4xl">
      <div className="flex w-full flex-col gap-6 rounded-2xl py-[0.5rem] bg-white">
        {/* Header: title, description, close X */}
        {/* Mobile header: title + X in row, description full width below */}
        <div className="flex flex-col gap-2 md:hidden">
          <div className="flex w-full items-center justify-between">
            <h2 className="font-inter text-Semi-bold-Headline-Small tracking-[0.15px] text-neutral-20">
              Bulk Labor Requests
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-md p-1 text-neutral-60 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <p className="font-inter text-Regular-Body-Medium tracking-[0.5px] text-neutral-40">
            Track your bulk labor requests, review talent availability, and
            manage payments.
          </p>
        </div>

        {/* Desktop/tablet header: original layout (title + description block, X on the right) */}
        <div className="hidden flex-col gap-1 md:flex">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <h2 className="font-inter text-Semi-bold-Headline-Small tracking-[0.15px] text-neutral-20">
                Bulk Labor Requests
              </h2>
              <p className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                Track your bulk labor requests, review talent availability, and
                manage payments.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-md p-1 text-neutral-60 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

      <div className="mx-auto flex w-full max-w-[25.5625rem] flex-col items-center justify-start gap-4 rounded-2xl bg-white p-1 md:p-4 sm:max-w-none sm:items-stretch sm:bg-secondary-98 sm:p-6">
  {/* Request ID bar – dark teal */}
  <div className="flex w-full items-center rounded-lg bg-secondary-40 px-4 md:py-6 py-3">
          <span className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-white">
            Request {request.id}
          </span>
        </div>

        {/* Request details grid */}
        <div className="grid min-w-0 w-full items-center justify-items-start gap-2 overflow-hidden px-2 sm:grid-cols-1 md:grid-cols-4 sm:gap-3 sm:p-4">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="whitespace-nowrap text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
              Date Submitted
            </span>
            <span className="truncate whitespace-nowrap text-Medium-Body-Small text-neutral-20 md:text-Medium-Body-Medium">
              {request.dateCompleted}
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="whitespace-nowrap text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
              Role Requested
            </span>
            <span className="truncate whitespace-nowrap text-Medium-Body-Small text-neutral-20 md:text-Medium-Body-Medium">
              {request.rolesRequested}
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="whitespace-nowrap text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
              Status
            </span>
            <span
              className={`inline-flex shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] font-inter text-Regular-Body-Small leading-6 tracking-[0.03125rem] whitespace-nowrap md:text-Regular-Body-Medium ${
                request.status === "Paid"
                  ? "w-[4.625rem] py-1 px-0"
                  : "w-[9.875rem] md:w-fit md:px-3 md:py-1.5"
              } ${statusPillClass}`}
            >
              {request.status}
            </span>
          </div>
          <div className="flex min-w-0 max-w-full flex-col gap-1">
            {request.status === "Paid" && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(`/employer/bulk-labor-requests/${request.id}/assigned-talents`);
                }}
                className="flex max-w-full w-full min-w-0 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-[6.25rem] bg-primary-40 px-6 py-3 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-40 md:w-[14.1875rem]"
                aria-label="View assigned talents"
              >
                View Assigned Talents
              </button>
            )}
          </div>
        </div>

        {/* Admin Response – label inside bordered box */}
        <div className="flex min-h-[5.5625rem] w-full shrink-0 flex-col items-start justify-center gap-2 rounded-lg border-l-4 border-secondary-40 bg-secondary-95 p-3 sm:p-4">
          <span className="font-inter text-sm font-medium leading-5 text-secondary-30 tracking-[0.00625rem]">
            Admin Response
          </span>
          <p className=" text-secondary-50 text-Regular-Body-Small md:text-Regular-Body-Medium">
              {responseText}
          </p>
          {isUnderReview && requested > 0 && (
            <div className="flex items-center gap-4 pt-1">
              <span className="font-inter text-xs font-normal leading-4 text-success-40 tracking-[0.025rem]">
                Available: {available}
              </span>
              <span className="font-inter text-xs font-normal leading-4 text-secondary-40 tracking-[0.025rem]">
                Requested: {requested}
              </span>
            </div>
          )}
        </div>

        {/* Action buttons – when Under Review; Role Details shown only after View Details is clicked */}
        {isUnderReview && (
          <>
            {showRoleDetails && (
              <div className="flex flex-col gap-4 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-inter text-Semi-bold-Headline-Small tracking-[0.15px] text-neutral-20">
                    Role Details
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowRoleDetails(false)}
                    className="rounded-md p-1 text-neutral-60 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40"
                    aria-label="Close role details"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <div className="flex flex-col gap-6">
                  {roleList.map((role, idx) => (
                    <RoleDetailCard key={idx} role={role} index={idx} />
                  ))}
                </div>
              </div>
            )}
            <div
              className={`flex w-full flex-col gap-3 pt-2 md:flex-row md:flex-wrap md:items-center ${
                showRoleDetails || offerAccepted ? "justify-between border-t border-neutral-90 pt-4" : ""
              }`}
            >
              {offerAccepted ? (
                <>
                  <button
                    type="button"
                    onClick={() => setOfferAccepted(false)}
                    className="flex h-[2.75rem] w-full items-center justify-center gap-2.5 rounded-[6.25rem] border border-neutral-95 bg-white px-6 py-2 font-inter text-Medium-Body-Medium text-neutral-20 hover:bg-neutral-98 md:w-[22.3125rem]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={onViewInvoice}
                    className="flex w-full items-center justify-center gap-2.5 rounded-[6.25rem] bg-primary-40 px-6 py-3 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50 md:w-[22.3125rem]"
                  >
                    View Invoice
                  </button>
                </>
              ) : (
                <>
                  {!showRoleDetails && (
                    <button
                      type="button"
                      onClick={() => setShowRoleDetails(true)}
                      className="flex h-[2.75rem] w-full items-center justify-center gap-2.5 rounded-[6.25rem] border border-neutral-95 bg-white px-6 py-2 font-inter text-Medium-Body-Medium text-neutral-20 hover:bg-neutral-98 md:w-[14.6875rem]"
                    >
                      View Details
                    </button>
                  )}
                  <button
                    type="button"
                    className="flex w-full items-center justify-center gap-2.5 rounded-[6.25rem] border border-[#FFA893] bg-[#FFF7F4] px-6 py-3 font-inter text-Medium-Body-Medium text-accent-60 hover:opacity-90 md:w-[16.9375rem]"
                  >
                    Reject Offer
                  </button>
                  <button
                    type="button"
                    onClick={() => setOfferAccepted(true)}
                    className="flex w-full items-center justify-center gap-2.5 rounded-[6.25rem] bg-primary-40 px-6 py-3 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50 md:w-[16.9375rem]"
                  >
                    Accept Offer
                  </button>
                </>
              )}
            </div>
          </>
        )}
        </div>
      </div>
    </Modal>
  );
}

export default BulkRequestDetailModal;
