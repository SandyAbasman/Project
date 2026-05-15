import { useState, useMemo } from "react";
import { Link, useParams, useLocation } from "react-router";
import { toast } from "react-toastify";
import { ArrowLeft, CheckCircle2, Eye, Receipt, X } from "lucide-react";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Button from "../../components/Button";
import { Modal } from "../../components/employer/payment-history/modal";
import { ViewInvoiceModal } from "../../components/employer/ViewInvoiceModal";
import { formatDate, formatDuration, formatLocation, formatRoleLabel } from "../employer/BulkLaborRequestsCreate/formatters";
import {
  useGetBulkLabourRequestDetailsQuery,
  useGetBulkLabourPaymentSummaryQuery,
  useGetBulkLabourPaymentsQuery,
  useGetBulkLabourInvoicesQuery,
  useGetBulkLabourMessagesQuery,
  useSendBulkLabourMessageMutation,
} from "../../redux/employerSlice";

/**
 * Admin Payment Management for a bulk labor request. Design: Figma 5356:52814
 * View Invoice opens Figma 5356:52828 (invoice modal).
 */
export function AdminBulkRequestAwaitingPayment() {
  const { requestId } = useParams();
  const { state } = useLocation();
  const request = state?.request ?? null;

  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [reminderMessage, setReminderMessage] = useState("");

  const bulkRequestId = requestId ?? request?.id ?? null;
  const id = bulkRequestId ?? "B-0019";

  const { data: requestDetails } = useGetBulkLabourRequestDetailsQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });
  const { data: paymentSummary } = useGetBulkLabourPaymentSummaryQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });

  const talentRequests = requestDetails?.talent_requests ?? [];
  const firstTalent = talentRequests[0];

  const requestIdDisplay =
    requestDetails?.reference ?? request?.reference ?? request?.id ?? requestId ?? "—";
  const employer =
    requestDetails?.user?.company_name ??
    (([requestDetails?.user?.name, requestDetails?.user?.last_name].filter(Boolean).join(" ") || request?.employer) ?? "—");
  const rolesLabel = formatRoleLabel(
    firstTalent?.job_role ??
      firstTalent?.job_title ??
      request?.rolesRequested?.split(/[(\n]/)[0]?.trim() ??
      ""
  ) || "—";
  const locationLabel = formatLocation(firstTalent?.location ?? request?.location ?? "") || "—";
  const dateSubmitted = requestDetails?.created_at
    ? new Date(requestDetails.created_at).toLocaleDateString(undefined, { year: "numeric", month: "2-digit", day: "2-digit" })
    : "—";
  const startDateLabel = firstTalent?.preferred_start_date
    ? formatDate(firstTalent.preferred_start_date)
    : "—";
  const totalRoles = talentRequests.length || 0;
  const totalRequested = talentRequests.reduce((sum, tr) => sum + (Number(tr?.number_of_workers) || 0), 0) || 0;
  const totalAvailable = talentRequests.reduce(
    (sum, tr) => sum + (Number(tr?.availability?.available_workers) || 0),
    0
  );
  const shortfall = Math.max(0, totalRequested - totalAvailable);
  const roleLabelForCount =
    formatRoleLabel(firstTalent?.job_role ?? firstTalent?.job_title ?? "") || "Workers";
  const specialRequirements = firstTalent?.notes ?? requestDetails?.notes ?? "";

  const invoiceAmount = useMemo(() => {
    const fromDetails =
      requestDetails?.total_amount ??
      requestDetails?.invoice_amount ??
      (Array.isArray(requestDetails?.invoices) &&
        requestDetails.invoices.length > 0 &&
        (requestDetails.invoices[0].total ?? requestDetails.invoices[0].amount));
    if (fromDetails != null && Number(fromDetails) >= 0) return Number(fromDetails);
    const fromTalentBudgets = (requestDetails?.talent_requests ?? []).reduce(
      (sum, tr) => sum + (Number(tr?.budget) || 0),
      0
    );
    if (fromTalentBudgets > 0) return fromTalentBudgets;
    return paymentSummary?.total_amount ?? 0;
  }, [requestDetails, paymentSummary?.total_amount]);

  const totalAmount = paymentSummary?.total_amount ?? invoiceAmount ?? 0;
  const amountPaid = paymentSummary?.total_payments_made ?? 0;
  const outstanding = paymentSummary?.outstanding_amount ?? Math.max(0, totalAmount - amountPaid);
  const paymentStatus = useMemo(() => {
    if (outstanding <= 0 && totalAmount > 0) return "Paid";
    if (amountPaid > 0) return "Part Payment";
    return "Awaiting Payment";
  }, [totalAmount, amountPaid, outstanding]);

  const isOfferRejected =
    request?.terms_rejected === true || requestDetails?.terms_rejected === true;
  const overviewStatusLabel = isOfferRejected ? "Offer Rejected" : paymentStatus;

  const { data: paymentsData } = useGetBulkLabourPaymentsQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });
  const { data: invoicesData } = useGetBulkLabourInvoicesQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });
  const { data: messagesData } = useGetBulkLabourMessagesQuery(bulkRequestId, {
    skip: !bulkRequestId,
  });
  const mostRecentMessage = useMemo(() => {
    const list = Array.isArray(messagesData)
      ? messagesData
      : messagesData?.results ?? messagesData?.messages ?? [];
    if (list.length === 0) return "";
    const sorted = [...list].sort((a, b) => {
      const aAt = a?.created_at ? new Date(a.created_at).getTime() : 0;
      const bAt = b?.created_at ? new Date(b.created_at).getTime() : 0;
      return bAt - aAt;
    });
    return sorted[0]?.message ?? "";
  }, [messagesData]);
  const [sendPaymentReminder, { isLoading: isSendingReminder }] =
    useSendBulkLabourMessageMutation();
  const paymentHistory = useMemo(() => {
    const list = Array.isArray(paymentsData) ? paymentsData : paymentsData?.results ?? paymentsData?.data ?? [];
    return list.map((p) => ({
      id: p.id,
      amount: Number(p.amount) || 0,
      method: p.status ? String(p.status).replace(/_/g, " ") : "Payment",
      date: (p.confirmed_at ?? p.created_at)
        ? new Date(p.confirmed_at ?? p.created_at).toLocaleDateString(undefined, {
            year: "numeric",
            month: "numeric",
            day: "numeric",
          })
        : "—",
    }));
  }, [paymentsData]);

  const paymentHistoryTimeline = useMemo(() => {
    /** Figma 5417:74837 / 5417:74838 — shared card shell */
    const timelineCardClass =
      "flex h-[4.5rem] w-full shrink-0 items-center gap-[4.125rem] self-stretch rounded-lg border-l-4 border-l-secondary-40 bg-secondary-95 p-4";
    const timelineSubtitleClass = "text-Regular-Body-Large text-secondary-50";
    const iconCircleClass = "bg-secondary-40";

    const apiTimeline = requestDetails?.timeline ?? [];
    const items = apiTimeline.map((entry) => {
      const text = entry?.text ?? "";
      const dateStr = entry?.created_at
        ? new Date(entry.created_at).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })
        : "—";
      const isPayment =
        /payment|paid|initiated.*payment|NGN/i.test(text) &&
        !/awaiting|pending|invoice generated/i.test(text);
      const isPending =
        /awaiting payment|invoice generated|pending/i.test(text);
      if (isPayment) {
        return {
          key: entry.id ?? text,
          type: "payment",
          title: text,
          subtitle: dateStr,
          cardClass: timelineCardClass,
          subtitleClass: timelineSubtitleClass,
          iconBgClass: iconCircleClass,
          icon: "checkCircle",
        };
      }
      if (isPending) {
        return {
          key: entry.id ?? text,
          type: "pending",
          title: text,
          subtitle: dateStr,
          cardClass: timelineCardClass,
          subtitleClass: timelineSubtitleClass,
          iconBgClass: iconCircleClass,
          icon: "receipt",
        };
      }
      return {
        key: entry.id ?? text,
        type: "event",
        title: text,
        subtitle: dateStr,
        cardClass: timelineCardClass,
        subtitleClass: timelineSubtitleClass,
        iconBgClass: iconCircleClass,
        icon: "checkCircle",
      };
    });
    return items;
  }, [requestDetails?.timeline]);

  const adminResponseText =
    requestDetails?.admin_responses?.[0]?.message ??
    requestDetails?.admin_responses?.[0]?.response ??
    "";

  const invoicesList = useMemo(() => {
    return Array.isArray(invoicesData) ? invoicesData : invoicesData?.results ?? invoicesData?.data ?? [];
  }, [invoicesData]);

  const invoiceServices = useMemo(() => {
    return invoicesList.map((inv) => {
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
  }, [invoicesList, talentRequests]);

  const invoiceTotalFromApi = useMemo(
    () => invoiceServices.reduce((sum, s) => sum + (Number(s.amount) || 0), 0),
    [invoiceServices]
  );

  const adminResponseUploads = useMemo(() => {
    const responses = requestDetails?.admin_responses ?? [];
    return responses.flatMap((ar) =>
      (ar.uploads ?? []).map((u) => ({
        url: u.file_url ?? u.url ?? u.file,
        name: u.file_name ?? u.name ?? u.original_filename ?? "admin-response-attachment",
      }))
    ).filter((u) => u.url);
  }, [requestDetails?.admin_responses]);

  const invoiceForModal = {
    billTo: employer,
    requestId: requestIdDisplay,
    submittedDate: dateSubmitted,
    dueDate: startDateLabel,
    paymentTerms: "Net 7 days",
    status: overviewStatusLabel,
    services: invoiceServices.length > 0 ? invoiceServices : talentRequests.map((tr) => ({
      role: formatRoleLabel(tr.job_role ?? tr.job_title ?? "") || "—",
      talents: Number(tr.number_of_workers) || 0,
      duration: tr.duration_days != null ? formatDuration(tr.duration_days) : "—",
      amount: Number(tr.budget) || 0,
    })),
    adminResponse: adminResponseText,
    available: totalAvailable,
    requested: totalRequested,
    subtotal: invoiceServices.length > 0 ? invoiceTotalFromApi : invoiceAmount,
    total: invoiceServices.length > 0 ? invoiceTotalFromApi : invoiceAmount,
    paymentSummary: paymentSummary ? {
      total_amount: paymentSummary.total_amount,
      total_payments_made: paymentSummary.total_payments_made,
      outstanding_amount: paymentSummary.outstanding_amount,
    } : null,
    paymentHistory,
    adminResponseUploads,
  };

  return (
    <div className="mb-4 flex h-auto w-full flex-col items-start gap-4 bg-inherit  md:gap-6 md:p-6">
      <AdminUpperLayout />

      <div className="w-full space-y-6">
        {/* Page Header – Payment Management */}
        {/* Figma 5481-14660 mobile: gap-16 title/description, gap-24 to button; desktop unchanged */}
        <div className="flex w-full flex-col gap-6 md:gap-2">
          <div className="flex w-full flex-col gap-6 sm:flex-row sm:items-start sm:justify-between md:gap-4">
            <div className="flex flex-col gap-4 md:gap-1">
              <h1 className="font-inter text-[24px] font-semibold leading-8 text-primary-10 md:text-Semi-bold-Headline-Medium md:leading-9">
                Payment Management
              </h1>
              <p className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:text-Regular-Body-Large">
                Manage invoices and payment history for this bulk request. All bulk order payments
                are tracked here separately from regular job payments.
              </p>
            </div>
            <Link
              to="/admin/bulk-labor-requests"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-[100px] border border-primary-40 bg-white px-6 py-2.5 font-inter text-[12px] font-medium tracking-[0.4px] text-primary-40 transition-all duration-700 hover:bg-primary-40 hover:text-white sm:w-auto md:py-3 md:tracking-[0.5px] md:text-Medium-Body-Large"
            >
              <ArrowLeft size={20} className="shrink-0" aria-hidden />
              Back to Dashboard
            </Link>
          </div>
        </div>

        {/* Bulk Request Overview Card */}
        <div className="w-full overflow-hidden rounded-2xl border border-neutral-90 bg-white">
          <div className="flex flex-col gap-3 border-b border-neutral-90 bg-secondary-40 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2
              className="font-semibold leading-6 tracking-[0.00938rem] text-white"
              style={{ fontFamily: "Inter", fontSize: "var(--Title-Medium-Size, 1rem)" }}
            >
              Payment Management
            </h2>
            <button
              type="button"
              onClick={() => setShowInvoiceModal(true)}
              className={`inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-[100px] border px-6 py-2 text-Medium-Body-Small font-medium sm:w-auto sm:min-w-[12rem] md:text-Medium-Body-Large ${
                paymentStatus === "Paid" && !isOfferRejected
                  ? "border-primary-40 bg-white text-primary-40 hover:bg-primary-98"
                  : "border-secondary-40 bg-primary-100 text-secondary-40 hover:bg-secondary-98"
              }`}
            >
              <Eye size={20} className="shrink-0" />
              View Invoice
            </button>
          </div>
          <div className="flex w-full flex-col gap-6 px-4 py-4 md:gap-[24px] md:p-4 md:px-6">
            <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Invoice Amount</span>
                <span className="font-inter text-Medium-Headline-Medium text-secondary-40">
                  ₦{invoiceAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Request ID</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{requestIdDisplay}</span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Small text-neutral-40">Status</span>
                <span
                  className={`font-inter text-Medium-Title-Medium tracking-[0.15px] ${
                    isOfferRejected
                      ? "text-error-40"
                      : paymentStatus === "Paid"
                        ? "text-success-40"
                        : paymentStatus === "Part Payment"
                          ? "text-accent-60"
                          : "text-accent-30"
                  }`}
                >
                  {overviewStatusLabel}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Job Role</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{rolesLabel}</span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Employer</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{employer}</span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Total Roles</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{totalRoles}</span>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Date Submitted</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{dateSubmitted}</span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Location</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{locationLabel}</span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Start Date</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{startDateLabel}</span>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Total Requested</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-secondary-40">
                  {totalRequested} {roleLabelForCount}{totalRequested !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Available:</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-success-40">
                  {totalAvailable} {roleLabelForCount}{totalAvailable !== 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Shortfall:</span>
                <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-error-50">{shortfall}</span>
              </div>
            </div>
            <div className="flex self-stretch flex-col items-start gap-2.5 rounded-[0.5rem] border border-secondary-90 bg-white p-4 md:rounded-[8px] md:border-[0.5px] md:p-6">
              <h3 className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-20">
                Special Requirements
              </h3>
              <p className="font-inter whitespace-pre-line text-Regular-Body-Large font-normal leading-6 tracking-[0.03125rem] text-neutral-30">
                {specialRequirements || "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Payment Tracking Card */}
        <div className="overflow-hidden rounded-2xl border border-neutral-90 bg-white">
          <div className="bg-secondary-40 px-4 py-4">
            <h2 className="text-Semi-bold-Title-Medium text-white">
              Payment Tracking - {requestIdDisplay}
            </h2>
          </div>
          <div className="flex flex-col gap-6 p-4 md:p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Total Amount</span>
                <span className="text-Medium-Title-Medium text-neutral-20">
                  ₦{totalAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Amount Paid</span>
                <span className="text-Medium-Title-Medium text-success-40">
                  ₦{amountPaid.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Large text-neutral-40">Outstanding</span>
                <span className="text-Medium-Title-Medium text-error-50">
                  ₦{outstanding.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-40">Status</span>
                <span
                  className={`text-Medium-Title-Medium font-medium ${
                    isOfferRejected
                      ? "text-error-40"
                      : paymentStatus === "Paid"
                      ? "text-success-40"
                      : paymentStatus === "Part Payment"
                        ? "text-error-50"
                        : "text-neutral-40"
                  }`}
                >
                  {isOfferRejected
                    ? overviewStatusLabel
                    : paymentStatus === "Paid"
                      ? "Fully Paid"
                      : paymentStatus}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-Regular-Body-Small text-neutral-40">Payment Progress</span>
              <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-90">
                <div
                  className="h-full rounded-full bg-success-40"
                  style={{ width: `${totalAmount > 0 ? (amountPaid / totalAmount) * 100 : 0}%` }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-normal text-Regular-Title-Medium tracking-[0.00938rem] text-neutral-20">
                History
              </span>
              <ul className="flex flex-col gap-2">
                {paymentHistory.length === 0 ? (
                  <li className="rounded-lg border border-neutral-90 bg-secondary-95 px-4 py-3 text-Regular-Body-Large text-neutral-40">
                    No payments yet.
                  </li>
                ) : (
                  paymentHistory.map((item, index) => (
                    <li
                      key={item.id ?? `payment-${index}`}
                      className="flex items-center justify-between gap-4 rounded-lg border border-neutral-90 bg-secondary-95 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src="/images/payment_check_cirle.svg"
                          alt=""
                          width={32}
                          height={32}
                          className="h-8 w-8 shrink-0"
                          aria-hidden
                        />
                        <span className="text-Regular-Body-Large text-neutral-40">
                          <span className="font-medium text-neutral-20">
                            ₦{item.amount.toLocaleString()}
                          </span>{" "}
                          Paid via  PayStack
                        </span>
                      </div>
                      <span className="text-Regular-Body-Large text-neutral-40">{item.date}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
            {paymentStatus !== "Paid" && !isOfferRejected && (
              <Button
                type="button"
                onClick={() => setShowReminderModal(true)}
                className="w-full rounded-[100px] bg-primary-40 py-3 text-Medium-Body-Small font-medium text-white hover:bg-primary-50 md:text-Medium-Body-Large"
              >
                Send a Payment Reminder to Employer
              </Button>
            )}
          </div>
        </div>

        {/* Payment timeline – Figma 5417:74825 / 74837 / 74838; icons 5417:74815 / 5417:74817 */}
        <div className="overflow-hidden rounded-2xl bg-secondary-98">
          <div className="px-4 py-4 md:px-6">
            <h2 className="font-inter text-Semi-bold-Title-Large text-neutral-20">
              Payment Timeline
            </h2>
          </div>
          <div className="flex flex-col gap-3 p-4 md:gap-3 md:p-6">
            {paymentHistoryTimeline.length === 0 ? (
              <div className="flex min-h-[4.5rem] w-full items-center rounded-lg border-l-4 border-l-secondary-40 bg-secondary-95 p-4 text-Regular-Body-Large text-neutral-40">
                No payment history yet.
              </div>
            ) : (
              paymentHistoryTimeline.map((item) => (
                <div key={item.key} className={item.cardClass}>
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.iconBgClass}`}
                  >
                    {item.icon === "checkCircle" && (
                      <CheckCircle2
                        size={20}
                        className="text-white"
                        strokeWidth={2.25}
                        aria-hidden
                      />
                    )}
                    {item.icon === "receipt" && (
                      <Receipt size={20} className="text-white" strokeWidth={2.25} aria-hidden />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
                    <span className="font-inter text-Semi-bold-Body-Large text-neutral-20">
                      {item.title}
                    </span>
                    <span className={`font-inter ${item.subtitleClass}`}>{item.subtitle}</span>
                  </div>
                </div>
              ))
            )}
            <p className="mt-1 font-inter text-Regular-Body-Small leading-normal tracking-[0.025rem] text-secondary-40">
              <span className="font-medium text-secondary-40">Note:</span> Employer will be notified
              automatically when payment is marked as paid. All bulk order payments are tracked
              separately from regular job payments.
            </p>
          </div>
        </div>
      </div>

      <ViewInvoiceModal
        isOpen={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
        invoice={invoiceForModal}
      />

      <Modal
        isOpen={showReminderModal}
        onClose={() => {
          setShowReminderModal(false);
          setReminderMessage("");
        }}
        size="5xl"
      
        panelClassName="overflow-hidden rounded-2xl bg-white "
        contentClassName="p-0 sm:p-0"
      >
        <div className="flex w-full min-w-full  flex-col">
          {/* Dark teal header – full width, touches edges */}
          <div className="relative w-full bg-secondary-40 px-6 py-5 sm:px-8 sm:py-6">
            <div className="pr-10">
              <h2 className="text-Semi-bold-Headline-Small text-white sm:text-Semi-bold-Headline-Medium">
                Send Payment Reminder
              </h2>
              <p className="mt-1 text-Regular-Body-Large text-white">
                Send a payment reminder to the employer for their outstanding balance
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowReminderModal(false);
                setReminderMessage("");
              }}
              className="absolute right-4 top-4 rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Close"
            >
              <X size={24} aria-hidden />
            </button>
          </div>
          {/* White body – full width, touches modal edges */}
          <div className="flex w-full flex-col gap-6 py-[1.5rem] px-[1.5rem]">
            {/* Row 1: Employer | Bulk Request ID | Status */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Employer</span>
                <span className="text-Medium-Body-Medium text-neutral-20">{employer}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Bulk Request ID:</span>
                <span className="text-Medium-Title-Medium font-semibold text-neutral-20">{requestIdDisplay}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Status</span>
                <span
                  className={
                    isOfferRejected
                      ? "text-Regular-Body-Small text-error-70"
                      : outstanding > 0
                        ? "text-Regular-Body-Small text-error-70"
                        : "text-Regular-Body-Small text-neutral-20"
                  }
                >
                  {isOfferRejected
                    ? "Offer Rejected"
                    : outstanding > 0
                      ? "Outstanding Balance"
                      : paymentStatus}
                </span>
              </div>
            </div>
            {/* Row 2: Invoice Total | Amount Paid | Outstanding Balance (from get-payment-summary) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Invoice Total</span>
                <span className="text-Medium-Body-Medium text-neutral-20">
                  ₦{(paymentSummary?.total_amount ?? invoiceAmount ?? 0).toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Amount Paid</span>
                <span className="text-Medium-Title-Medium text-success-50">
                  ₦{(paymentSummary?.total_payments_made ?? 0).toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-Regular-Body-Small text-neutral-60">Outstanding Balance</span>
                <span className="text-Regular-Body-Small text-error-70">
                  ₦{(paymentSummary?.outstanding_amount ?? outstanding).toLocaleString()}
                </span>
              </div>
            </div>
            {mostRecentMessage ? (
              <div className="flex flex-col gap-2">
                <span className="text-Medium-Body-Large text-neutral-20">
                  Most recent reminder
                </span>
                <div className="rounded-lg border border-neutral-90 bg-neutral-98 px-4 py-3">
                  <p className="whitespace-pre-wrap font-inter text-Regular-Body-Large text-neutral-40">
                    {mostRecentMessage}
                  </p>
                </div>
              </div>
            ) : null}
            <div className="flex flex-col gap-2">
              <label htmlFor="reminder-message" className="text-Medium-Body-Large text-neutral-20">
                Reminder Message:
              </label>
              <textarea
                id="reminder-message"
                rows={5}
                value={reminderMessage}
                onChange={(e) => setReminderMessage(e.target.value)}
                placeholder="Write a custom reminder here for the employer"
                className="w-full resize-y rounded-lg border border-neutral-90 bg-white px-4 py-3 text-Regular-Body-Large text-neutral-20 placeholder:text-Regular-Body-Large placeholder:text-neutral-60 outline-none focus:border-primary-40"
              />
            </div>
            <Button
              type="button"
              disabled={!bulkRequestId || isSendingReminder}
              onClick={async () => {
                if (!bulkRequestId) return;
                try {
                  await sendPaymentReminder({
                    bulk_labour_request_id: bulkRequestId,
                    message: reminderMessage.trim(),
                  }).unwrap();
                  toast.success("Payment reminder sent.");
                  setShowReminderModal(false);
                  setReminderMessage("");
                } catch (err) {
                  toast.error(
                    err?.data?.message ?? err?.message ?? "Failed to send payment reminder."
                  );
                }
              }}
              className="w-full rounded-[100px] bg-primary-50 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-60 disabled:opacity-50"
            >
              {isSendingReminder ? "Sending…" : "Send Reminder"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default AdminBulkRequestAwaitingPayment;
