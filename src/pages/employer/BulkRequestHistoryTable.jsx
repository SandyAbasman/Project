import { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import Button from "../../components/Button";
import Loading from "../../components/Loading";
import { BulkRequestDetailModal } from "./BulkRequestDetailModal";
import { ViewInvoiceModal } from "../../components/employer/ViewInvoiceModal";
import { PaymentSuccessModal } from "../../components/employer/PaymentSuccessModal";
import { MakePartialPaymentModal } from "../../components/employer/MakePartialPaymentModal";
import { PaymentReminderDetailsModal } from "../../components/employer/PaymentReminderDetailsModal";
import {
  useGetBulkLabourRequestsQuery,
  useGetBulkLabourRequestDetailsQuery,
  useGetBulkLabourInvoicesQuery,
  useGetBulkLabourPaymentSummaryQuery,
  useGetBulkLabourPaymentsQuery,
  useGetBulkLabourMessagesQuery,
  useMakeBulkLabourPaymentMutation,
} from "../../redux/employerSlice";
import { formatDate, formatDuration, formatRoleLabel } from "./BulkLaborRequestsCreate/formatters";

const STATUS_STYLES = {
  "Pending Review": "text-[#990009]",
  "Under Review": "text-accent-60",
  "Awaiting Payment": "text-accent-60",
  "Offer Accepted / Awaiting Payment": "text-accent-60",
  Paid: "text-success-40",
  Completed: "text-neutral-10",
  "Offer Accepted": "text-success-40",
  "Offer Rejected": "text-error-50",
};

const API_STATUS_TO_DISPLAY = {
  pending_review: "Pending Review",
  under_review: "Under Review",
  awaiting_payment: "Awaiting Payment",
  paid: "Paid",
  completed: "Completed",
};

function formatStatus(apiStatus) {
  if (!apiStatus) return "";
  return API_STATUS_TO_DISPLAY[apiStatus] ?? apiStatus;
}

function formatRoles(jobRoles) {
  if (!Array.isArray(jobRoles)) return "";
  const parts = jobRoles
    .map((r) => {
      const raw = typeof r === "string" ? r : r?.name ?? r?.role ?? "";
      return formatRoleLabel(raw);
    })
    .filter(Boolean);
  return parts.length ? parts.join(", ") : "—";
}

function mapApiItemToRow(item) {
  const isPaid =
    item.payment_complete === true ||
    (item.status && String(item.status).toLowerCase() === "paid");
  let status = formatStatus(item.status);
  if (isPaid) {
    status = "Paid";
  } else if (item.terms_accepted === true) {
    status = "Offer Accepted";
  } else if (item.terms_rejected === true) {
    status = "Offer Rejected";
  }
  return {
    id: item.id,
    reference: item.reference ?? item.id ?? "—",
    rolesRequested: formatRoles(item.job_roles),
    dateCompleted: formatDate(item.created_at),
    status,
    _raw: item,
  };
}

/** Renders one table row and refines status to "Offer Accepted / Awaiting Payment" when payment summary has outstanding_amount > 0 */
function BulkRequestHistoryRow({ row, index, onView, alignActionRightOnMobile }) {
  const needSummary = row.status === "Offer Accepted";
  const { data: paymentSummary } = useGetBulkLabourPaymentSummaryQuery(row.id, {
    skip: !row.id || !needSummary,
  });
  const outstanding = paymentSummary?.outstanding_amount;
  const hasOutstanding = outstanding != null && Number(outstanding) > 0;
  const displayStatus =
    row.status === "Offer Accepted" && needSummary && hasOutstanding
      ? "Offer Accepted / Awaiting Payment"
      : row.status;

  return (
    <tr className="border-b border-neutral-90">
      <td className="px-0 py-2 font-inter text-Regular-Body-Medium tracking-[0.5px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Regular-Body-Large">
        {row.reference}
      </td>
      <td className="hidden px-4 py-4 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 sm:table-cell">
        {row.rolesRequested}
      </td>
      <td className="hidden px-4 py-4 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 sm:table-cell">
        {row.dateCompleted}
      </td>
      <td className="px-0 py-2 text-center font-inter text-Regular-Body-Medium tracking-[0.5px] sm:px-8 sm:py-4 sm:text-left sm:text-Regular-Body-Large md:px-10">
        <span className={STATUS_STYLES[displayStatus] ?? "text-neutral-40"}>
          {displayStatus}
        </span>
      </td>
      <td
        className={
          alignActionRightOnMobile
            ? "px-0 py-2 text-right sm:px-4 sm:py-4 sm:text-left"
            : "px-0 py-2 sm:px-4 sm:py-4"
        }
      >
        <Button
          type="button"
          onClick={() => onView(row)}
          className="inline-flex w-[4.75rem] items-center justify-center gap-2.5 rounded-lg border border-neutral-95 bg-primary-40 px-2 py-1.5 text-Medium-Body-Small font-medium text-white hover:bg-primary-50 sm:w-[8.875rem] sm:p-2.5 sm:text-Medium-Body-Large"
        >
          View
        </Button>
      </td>
    </tr>
  );
}

export function BulkRequestHistoryTable({ statusFilter, invoice: invoiceProp }) {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showPaymentSuccessModal, setShowPaymentSuccessModal] = useState(false);
  const [paymentSuccessType, setPaymentSuccessType] = useState("full"); // "full" | "partial"
  const [showPartialPaymentModal, setShowPartialPaymentModal] = useState(false);
  const [makeBulkLabourPayment] = useMakeBulkLabourPaymentMutation();
  const { data: apiList, isLoading: isLoadingList } = useGetBulkLabourRequestsQuery({
    page,
    ...(statusFilter && { status: statusFilter }),
  });

  const bulkRequestId = selectedRequest?._raw?.id ?? selectedRequest?.id ?? null;
  const { data: requestDetails } = useGetBulkLabourRequestDetailsQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });
  const { data: invoicesData } = useGetBulkLabourInvoicesQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });
  const { data: paymentSummary } = useGetBulkLabourPaymentSummaryQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });
  const { data: paymentsData } = useGetBulkLabourPaymentsQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });

  const requests = useMemo(() => {
    const list = Array.isArray(apiList) ? apiList : apiList?.results ?? apiList?.data ?? [];
    return list.map(mapApiItemToRow);
  }, [apiList]);

  // First request that could have a payment reminder (terms accepted, not fully paid) – for auto-show on page load
  const reminderCandidate = useMemo(() => {
    if (statusFilter) return null;
    return requests.find(
      (r) =>
        r._raw?.terms_accepted === true &&
        r._raw?.payment_complete !== true &&
        r.status !== "Offer Rejected"
    ) ?? null;
  }, [requests, statusFilter]);
  const reminderCandidateId = reminderCandidate?.id ?? null;
  const { data: reminderMessagesData } = useGetBulkLabourMessagesQuery(reminderCandidateId, {
    skip: !reminderCandidateId,
  });
  const { data: reminderPaymentSummaryData } = useGetBulkLabourPaymentSummaryQuery(reminderCandidateId, {
    skip: !reminderCandidateId,
  });

  const [showReminderModalOnLoad, setShowReminderModalOnLoad] = useState(false);
  const [reminderModalData, setReminderModalData] = useState(null);
  const hasAutoShownReminder = useRef(false);

  useEffect(() => {
    if (
      hasAutoShownReminder.current ||
      !reminderCandidateId ||
      !reminderCandidate ||
      reminderMessagesData === undefined ||
      reminderPaymentSummaryData === undefined
    )
      return;
    const list = Array.isArray(reminderMessagesData)
      ? reminderMessagesData
      : reminderMessagesData?.results ?? reminderMessagesData?.messages ?? [];
    const outstanding = Number(reminderPaymentSummaryData?.outstanding_amount) ?? 0;
    if (list.length > 0 && outstanding > 0) {
      const sorted = [...list].sort(
        (a, b) =>
          (b?.created_at ? new Date(b.created_at).getTime() : 0) -
          (a?.created_at ? new Date(a.created_at).getTime() : 0)
      );
      const mostRecentMessage = sorted[0]?.message ?? "";
      setReminderModalData({
        request: reminderCandidate,
        requestId: reminderCandidate.reference ?? reminderCandidate.id ?? "—",
        totalAmount: Number(reminderPaymentSummaryData?.total_amount) ?? 0,
        amountPaid: Number(reminderPaymentSummaryData?.total_payments_made) ?? 0,
        outstanding: Number(reminderPaymentSummaryData?.outstanding_amount) ?? 0,
        reminderMessage: mostRecentMessage,
      });
      setShowReminderModalOnLoad(true);
      hasAutoShownReminder.current = true;
    }
  }, [
    reminderCandidateId,
    reminderCandidate,
    reminderMessagesData,
    reminderPaymentSummaryData,
  ]);

  const handleExport = () => {
    const headers = ["Request ID", "Roles Requested", "Date Created", "Status"];
    const csvContent = [
      headers.join(","),
      ...requests.map((row) =>
        [row.reference, row.rolesRequested, row.dateCompleted, row.status].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bulk-labour-requests.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleView = (row) => {
    setSelectedRequest(row);
    setIsDetailModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsDetailModalOpen(false);
    setSelectedRequest(null);
  };

  const handleEditRequest = (request) => {
    setIsDetailModalOpen(false);
    setSelectedRequest(null);
    navigate("/employer/bulk-labor-requests/create", {
      state: { editRequest: request._raw ?? request },
    });
  };

  const handleViewInvoice = () => {
    setShowInvoiceModal(true);
  };

  const handlePayFullAmount = async () => {
    if (!bulkRequestId) return;
    try {
      const data = await makeBulkLabourPayment({ bulk_labour_request_id: bulkRequestId }).unwrap();
      setShowInvoiceModal(false);
      const paymentUrl = data?.payment_url;
      if (paymentUrl) {
        window.location.href = paymentUrl;
        return;
      }
      setPaymentSuccessType("full");
      setShowPaymentSuccessModal(true);
      toast.success("Payment submitted successfully.");
    } catch (err) {
      toast.error(err?.data?.message ?? err?.message ?? "Payment failed.");
    }
  };

  const handleOpenPartialPayment = () => {
    setShowInvoiceModal(false);
    setShowPartialPaymentModal(true);
  };

  const handlePartialPaymentConfirm = async (amount) => {
    if (!bulkRequestId || amount == null) return;
    try {
      const data = await makeBulkLabourPayment({ bulk_labour_request_id: bulkRequestId, amount }).unwrap();
      setShowPartialPaymentModal(false);
      const paymentUrl = data?.payment_url;
      if (paymentUrl) {
        window.location.href = paymentUrl;
        return;
      }
      setPaymentSuccessType("partial");
      setShowPaymentSuccessModal(true);
      toast.success("Partial payment submitted successfully.");
    } catch (err) {
      toast.error(err?.data?.message ?? err?.message ?? "Payment failed.");
    }
  };

  const invoiceForRequest = useMemo(() => {
    if (!selectedRequest) return undefined;
    if (invoiceProp) return invoiceProp;
    const talentRequests = requestDetails?.talent_requests ?? [];
    const outstanding =
      paymentSummary?.outstanding_amount != null
        ? paymentSummary.outstanding_amount
        : null;
    const firstTalent = talentRequests[0];
    const invoicesList = Array.isArray(invoicesData) ? invoicesData : invoicesData?.results ?? invoicesData?.data ?? [];
    const invoiceServices = invoicesList.map((inv) => {
      const tr = talentRequests.find((t) => t.id === inv.talent_request_id);
      return {
        role: formatRoleLabel(tr?.job_role ?? tr?.job_title ?? "") || "—",
        talents: Number(tr?.number_of_workers) ?? 0,
        duration: tr?.duration_days != null ? formatDuration(tr.duration_days) : "—",
        amount: Number(inv.amount) ?? 0,
        invoiceId: inv.id,
        invoiceReference: inv.reference,
      };
    });
    const invoiceTotalFromApi = invoiceServices.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);
    const employer =
      requestDetails?.user?.company_name ??
      ([requestDetails?.user?.name, requestDetails?.user?.last_name].filter(Boolean).join(" ") || "");
    const dateSubmitted = requestDetails?.created_at
      ? new Date(requestDetails.created_at).toLocaleDateString(undefined, { year: "numeric", month: "2-digit", day: "2-digit" })
      : selectedRequest.dateCompleted ?? "";
    const startDateLabel = firstTalent?.preferred_start_date ? formatDate(firstTalent.preferred_start_date) : "";
    const totalRequested = talentRequests.reduce((sum, tr) => sum + (Number(tr?.number_of_workers) || 0), 0) || 0;
    const totalAvailable = talentRequests.reduce((sum, tr) => sum + (Number(tr?.availability?.available_workers) || 0), 0);
    const adminResponseText =
      requestDetails?.admin_responses?.[0]?.message ?? requestDetails?.admin_responses?.[0]?.response ?? "";
    const services = invoiceServices.length > 0 ? invoiceServices : talentRequests.map((tr) => ({
      role: formatRoleLabel(tr.job_role ?? tr.job_title ?? "") || "—",
      talents: Number(tr.number_of_workers) || 0,
      duration: tr.duration_days != null ? formatDuration(tr.duration_days) : "—",
      amount: Number(tr.budget) || 0,
    }));
    const total = invoiceServices.length > 0 ? invoiceTotalFromApi : services.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    const totalForStatus = paymentSummary?.total_amount ?? total;
    const outstandingVal = outstanding != null ? Number(outstanding) : null;
    const isPartPayment = totalForStatus != null && outstandingVal != null && outstandingVal > 0 && Number(outstandingVal) !== Number(totalForStatus);
    const isFullyPaid =
      requestDetails?.payment_complete === true ||
      selectedRequest?.status === "Paid" ||
      (outstandingVal != null && totalForStatus != null && outstandingVal === 0 && totalForStatus > 0);
    let status = isFullyPaid
      ? "Paid"
      : requestDetails?.terms_rejected
        ? "Offer Rejected"
        : requestDetails?.terms_accepted
          ? (isPartPayment ? "Part Payment" : "Offer Accepted")
          : (requestDetails?.status ? String(requestDetails.status).replace(/_/g, " ") : "Awaiting Payment");
    const paymentsList = Array.isArray(paymentsData) ? paymentsData : paymentsData?.results ?? paymentsData?.data ?? [];
    const paymentHistory = paymentsList.map((p) => ({
      id: p.id,
      amount: Number(p.amount) || 0,
      method: p.payment_method ?? (p.status ? String(p.status).replace(/_/g, " ") : "Payment"),
      date: (p.confirmed_at ?? p.created_at)
        ? new Date(p.confirmed_at ?? p.created_at).toLocaleDateString(undefined, { year: "numeric", month: "numeric", day: "numeric" })
        : "—",
    }));
    return {
      billTo: employer,
      requestId: requestDetails?.reference ?? selectedRequest.reference ?? selectedRequest.id ?? "",
      submittedDate: dateSubmitted,
      dueDate: startDateLabel,
      paymentTerms: "Net 7 days",
      status,
      services,
      adminResponse: adminResponseText,
      available: totalAvailable,
      requested: totalRequested,
      subtotal: total,
      total,
      remainingBalance:
        outstanding != null
          ? Number(outstanding)
          : total != null && total > 0
            ? Number(total)
            : null,
      paymentSummary: paymentSummary ? {
        total_amount: paymentSummary.total_amount,
        total_payments_made: paymentSummary.total_payments_made,
        outstanding_amount: paymentSummary.outstanding_amount,
      } : null,
      paymentHistory,
    };
  }, [selectedRequest, invoiceProp, requestDetails, invoicesData, paymentSummary, paymentsData]);

  return (
    <>
    <div className="w-full rounded-2xl p-2 px-0 md:bg-neutral-95 md:p-[24px]">
          <div className="w-full rounded-2xl bg-white px-0 py-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-90 pb-4 pt-2">
        <h2 className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-20">
          Bulk Request History
        </h2>
        <Button
          type="button"
          onClick={handleExport}
          className="rounded-[100px] border border-primary-40 bg-primary-40 px-8 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-50"
        >
          Export
        </Button>
      </div>

      <div className="overflow-x-auto pt-2">
        {isLoadingList ? (
          <div className="flex min-h-[200px] items-center justify-center py-12">
            <Loading />
          </div>
        ) : (
          <>
            <table className="w-full min-w-0 border-collapse sm:min-w-[640px]">
              <thead>
                <tr className="bg-primary-98 ">
                  <th className="px-0 py-2 text-left font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Semi-bold-Title-Medium">
                    Request ID
                  </th>
                  <th className="hidden px-4 py-4 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 sm:table-cell">
                    Roles Requested
                  </th>
                  <th className="hidden px-4 py-4 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 sm:table-cell">
                    Date Created
                  </th>
                  <th className="px-0 py-2 text-center font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:px-8 sm:py-4 sm:text-left sm:text-Semi-bold-Title-Medium md:px-10">
                    Status
                  </th>
                  <th className="px-0 py-2 text-right font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Semi-bold-Title-Medium md:text-left">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {requests.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-0 py-12 text-center font-inter text-Regular-Body-Medium text-neutral-40 sm:px-4">
                      No bulk labour requests yet.
                    </td>
                  </tr>
                ) : (
                  requests.map((row, index) => (
                    <BulkRequestHistoryRow
                      key={row._raw?.id ?? `${row.id}-${index}`}
                      row={row}
                      index={index}
                      onView={handleView}
                      alignActionRightOnMobile={statusFilter === "paid"}
                    />
                  ))
                )}
              </tbody>
            </table>
            {!isLoadingList && (
              <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                <Button
                  type="button"
                  disabled={page === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  variant="outline"
                >
                  Previous
                </Button>
                <span className="font-inter text-Regular-Body-Small text-neutral-40">
                  Page {page + 1}
                </span>
                <Button
                  type="button"
                  disabled={requests.length === 0}
                  onClick={() => setPage((p) => p + 1)}
                  variant="outline"
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
    </div>

      <BulkRequestDetailModal
        isOpen={isDetailModalOpen}
        onClose={handleCloseModal}
        request={selectedRequest}
        onViewInvoice={handleViewInvoice}
        onEdit={handleEditRequest}
      />

      <ViewInvoiceModal
        isOpen={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
        invoice={invoiceForRequest}
        onPayFull={handlePayFullAmount}
        onPartialPayment={handleOpenPartialPayment}
      />

      <MakePartialPaymentModal
        isOpen={showPartialPaymentModal}
        onClose={() => setShowPartialPaymentModal(false)}
        totalInvoice={invoiceForRequest?.total}
        remainingBalance={invoiceForRequest?.remainingBalance ?? invoiceForRequest?.total}
        onConfirm={handlePartialPaymentConfirm}
      />

      <PaymentSuccessModal
        isOpen={showPaymentSuccessModal}
        onClose={() => {
          setShowPaymentSuccessModal(false);
          // Full navigation so we always land on bulk labour dashboard (same route = no-op for navigate, so use window.location)
          const path = "/employer/bulk-labor-requests";
          setTimeout(() => {
            if (window.location.pathname === path || window.location.pathname === path + "/") {
              window.location.href = path;
            } else {
              navigate(path, { replace: true });
            }
          }, 0);
        }}
        title="Payment Made Successfully!"
        message={
          paymentSuccessType === "partial"
            ? "Your partial payment was received. Our admin team will continue to support your request. You may pay the remaining balance at any time."
            : "Our admin team will begin sourcing your requested talents shortly."
        }
      />

      <PaymentReminderDetailsModal
        isOpen={showReminderModalOnLoad}
        onClose={() => {
          setShowReminderModalOnLoad(false);
          setReminderModalData(null);
        }}
        requestId={reminderModalData?.requestId ?? "—"}
        totalAmount={reminderModalData?.totalAmount ?? 0}
        amountPaid={reminderModalData?.amountPaid ?? 0}
        outstanding={reminderModalData?.outstanding ?? 0}
        reminderMessage={reminderModalData?.reminderMessage ?? ""}
        onProceedToPayment={() => {
          if (reminderModalData?.request) {
            setSelectedRequest(reminderModalData.request);
            setShowReminderModalOnLoad(false);
            setReminderModalData(null);
            setShowInvoiceModal(true);
          }
        }}
        stepNumber={1}
      />
    </>
  );
}

export default BulkRequestHistoryTable;
