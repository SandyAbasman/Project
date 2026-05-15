import { useMemo, useState } from "react";
import { Eye, Pencil, Trash2, X } from "lucide-react";
import { toast } from "react-toastify";
import { MobileModalStackedCloseHeader } from "../../components/MobileModalStackedCloseHeader";
import { Modal } from "../../components/employer/payment-history/modal";
import Button from "../../components/Button";
import { RoleDetailCard } from "./RoleDetailsModal";
import BulkRequestDeleteOverlay from "./BulkRequestDeleteOverlay";
import {
  useDeleteBulkLabourRequestMutation,
  useGetBulkLabourTalentRequestsQuery,
  useGetBulkLabourRequestDetailsQuery,
  useAcceptBulkLabourTermsMutation,
  useRejectBulkLabourTermsMutation,
} from "../../redux/employerSlice";
import { formatRoleLabel, formatRolesRequestedDisplay } from "./BulkLaborRequestsCreate/formatters";

const STATUS_PILL_STYLES = {
  "Pending Review": "bg-[#FFEAE4] text-[#990009]", /* Error-95, Error-30 per Figma 5440-15026 */
  "Under Review": "bg-accent-95 text-accent-60",
  "Awaiting Payment": "bg-accent-95 text-accent-50",
  "Offer Rejected": "bg-[#FFEAE4] text-error-50",
  Paid: "bg-[#F5FCF7] text-success-30", /* Success-98 bg, Success-30 text per Figma 5278-24797 */
  Completed: "bg-neutral-95 text-neutral-20",
};

const STATUS_KEY_TO_LABEL = {
  pending_review: "Pending Review",
  under_review: "Under Review",
  awaiting_payment: "Awaiting Payment",
  paid: "Paid",
  completed: "Completed",
};


/**
 * Bulk request detail modal. All data can come from backend:
 * - request: { id, rolesRequested, dateCreated/dateCompleted, status }
 * - adminResponse, availableCount, requestedCount: from backend when status is Under Review
 * - roleDetails: array of { title?, job_role, invoice_amount/budget, duration, start_date, location, notes } for View Details section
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
  onEdit,
}) {
  const [showRoleDetails, setShowRoleDetails] = useState(false);
  const [offerAccepted, setOfferAccepted] = useState(false);
  const [showDeleteOverlay, setShowDeleteOverlay] = useState(false);
  const [deleteBulkLabourRequest, { isLoading: isDeleting }] = useDeleteBulkLabourRequestMutation();
  const [acceptTerms, { isLoading: isAccepting }] = useAcceptBulkLabourTermsMutation();
  const [rejectTerms, { isLoading: isRejecting }] = useRejectBulkLabourTermsMutation();

  const bulkRequestId = request?._raw?.id ?? request?.id ?? null;
  const { data: requestDetails } = useGetBulkLabourRequestDetailsQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });
  const { data: talentData } = useGetBulkLabourTalentRequestsQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });

  const talentRequests = useMemo(() => {
    if (!talentData) return [];
    if (Array.isArray(talentData)) return talentData;
    if (Array.isArray(talentData.talent_requests)) return talentData.talent_requests;
    const firstArray = Object.values(talentData).find((v) => Array.isArray(v));
    return firstArray || [];
  }, [talentData]);

  const apiTalentRequests = requestDetails?.talent_requests ?? talentRequests;

  const roleList = useMemo(() => {
    if (apiTalentRequests?.length > 0) {
      const invoicesRaw = requestDetails?.invoices;
      const invoicesList = Array.isArray(invoicesRaw)
        ? invoicesRaw
        : invoicesRaw?.results ?? invoicesRaw?.data ?? [];

      return apiTalentRequests.map((tr) => {
        const invoiceForTr = invoicesList.find((inv) => inv.talent_request_id === tr.id);
        const invoiceAmount =
          invoiceForTr && invoiceForTr.amount != null ? invoiceForTr.amount : undefined;

        return {
          id: tr.id,
          title:
            formatRoleLabel(tr.job_title ?? tr.job_role ?? "") ||
            (tr.job_title ?? tr.job_role ?? ""),
          job_title: tr.job_title,
          job_role: tr.job_role,
          invoice_amount: invoiceAmount,
          budget: tr.budget,
          duration: tr.duration_days,
          start_date: tr.preferred_start_date,
          location: tr.location,
          notes: tr.notes,
        };
      });
    }
    return [];
  }, [apiTalentRequests, requestDetails?.invoices]);

  if (!request) return null;

  const rawStatus = requestDetails?.status ?? request?.status;
  const termsRejected = requestDetails?.terms_rejected === true;
  const termsAccepted = requestDetails?.terms_accepted === true;
  const isPaidFromRowOrApi =
    request?.status === "Paid" ||
    request?._raw?.payment_complete === true ||
    requestDetails?.payment_complete === true ||
    (rawStatus && String(rawStatus).toLowerCase() === "paid");
  const effectiveStatus = isPaidFromRowOrApi
    ? "Paid"
    : termsRejected
      ? "Offer Rejected"
      : (STATUS_KEY_TO_LABEL[rawStatus] ??
        (typeof rawStatus === "string"
          ? rawStatus.replace(/_/g, " ")
          : rawStatus) ??
        "Pending Review");

  const isUnderReview = effectiveStatus === "Under Review";
  const isAwaitingPayment = effectiveStatus === "Awaiting Payment";
  const offerDecided = termsAccepted || termsRejected;
  const showOfferActions = isUnderReview || isAwaitingPayment;
  const showCancelAndInvoice =
    offerAccepted || (isAwaitingPayment && termsAccepted);
  const showAcceptRejectButtons =
    showOfferActions && !offerDecided;
  const isPendingReview =
    effectiveStatus === "Pending Review" || effectiveStatus === "pending_review";
  const rolesRequestedLabel =
    apiTalentRequests?.length > 0
      ? apiTalentRequests
          .map((tr) => formatRoleLabel(tr.job_role || tr.job_title || "") || "")
          .filter(Boolean)
          .join(", ") || "—"
      : formatRolesRequestedDisplay(request?.rolesRequested);

  const adminResponses = requestDetails?.admin_responses ?? [];
  const hasAdminResponse = Array.isArray(adminResponses) && adminResponses.length > 0;
  const responseText = hasAdminResponse
    ? adminResponses
        .map((r) => r.text ?? r.response ?? r.message ?? "")
        .filter(Boolean)
        .join("\n\n") || "No admin response."
    : "No admin response.";

  const totalRequested = apiTalentRequests?.reduce(
    (sum, tr) => sum + (Number(tr.number_of_workers) || 0),
    0
  ) ?? 0;
  const totalAvailable = apiTalentRequests?.reduce(
    (sum, tr) => sum + (Number(tr.availability?.available_workers) || 0),
    0
  ) ?? 0;
  const available = Number(availableCount ?? totalAvailable) || 0;
  const requested = Number(requestedCount ?? totalRequested) || 0;

  const statusPillClass =
    STATUS_PILL_STYLES[effectiveStatus] ?? "bg-neutral-95 text-neutral-40";

  const handleDelete = async () => {
    const idToDelete = bulkRequestId;
    if (!idToDelete) {
      toast.error("Unable to delete this request.");
      return;
    }
    try {
      // When employer deletes in pending review, call delete-bulk-labour-request
      await deleteBulkLabourRequest(idToDelete).unwrap();
      toast.success("Request deleted.");
      onClose();
    } catch (error) {
      toast.error(
        error?.data?.message || error?.message || "Failed to delete request."
      );
    }
  };

  const handleDeleteClick = () => {
    setShowDeleteOverlay(true);
  };

  const handleAcceptOffer = async () => {
    if (!bulkRequestId) return;
    try {
      await acceptTerms(bulkRequestId).unwrap();
      toast.success(
        "You have accepted the talent availability offer, please proceed to make payment."
      );
      setOfferAccepted(true);
    } catch (err) {
      toast.error(
        err?.data?.message || err?.message || "Failed to accept offer."
      );
    }
  };

  const handleRejectOffer = async () => {
    if (!bulkRequestId) return;
    try {
      await rejectTerms(bulkRequestId).unwrap();
      toast.success("You have rejected the offer.");
      onClose();
    } catch (err) {
      toast.error(
        err?.data?.message || err?.message || "Failed to reject offer."
      );
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} size="5xl" panelClassName="w-full bg-white" contentClassName="px-0 pb-4 pt-5 sm:p-6 sm:pb-4 bg-white">
        <div className="flex w-full flex-col gap-6 rounded-2xl py-[0.5rem] bg-white">
        <MobileModalStackedCloseHeader
          title="Bulk Labor Requests"
          subTitle="Track your bulk labor requests, review talent availability, and manage payments."
          subTitleClassName="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40"
          onClose={onClose}
        />

        {/* Desktop/tablet header: original layout (title + description block, Edit + X on the right) */}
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
            <div className="flex shrink-0 items-center gap-1">
              {/* {isPendingReview && (
                <>
                  {onEdit && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onEdit(request);
                      }}
                      className="rounded-md p-1 text-neutral-60 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40"
                      aria-label="Edit request"
                    >
                      <Pencil className="h-6 w-6" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="rounded-md p-1 text-error-60 hover:bg-error-95 hover:text-error-70 focus:outline-none focus:ring-2 focus:ring-error-60 disabled:opacity-50"
                    aria-label="Delete request"
                  >
                    <Trash2 className="h-6 w-6" />
                  </button>
                </>
              )} */}
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1 text-neutral-60 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40"
                aria-label="Close"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

      <div className="mx-auto flex w-full flex-col items-stretch justify-start gap-6 rounded-2xl bg-secondary-98 px-4 py-4 sm:max-w-none sm:p-6 md:p-6">
  {/* Request ID bar – Figma 5442-15293 mobile: h-56px, px-4; desktop: rounded-2xl */}
  <div className="flex h-14 w-full items-center justify-between gap-4 bg-secondary-40 px-4 py-4 md:rounded-2xl md:py-0">
    <span className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-white shrink-0">
      Request {requestDetails?.reference ?? request?.reference ?? request?.id ?? "—"}
    </span>
    {(effectiveStatus === "Paid" || request?.status === "Paid") && typeof onViewInvoice === "function" && (
      <button
        type="button"
        onClick={onViewInvoice}
        className="flex h-6 shrink-0 items-center justify-center gap-1 rounded-[100px] border border-primary-40 bg-white px-2 py-1 font-inter text-[10px] font-medium leading-3 tracking-[0.5px] text-primary-40 hover:bg-primary-98 focus:outline-none focus:ring-2 focus:ring-primary-40 md:h-11 md:gap-2.5 md:px-6 md:py-2 md:text-base md:leading-6"
        aria-label="View invoice"
      >
        <Eye className="h-3 w-3 shrink-0 md:h-5 md:w-5" />
        View Invoice
      </button>
    )}
  </div>

        {/* Request details – Figma 5449-18446 mobile: stacked, gap-24; desktop unchanged */}
        <div className="flex w-full min-w-0 flex-col gap-6 px-4 sm:flex-row sm:items-start sm:gap-[5rem] sm:px-4 md:gap-[8rem] lg:gap-[12rem]">
          <div className="flex shrink-0 flex-col gap-0.5">
            <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:text-Regular-Body-Medium">
              Date Submitted
            </span>
            <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20 md:text-Medium-Body-Medium">
              {(requestDetails?.created_at ?? request.dateCreated ?? request.dateCompleted ?? "").slice(0, 10)}
            </span>
          </div>
          <div className="flex min-w-0 max-w-md flex-col gap-0.5 sm:px-0">
            <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:text-Regular-Body-Medium">
              Role Requested
            </span>
            <span className="break-words font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20 md:text-Medium-Body-Medium">
              {rolesRequestedLabel}
            </span>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-0.5">
            <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:text-Regular-Body-Medium">
              Status
            </span>
            <span
              className={`inline-flex shrink-0 items-center justify-center rounded-full font-inter text-Regular-Body-Large tracking-[0.5px] whitespace-nowrap py-1 md:rounded-[6.25rem] md:text-Regular-Body-Small md:leading-6 md:tracking-[0.03125rem] ${
                request.status === "Paid"
                  ? "w-[4.625rem] px-0 md:py-1"
                  : "md:w-fit md:px-3 md:py-1.5"
              } ${statusPillClass}`}
            >
              {effectiveStatus}
            </span>
          </div>
        </div>

        {/* Admin Response – Figma 5442-15293 mobile: p-16 rounded-8 gap-16; desktop unchanged */}
        <div className="flex min-h-[5.5625rem] w-full shrink-0 flex-col items-start justify-center gap-4 rounded-[8px] border-l-4 border-secondary-40 bg-secondary-95 p-4 md:rounded-lg md:p-4">
          <div className="flex flex-col gap-2">
            <span className="font-inter text-[14px] font-medium leading-5 text-secondary-30 tracking-[0.1px]">
              Admin Response
            </span>
            <p className="font-inter text-[12px] font-normal leading-4 text-secondary-50 tracking-[0.4px] md:text-Regular-Body-Medium">
              {responseText}
            </p>
          </div>
          {(showOfferActions || effectiveStatus === "Paid") && (
            <div className="flex items-center gap-2 font-inter text-[14px] font-medium leading-5 tracking-[0.1px]">
              <span className="text-success-40">
                Available: {available}
              </span>
              <span className="text-secondary-40">
                Requested: {requested}
              </span>
            </div>
          )}
        </div>

        {/* Pending Review: Edit and Delete – Figma 5440-15002 mobile: stacked full-width, h-11, rounded-[100px]; desktop unchanged */}
        {isPendingReview && (
          <div className="flex w-full flex-col gap-4 pt-2 md:flex-row md:flex-wrap md:items-center md:justify-between">
            {onEdit && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit(request);
                }}
                className="flex h-11 w-full items-center justify-center gap-2.5 rounded-[100px] bg-primary-40 px-6 py-2 font-inter text-Medium-Body-Large text-white tracking-[0.5px] hover:bg-primary-50 md:h-[2.75rem] md:w-[16.6875rem] md:rounded-[6.25rem] md:text-Medium-Body-Medium"
                aria-label="Edit request"
              >
                <Pencil className="h-5 w-5 shrink-0" />
                Edit
              </button>
            )}
            <button
              type="button"
              onClick={handleDeleteClick}
              disabled={isDeleting}
              className="flex h-11 w-full items-center justify-center gap-2.5 rounded-[100px] border border-neutral-80 bg-white px-6 py-2 font-inter text-Medium-Body-Large text-neutral-20 tracking-[0.5px] hover:bg-neutral-98 disabled:opacity-50 md:h-[2.75rem] md:w-[16.6875rem] md:rounded-[6.25rem] md:text-Medium-Body-Medium md:text-neutral-40"
              aria-label="Delete request"
            >
              <Trash2 className="h-5 w-5 shrink-0" />
              Delete
            </button>
          </div>
        )}

        {/* Role Details – when Paid; Figma 5449-18446 mobile: secondary-90, gap-32, title 22px; desktop unchanged */}
        {effectiveStatus === "Paid" && (
          <div className="flex w-full max-w-none flex-col gap-8 rounded-2xl bg-secondary-90 px-0 py-4 max-md:-mx-4 max-md:w-[calc(100%+2rem)] md:mx-0 md:w-full md:rounded-[16px] md:p-6">
            <h3 className="px-4 font-inter text-Semi-bold-Headline-Small text-neutral-20 md:px-0 md:text-[22px] md:font-medium md:leading-7">
              Role Details
            </h3>
            <div className="flex flex-col gap-6">
              {roleList.length === 0 ? (
                <p className="py-6 text-center text-Regular-Body-Medium text-neutral-40">
                  No role details available.
                </p>
              ) : (
                roleList.map((role, idx) => (
                  <RoleDetailCard key={role.id ?? idx} role={role} index={idx} />
                ))
              )}
            </div>
          </div>
        )}

        {/* Action buttons – when Under Review or Awaiting Payment only (View Invoice is in Request ID bar when Paid) */}
        {showOfferActions && (
          <>
            {showRoleDetails && (
              <div className="flex flex-col gap-4 pt-2">
                <MobileModalStackedCloseHeader
                  title={
                    <h3 className="font-inter text-[2rem] font-semibold leading-tight tracking-[0.15px] text-neutral-20">
                      Role Details
                    </h3>
                  }
                  onClose={() => setShowRoleDetails(false)}
                  closeLabel="Close role details"
                />
                <div className="hidden md:flex md:items-center md:justify-between">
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
                  {roleList.length === 0 ? (
                    <p className="py-6 text-center text-Regular-Body-Medium text-neutral-40">
                      No role details available.
                    </p>
                  ) : (
                    roleList.map((role, idx) => (
                      <RoleDetailCard key={role.id ?? idx} role={role} index={idx} />
                    ))
                  )}
                </div>
              </div>
            )}
            <div
              className={`flex w-full flex-col gap-4 pt-2 md:flex-row md:flex-wrap md:items-center md:gap-3 ${
                showRoleDetails || showCancelAndInvoice || showAcceptRejectButtons ? "justify-between border-t border-neutral-90 pt-4" : ""
              }`}
            >
              {showCancelAndInvoice ? (
                <>
                  <button
                    type="button"
                    onClick={() => setShowRoleDetails((prev) => !prev)}
                    className="flex h-[2.75rem] w-full items-center justify-center gap-2.5 rounded-[6.25rem] border border-neutral-95 bg-white px-6 py-2 font-inter text-Medium-Body-Medium text-neutral-20 hover:bg-neutral-98 md:w-[22.3125rem]"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={onViewInvoice}
                    className="flex w-full items-center justify-center gap-2.5 rounded-[6.25rem] bg-primary-40 px-6 py-3 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50 md:w-[22.3125rem]"
                  >
                    View Invoice
                  </button>
                </>
              ) : termsRejected ? null : showAcceptRejectButtons ? (
                <>
                  {!showRoleDetails && (
                    <button
                      type="button"
                      onClick={() => setShowRoleDetails(true)}
                      className="flex h-11 w-full items-center justify-center gap-2.5 rounded-[100px] border border-neutral-95 bg-white px-6 py-2 font-inter text-Medium-Body-Large text-neutral-40 tracking-[0.5px] hover:bg-neutral-98 md:h-[2.75rem] md:w-[14.6875rem] md:rounded-[6.25rem] md:text-Medium-Body-Medium md:text-neutral-20"
                    >
                      View Details
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleRejectOffer}
                    disabled={isRejecting}
                    className="flex h-11 w-full items-center justify-center gap-2.5 rounded-[100px] border border-error-80 bg-error-98 px-6 py-3 font-inter text-Medium-Body-Large text-error-60 tracking-[0.5px] transition-colors duration-200 ease-out hover:border-error-40 hover:bg-error-40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error-40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-error-80 disabled:hover:bg-error-98 disabled:hover:text-error-60 md:h-auto md:w-[16.9375rem] md:rounded-[6.25rem] md:text-Medium-Body-Medium md:text-accent-60 md:hover:text-white"
                  >
                    {isRejecting ? "Rejecting…" : "Reject Offer"}
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptOffer}
                    disabled={isAccepting}
                    className="flex h-11 w-full items-center justify-center gap-2.5 rounded-[100px] bg-primary-40 px-6 py-3 font-inter text-Medium-Body-Large text-white tracking-[0.5px] transition-colors duration-200 ease-out hover:bg-primary-50 active:bg-primary-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-primary-40 md:h-auto md:w-[16.9375rem] md:rounded-[6.25rem] md:text-Medium-Body-Medium"
                  >
                    {isAccepting ? "Accepting…" : "Accept Offer"}
                  </button>
                </>
              ) : null}
            </div>
          </>
        )}
        </div>
        </div>
      </Modal>
      {showDeleteOverlay && (
        <BulkRequestDeleteOverlay
          isDeleting={isDeleting}
          onCancel={() => setShowDeleteOverlay(false)}
          onConfirm={async () => {
            await handleDelete();
            setShowDeleteOverlay(false);
          }}
        />
      )}
    </>
  );
}

export default BulkRequestDetailModal;
