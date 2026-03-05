import { useState } from "react";
import { X } from "lucide-react";
import { Modal } from "../../components/employer/payment-history/modal";
import Button from "../../components/Button";
import { RoleDetailCard, DEFAULT_ROLE_DETAILS } from "./RoleDetailsModal";

const STATUS_PILL_STYLES = {
  "Pending Review": "bg-[#FFE5E5] text-[#990009]",
  "Under Review": "bg-accent-95 text-accent-60",
  Paid: "bg-success-95 text-success-40",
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
        <div className="flex flex-col gap-1">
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

<div className="flex flex-col gap-6 bg-secondary-98 rounded-lg p-[1rem]">
  {/* Request ID bar – dark teal */}
  <div className="flex w-full items-center rounded-lg bg-secondary-40 px-4 py-6">
          <span className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-white">
            Request {request.id}
          </span>
        </div>

        {/* Request details grid */}
        <div className="grid  gap-20 sm:grid-cols-1 md:grid-cols-3 p-[1rem]">
          <div className="flex flex-col gap-1">
            <span className="font-inter text-Regular-Body-Large text-neutral-40 tracking-[0.03125rem] leading-6">
              Date Submitted
            </span>
            <span className="font-inter text-Medium-Title-Medium text-neutral-20 leading-6 tracking-[0.00938rem]">
              {request.dateCompleted}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-inter text-Regular-Body-Large text-neutral-40 tracking-[0.03125rem] leading-6">
              Role Requested
            </span>
            <span className="font-inter text-Medium-Title-Medium text-neutral-20 leading-6 tracking-[0.00938rem]">
              {request.rolesRequested}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-inter text-Regular-Body-Large text-neutral-40 tracking-[0.03125rem] leading-6">
              Status
            </span>
            <span
              className={`inline-flex w-fit rounded-[100px] px-3 py-1.5 font-inter text-Regular-Body-Large leading-6 tracking-[0.03125rem] ${statusPillClass}`}
            >
              {request.status}
            </span>
          </div>
        </div>

        {/* Admin Response – label inside bordered box */}
        <div className="flex min-h-[5.5625rem] shrink-0 self-stretch flex-col items-start justify-center gap-2 rounded-lg border-l-4 border-secondary-40 bg-secondary-95 p-4">
          <span className="font-inter text-sm font-medium leading-5 text-secondary-30 tracking-[0.00625rem]">
            Admin Response
          </span>
          <p className="font-inter text-xs font-normal leading-4 text-secondary-50 tracking-[0.025rem]">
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
            <div className={`flex flex-wrap items-center gap-3 pt-2 ${showRoleDetails || offerAccepted ? "justify-between border-t border-neutral-90 pt-4" : ""}`}>
              {offerAccepted ? (
                <>
                  <Button
                    type="button"
                    onClick={() => setOfferAccepted(false)}
                    className="flex h-[2.75rem] w-[22.3125rem] items-center justify-center gap-2.5 rounded-[6.25rem] border border-neutral-95 bg-white px-6 py-2 font-inter text-Medium-Body-Medium text-neutral-20 hover:bg-neutral-98"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    onClick={onViewInvoice}
                    className="flex w-[22.3125rem] items-center justify-center gap-2.5 rounded-[6.25rem] bg-primary-40 px-6 py-3 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50"
                  >
                    View Invoice
                  </Button>
                </>
              ) : (
                <>
                  {!showRoleDetails && (
                    <Button
                      type="button"
                      onClick={() => setShowRoleDetails(true)}
                      className="flex h-[2.75rem] w-[14.6875rem] items-center justify-center gap-2.5 rounded-[6.25rem] border border-neutral-95 bg-white px-6 py-2 font-inter text-Medium-Body-Medium text-neutral-20 hover:bg-neutral-98"
                    >
                      View Details
                    </Button>
                  )}
                  <Button
                    type="button"
                    className="flex w-[16.9375rem] items-center justify-center gap-2.5 rounded-[6.25rem] border border-[#FFA893] bg-[#FFF7F4] px-6 py-3 font-inter text-Medium-Body-Medium text-accent-60 hover:opacity-90"
                  >
                    Reject Offer
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setOfferAccepted(true)}
                    className="flex w-[16.9375rem] items-center justify-center gap-2.5 rounded-[6.25rem] bg-primary-40 px-6 py-3 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50"
                  >
                    Accept Offer
                  </Button>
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
