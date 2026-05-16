"use client";

import { jsPDF } from "jspdf";
import { Calendar, CheckCircle, FileText, HelpCircle, X } from "lucide-react";
import { MobileModalStackedCloseHeader } from "../MobileModalStackedCloseHeader";
import { Modal } from "./payment-history/modal";
import Button from "../Button";

/** Empty defaults – display only backend data; show "—" when missing. */
const emptyInvoice = {
  billTo: "",
  requestId: "",
  submittedDate: "",
  dueDate: "",
  paymentTerms: "",
  status: "",
  services: [],
  adminResponse: "",
  available: 0,
  requested: 0,
  subtotal: 0,
  total: 0,
  remainingBalance: null,
  paymentSummary: null,
  paymentHistory: [],
  adminResponseUploads: [],
};

/**
 * Invoice modal. Pass `invoice` from backend. Shape:
 * { billTo, requestId, submittedDate, dueDate, paymentTerms, status, services, adminResponse?, available?, requested?, subtotal, total, remainingBalance?, paymentSummary?, paymentHistory?, adminResponseUploads? }
 * paymentSummary: { total_amount, total_payments_made, outstanding_amount } from get-payment-summary.
 * paymentHistory: [{ amount, method, date }] from get-payments.
 * adminResponseUploads: [{ url, name }] from admin_responses[].uploads (get-request-details). When user clicks "Download as PDF", the PDF is saved and these files are also downloaded.
 * Missing fields show "—".
 */
export function ViewInvoiceModal({
  isOpen,
  onClose,
  invoice: invoiceProp,
  onHelp,
  onDownloadRow,
  onPartialPayment,
  onPayFull,
}) {
  const invoice = invoiceProp ? { ...emptyInvoice, ...invoiceProp } : emptyInvoice;
  if (!invoice) return null;

  const {
    billTo,
    requestId,
    submittedDate,
    dueDate,
    paymentTerms,
    status,
    services = [],
    adminResponse,
    available,
    requested,
    subtotal,
    total,
    remainingBalance,
    paymentSummary,
    paymentHistory = [],
    adminResponseUploads = [],
  } = invoice;

  const outstandingNum = remainingBalance != null ? Number(remainingBalance) : 0;
  const totalNum = total != null ? Number(total) : 0;
  const isPaid = status != null && String(status).toLowerCase().includes("paid");
  const hasOutstanding = outstandingNum > 0;
  const outstandingEqualsTotal = hasOutstanding && totalNum > 0 && outstandingNum === totalNum;
  const showPaymentButtons = !isPaid && (onPartialPayment != null || onPayFull != null);
  const showBothButtons = showPaymentButtons && hasOutstanding && outstandingEqualsTotal && (onPartialPayment != null || onPayFull != null);
  const showOnlyPayBalance = showPaymentButtons && hasOutstanding && !outstandingEqualsTotal && (onPayFull != null);

  const display = (v) => (v != null && v !== "" ? String(v) : "—");
  const displayNum = (n) => (n == null || n === "" ? "—" : Number(n).toLocaleString());

  const handleDownloadPdf = () => {
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pageW = doc.internal.pageSize.getWidth();
    let y = 18;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("INVOICE", 14, y);
    y += 6;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text("Bulk Labor Request Services", 14, y);
    y += 12;

    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Bill To:", 14, y);
    doc.setFont("helvetica", "normal");
    y += 6;
    doc.text(display(billTo), 14, y);
    y += 5;
    doc.text(`Request ID: ${display(requestId)}`, 14, y);
    y += 5;
    doc.text(`Submitted: ${display(submittedDate)}`, 14, y);
    y += 10;

    doc.setFont("helvetica", "bold");
    doc.text("Payment Terms:", 14, y);
    doc.setFont("helvetica", "normal");
    y += 6;
    doc.text(`Due Date: ${display(dueDate)}`, 14, y);
    y += 5;
    doc.text(`Payment Terms: ${display(paymentTerms)}`, 14, y);
    y += 5;
    doc.text(`Status: ${display(status)}`, 14, y);
    y += 12;

    doc.setFont("helvetica", "bold");
    doc.text("Service Breakdown:", 14, y);
    y += 8;
    const colW = [60, 25, 30, 35];
    const headers = ["Role", "Talents", "Duration", "Amount(N)"];
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text(headers[0], 14, y);
    doc.text(headers[1], 14 + colW[0], y);
    doc.text(headers[2], 14 + colW[0] + colW[1], y);
    doc.text(headers[3], 14 + colW[0] + colW[1] + colW[2], y);
    y += 6;
    doc.setFont("helvetica", "normal");
    (services || []).forEach((row) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.text(String(display(row.role)).substring(0, 28), 14, y);
      doc.text(display(row.talents), 14 + colW[0], y);
      doc.text(display(row.duration), 14 + colW[0] + colW[1], y);
      doc.text(`₦${displayNum(row.amount)}`, 14 + colW[0] + colW[1] + colW[2], y);
      y += 6;
    });
    y += 8;

    if (paymentSummary != null || (paymentHistory && paymentHistory.length > 0)) {
      doc.setFont("helvetica", "bold");
      doc.text("Payment Status:", 14, y);
      y += 6;
      doc.setFont("helvetica", "normal");
      doc.text(`Total Amount: ₦${displayNum(paymentSummary?.total_amount ?? total)}`, 14, y);
      y += 5;
      doc.text(`Amount Paid: ₦${displayNum(paymentSummary?.total_payments_made)}`, 14, y);
      y += 5;
      doc.text(`Outstanding: ₦${displayNum(paymentSummary?.outstanding_amount ?? remainingBalance)}`, 14, y);
      y += 10;
    }

    doc.setFont("helvetica", "bold");
    doc.text(`Subtotal: ₦${displayNum(subtotal)}`, 14, y);
    y += 7;
    doc.setFontSize(12);
    doc.text(`Total Amount: ₦${displayNum(total)}`, 14, y);

    const filename = `invoice-${(requestId || "export").toString().replace(/\s+/g, "-")}.pdf`;
    doc.save(filename);

    if (adminResponseUploads?.length > 0) {
      adminResponseUploads.forEach((file, i) => {
        setTimeout(() => {
          const a = document.createElement("a");
          a.href = file.url;
          a.download = file.name || `admin-response-file-${i + 1}`;
          a.rel = "noopener noreferrer";
          a.target = "_blank";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }, (i + 1) * 300);
      });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="5xl"
      panelClassName="w-full bg-white"
      zIndexClass="z-[200]"
    >
      <div className="-mx-4 -mt-5 overflow-hidden rounded-lg sm:-mx-6 sm:-mt-6">
        {/* Header – Figma 5481-14582 mobile: p-24, INVOICE 32px, subtitle 16px, X 20px; desktop unchanged */}
        <div className="bg-secondary-40 px-4 py-6 sm:px-8 sm:py-6">
          <MobileModalStackedCloseHeader
            variant="inverse"
            title={
              <h1 className="font-inter text-[2rem] font-semibold leading-[2.5rem] text-white">
                INVOICE
              </h1>
            }
            subTitle="Bulk Labor Request Services"
            onClose={onClose}
            closeIconClassName="h-5 w-5 md:h-6 md:w-6"
            headerActions={
              onHelp ? (
                <button
                  type="button"
                  onClick={onHelp}
                  className="rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label="Help"
                >
                  <HelpCircle className="h-5 w-5 md:h-6 md:w-6" />
                </button>
              ) : null
            }
            className="!px-0 !pt-0"
          />
          <div className="hidden items-start justify-between gap-4 md:flex">
            <div className="min-w-0 flex-1">
              <h1 className="font-inter text-[32px] font-semibold leading-[40px] text-white md:text-Semi-bold-Headline-Large">
                INVOICE
              </h1>
              <p className="mt-1 font-inter text-base font-normal leading-6 tracking-[0.5px] text-white md:text-Regular-Body-Large">
                Bulk Labor Request Services
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {onHelp && (
                <button
                  type="button"
                  onClick={onHelp}
                  className="rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label="Help"
                >
                  <HelpCircle className="h-5 w-5 md:h-6 md:w-6" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Close"
              >
                <X className="h-5 w-5 md:h-6 md:w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Body – mobile: px-4; desktop unchanged */}
        <div className="flex flex-col gap-8 bg-white px-4 py-6 sm:px-8 sm:py-8 md:gap-8 md:px-6 md:py-6">
          {/* Bill To & Payment Terms – Figma 5481-14587: icon 32px, Title large 22px, cards p-16 rounded-8 */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <img src="/images/Receipt.svg" alt="" className="h-8 w-8 shrink-0" aria-hidden />
                <span className="font-inter text-[22px] font-normal leading-7 text-neutral-20">
                  Bill To:
                </span>
              </div>
              <div className="flex flex-col gap-2 rounded-[8px] bg-neutral-98 p-4">
                <p className="font-inter text-base font-medium leading-6 text-neutral-20 tracking-[0.03125rem]">
                  {display(billTo)}
                </p>
                <p className="font-inter text-sm font-normal leading-5 text-neutral-40 tracking-[0.025rem]">
                  Request ID: {display(requestId)}
                </p>
                <p className="font-inter text-sm font-normal leading-5 text-neutral-40 tracking-[0.025rem]">
                  Submitted: {display(submittedDate)}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-7 w-7 shrink-0 text-secondary-40" aria-hidden />
                <span className="font-inter text-[22px] font-normal leading-7 text-neutral-20">
                  Payment Terms
                </span>
              </div>
              <div className="flex flex-col gap-2 rounded-[8px] bg-neutral-98 p-4">
                <p className="font-inter text-sm font-normal leading-5 text-neutral-40 tracking-[0.025rem]">
                  Due Date: {display(dueDate)}
                </p>
                <p className="font-inter text-sm font-normal leading-5 text-neutral-40 tracking-[0.025rem]">
                  Payment Terms: {display(paymentTerms)}
                </p>
                <p className="font-inter text-base font-normal leading-6 tracking-[0.03125rem]">
                  <span className="text-neutral-20">Status: </span>
                  <span
                    className={
                      status && String(status).toLowerCase().includes("paid")
                        ? "text-success-40"
                        : status && String(status).toLowerCase().includes("offer accepted")
                          ? "text-success-40"
                          : status && String(status).toLowerCase().includes("rejected")
                            ? "text-error-50"
                            : "text-accent-60"
                    }
                  >
                    {display(status)}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Payment Status – Figma 5383/5393: before Service Breakdown */}
          {(paymentSummary != null || paymentHistory?.length > 0) && (
            <div className="flex flex-col gap-[25px]">
              <p className="font-inter text-Regular-Body-Large text-neutral-20 tracking-[0.5px]">
                Payment Status:
              </p>
              <div className="rounded-lg border-l-8 border-secondary-40 bg-secondary-95 p-4 flex flex-col gap-4 w-full">
                <div className="flex items-center justify-between w-full flex-wrap gap-4">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <p className="font-inter text-Medium-Body-Medium text-neutral-20 tracking-[0.25px]">
                      ₦{displayNum(paymentSummary?.total_amount ?? total)}
                    </p>
                    <p className="font-inter text-Regular-Body-Small text-neutral-60 tracking-[0.4px]">
                      Total Amount
                    </p>
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <p className="font-inter text-Medium-Body-Medium text-success-40 tracking-[0.25px]">
                      ₦{displayNum(paymentSummary?.total_payments_made ?? 0)}
                    </p>
                    <p className="font-inter text-Regular-Body-Small text-neutral-60 tracking-[0.4px]">
                      Amount Paid
                    </p>
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <p className="font-inter text-Regular-Body-Large text-error-50 tracking-[0.5px]">
                      ₦{displayNum(paymentSummary?.outstanding_amount ?? remainingBalance)}
                    </p>
                    <p className="font-inter text-Regular-Body-Small text-neutral-60 tracking-[0.4px]">
                      Outstanding
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <p className="font-inter text-Regular-Body-Small text-secondary-40 tracking-[0.4px]">
                    Payment History:
                  </p>
                  {paymentHistory.length === 0 ? (
                    <p className="font-inter text-Regular-Body-Small text-neutral-40 py-2">
                      No payment history yet.
                    </p>
                  ) : (
                    paymentHistory.map((entry, idx) => (
                      <div
                        key={entry.id ?? idx}
                        className="flex items-center justify-between w-full bg-white p-1 gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <CheckCircle className="h-4 w-4 shrink-0 text-success-40" aria-hidden />
                          <p className="font-inter text-Regular-Body-Small text-neutral-20 truncate">
                            <span className="font-inter text-base">₦{displayNum(entry.amount)}</span>
                            <span className="text-neutral-60 text-sm ml-1 tracking-[0.25px]">
                              Paid
                            </span>
                          </p>
                        </div>
                        <p className="font-inter text-Regular-Body-Small text-neutral-40 whitespace-nowrap shrink-0">
                          {entry.date ?? "—"}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Service Breakdown – Figma 5481-14587 / 5481-14608 mobile: icon 32px, Title 22px, table rounded-16 py-2 header/cells */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <FileText className="h-8 w-8 shrink-0 text-secondary-40" aria-hidden />
              <span className="font-inter text-[22px] font-normal leading-7 text-neutral-20">
                Service Breakdown:
              </span>
            </div>

            <div className="overflow-x-auto rounded-[16px] border border-neutral-90 bg-white md:rounded-lg md:border-0">
              <table className="w-full min-w-[500px] border-collapse">
                <thead>
                  <tr className="border-b border-neutral-90 bg-neutral-95 py-2 md:py-0">
                    <th className="px-2.5 py-2 text-left font-inter text-base font-semibold leading-6 text-neutral-40 tracking-[0.15px] md:px-4 md:py-4 md:tracking-[0.00938rem]">
                      Role
                    </th>
                    <th className="hidden px-2.5 py-2 text-left font-inter text-base font-semibold leading-6 text-neutral-40 tracking-[0.15px] md:table-cell md:px-4 md:py-4 md:tracking-[0.00938rem]">
                      Talents
                    </th>
                    <th className="hidden px-2.5 py-2 text-left font-inter text-base font-semibold leading-6 text-neutral-40 tracking-[0.15px] md:table-cell md:px-4 md:py-4 md:tracking-[0.00938rem]">
                      Duration
                    </th>
                    <th className="px-2.5 py-2 text-left font-inter text-base font-semibold leading-6 text-neutral-40 tracking-[0.15px] md:px-4 md:py-4 md:tracking-[0.00938rem]">
                      Amount(N)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {services.length === 0 ? (
                    <tr className="border-b border-neutral-90 font-inter text-base font-normal leading-6 text-neutral-40">
                      <td colSpan={4} className="px-2.5 py-6 text-center md:px-4">
                        No services
                      </td>
                    </tr>
                  ) : (
                    services.map((row, idx) => (
                      <tr
                        key={row.invoiceId ?? idx}
                        className="border-b border-neutral-90 font-inter text-base font-normal leading-6 text-neutral-40 tracking-[0.03125rem]"
                      >
                        <td className="px-2.5 py-2 md:px-4 md:py-4">{display(row.role)}</td>
                        <td className="hidden px-2.5 py-2 md:table-cell md:px-4 md:py-4">{display(row.talents)}</td>
                        <td className="hidden px-2.5 py-2 md:table-cell md:px-4 md:py-4">{display(row.duration)}</td>
                        <td className="px-2.5 py-2 md:px-4 md:py-4">{displayNum(row.amount)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="flex w-full justify-end pt-2">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="font-inter text-sm font-medium leading-5 text-secondary-40 tracking-[0.01563rem] hover:text-secondary-30"
              >
                Download as PDF
              </button>
            </div>
          </div>

          {/* Admin Response – Figma 5481-14587: border-l-4 secondary-40, rounded-8, gap-16 */}
          <div className="flex flex-col gap-4 rounded-[8px] border-l-4 border-secondary-40 bg-secondary-98 p-4 md:rounded-lg">
            <div className="flex flex-col gap-2">
              <span className="font-inter text-sm font-medium leading-5 text-secondary-30 tracking-[0.1px]">
                Admin Response
              </span>
              <p className="font-inter text-xs font-normal leading-4 text-secondary-50 tracking-[0.4px]">
                {display(adminResponse)}
              </p>
            </div>
            <div className="flex items-center gap-2 font-inter text-sm font-medium leading-5 tracking-[0.1px]">
              <span className="text-success-40">Available: {displayNum(available)}</span>
              <span className="text-secondary-40">Requested: {displayNum(requested)}</span>
            </div>
          </div>

          {/* Totals – Figma 5481-14587: secondary-98 rounded-8 p-16; Subtotal + Total Amount 22px */}
          <div className="flex flex-col gap-4 rounded-[8px] bg-secondary-98 p-4 md:rounded-lg md:p-6">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between font-inter text-base font-normal leading-6 text-neutral-40 tracking-[0.03125rem]">
                <span>Subtotal:</span>
                <span>₦{displayNum(subtotal)}</span>
              </div>
              <div className="flex justify-between font-inter text-[22px] font-medium leading-7">
                <span className="text-neutral-10">Total Amount:</span>
                <span className="text-secondary-40">₦{displayNum(total)}</span>
              </div>
            </div>
            {/* Pay Balance / Partial Payment – from get-payment-summary: outstanding_amount 0 = hide both; outstanding !== total = only Pay Balance full width; else both */}
          {(showBothButtons || showOnlyPayBalance) && (
          <div className={`flex flex-wrap items-center gap-3 pt-2 ${showOnlyPayBalance ? "justify-center" : "justify-between"}`}>
            {showBothButtons && (
              <Button
                type="button"
                onClick={() => { onPartialPayment?.(); onClose?.(); }}
                className="flex h-[2.75rem] w-[25rem] items-center justify-center gap-2.5 rounded-[6.25rem] border border-[#FF7C65] bg-white px-6 py-2 font-inter text-Medium-Body-Medium text-[#FF7C65] hover:bg-[#FFF7F4]"
              >
                Make Partial Payment
              </Button>
            )}
            <Button
              type="button"
              onClick={() => { onPayFull?.(); onClose?.(); }}
              className={`flex h-[2.75rem] items-center justify-center gap-2.5 rounded-[6.25rem] bg-primary-40 px-6 py-2 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50 ${showOnlyPayBalance ? "w-full" : "w-[25rem]"}`}
            >
              {outstandingEqualsTotal ? "Pay Full Amount" : "Pay Balance"} (₦{displayNum(remainingBalance)})
            </Button>
          </div>
          )}
            
          </div>

          {/* Footer disclaimer – employer only, when payment actions are available */}
          {(showBothButtons || showOnlyPayBalance) && (
          <p className="text-center font-inter text-xs font-normal leading-4 text-neutral-60 tracking-[0.025rem]">
            Once payment is confirmed, talent assignment will begin immediately.
            You will receive talent profiles and contact information within
            24-48 hours.
          </p>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default ViewInvoiceModal;
