"use client";

import { Calendar, FileText, HelpCircle, X } from "lucide-react";
import { Modal } from "./payment-history/modal";
import Button from "../Button";

/** Defaults when no backend data. Pass `invoice` from API when available. */
const defaultInvoice = {
  billTo: "BuildPro Ltd",
  requestId: "B-0060",
  submittedDate: "2025-07-02",
  dueDate: "2025-07-09",
  paymentTerms: "Net 7 days",
  status: "Awaiting Payment",
  services: [
    { role: "Plumber", talents: 5, duration: "3 months", amount: 200000 },
  ],
  adminResponse: "We have 5 plumbers available",
  available: 5,
  requested: 5,
  subtotal: 200000,
  total: 200000,
};

function formatAmount(n) {
  return Number(n).toLocaleString();
}

/**
 * Invoice modal. Pass `invoice` from backend when available. Shape:
 * { billTo, requestId, submittedDate, dueDate, paymentTerms, status, services, adminResponse?, available?, requested?, subtotal, total }
 * services: [{ role, talents, duration, amount }]. Partial props are merged with defaults.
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
  const invoice = invoiceProp
    ? { ...defaultInvoice, ...invoiceProp }
    : defaultInvoice;
  if (!invoice) return null;

  const {
    billTo,
    requestId,
    submittedDate,
    dueDate,
    paymentTerms,
    status,
    services = defaultInvoice.services,
    adminResponse,
    available,
    requested,
    subtotal,
    total,
  } = invoice;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="5xl">
      <div className="-mx-4 -mt-5 overflow-hidden rounded-lg sm:-mx-6 sm:-mt-6">
        {/* Header – dark teal, full width */}
        <div className="flex items-start justify-between gap-4 bg-secondary-40 px-6 py-5 sm:px-8 sm:py-6">
          <div>
            <h1 className="font-inter text-Semi-bold-Headline-Large text-white">
              INVOICE
            </h1>
            <p className="mt-1 font-inter text-Regular-Body-Large text-white">
              Bulk Labor Request Services
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onHelp && (
              <button
                type="button"
                onClick={onHelp}
                className="rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Help"
              >
                <HelpCircle className="h-6 w-6" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="space-y-6 bg-white px-6 py-6 sm:px-8 sm:py-8">
          {/* Bill To & Payment Terms – two columns */}
          <div className="grid gap-6 pb-6 sm:grid-cols-2">


            <div className="flex flex-col bg-neutral-98/50 rounded-[0.5rem] p-4 gap-2">
              <div className="flex items-center mb-2   gap-2">
                <img src="/images/Receipt.svg" alt="" className="h-8 w-8 shrink-0" aria-hidden />
                <span className="font-inter text-right text-[1.375rem] font-normal leading-7 text-neutral-20">
                  Bill To:
                </span>
              </div>
              <p className="font-inter text-base font-medium leading-6 text-neutral-20 tracking-[0.03125rem]">
                {billTo}
              </p>
              <p className="font-inter text-sm font-normal leading-5 text-neutral-40 tracking-[0.01563rem]">
                Request ID: {requestId}
              </p>
              <p className="font-inter text-sm font-normal leading-5 text-neutral-40 tracking-[0.01563rem]">
                Submitted: {submittedDate}
              </p>
            </div>


            <div className="flex flex-col bg-neutral-98/50 rounded-[0.5rem] p-4 gap-2">
              <div className="flex items-center gap-2   mb-2 ">
                <Calendar className="h-8 w-8 shrink-0 text-secondary-40" aria-hidden />
                <span className="font-inter text-right text-[1.375rem] font-normal leading-7 text-neutral-20">
                  Payment Terms
                </span>
              </div>
              <p className="font-inter text-sm font-normal leading-5 text-neutral-40 tracking-[0.01563rem]">
                Due Date: {dueDate}
              </p>
              <p className="font-inter text-sm font-normal leading-5 text-neutral-40 tracking-[0.01563rem]">
                Payment Terms: {paymentTerms}
              </p>
              <p className="font-inter text-base font-normal text-neutral-20 leading-6  tracking-[0.03125rem]">
                Status: <span className="text-accent-30">{status}</span>
              </p>
            </div>
          </div>




          {/* Service Breakdown */}
          <div>
            
            <div className="mb-3 flex items-center gap-2">
              <FileText className="h-8 w-8 shrink-0 text-secondary-40" aria-hidden />
              <span className="font-inter text-right text-[1.375rem] font-normal leading-7 text-neutral-20">
                Service Breakdown:
              </span>
            </div>


            <div className="overflow-x-auto rounded-lg">
              <table className="w-full min-w-[500px] border-collapse">
                <thead>
                  <tr className="border-b border-neutral-90  bg-neutral-95">
                    <th className="px-4 py-4 text-left font-inter text-base font-semibold leading-6 text-neutral-40 tracking-[0.00938rem]">
                      Role
                    </th>
                    <th className="px-4 py-4 text-left font-inter text-base font-semibold leading-6 text-neutral-40 tracking-[0.00938rem]">
                      Talents
                    </th>
                    <th className="px-4 py-4 text-left font-inter text-base font-semibold leading-6 text-neutral-40 tracking-[0.00938rem]">
                      Duration
                    </th>
                    <th className="px-4 py-4 text-left font-inter text-base font-semibold leading-6 text-neutral-40 tracking-[0.00938rem]">
                      Amount(N)
                    </th>
                    <th className="px-4 py-4 text-right font-inter text-base font-semibold leading-6 text-neutral-40 tracking-[0.00938rem]">
                      Download Invoice
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-neutral-90 font-inter text-base font-normal leading-6 text-neutral-40 tracking-[0.03125rem]"
                    >
                      <td className="px-4 py-4">{row.role}</td>
                      <td className="px-4 py-4">{row.talents}</td>
                      <td className="px-4 py-4">{row.duration}</td>
                      <td className="px-4 py-4">{formatAmount(row.amount)}</td>
                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => onDownloadRow?.(row, idx)}
                          className="font-inter text-sm font-medium leading-5 text-secondary-40  tracking-[0.01563rem] hover:text-secondary-30"
                        >
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Admin Response */}
          <div className="rounded-lg border-l-4 border-secondary-40 bg-secondary-98 p-4">
            <span className="font-inter text-Semi-bold-Title-Small text-secondary-30">
              Admin Response
            </span>
            <p className="mt-1 font-inter text-Regular-Body-Medium text-neutral-40">
              {adminResponse}
            </p>
            <div className=" flex items-center mt-4 gap-4">
              <span className="font-inter text-Regular-Body-Medium text-success-50">
                Available: {available}
              </span>
              <span className="font-inter text-Regular-Body-Medium text-neutral-40">
                Requested: {requested}
              </span>
            </div>
          </div>

          {/* Totals */}
          <div className="space-y-2 bg-neutral-98/50 rounded-[0.5rem] p-[1.5rem] ">
           
           <div className="flex flex-col gap-2">
           <div className="flex justify-between font-inter text-base font-normal leading-6 text-neutral-40 tracking-[0.03125rem]">
              <span>Subtotal:</span>
              <span>₦{formatAmount(subtotal)}</span>
            </div>
            <div className="flex justify-between font-inter text-[1.375rem] font-medium leading-7 text-neutral-20">
              <span>Total Amount:</span>
              <span className="text-neutral-20">₦{formatAmount(total)}</span>
            </div>
            </div> 
              {/* Action buttons – hidden when used in admin (no onPartialPayment/onPayFull) */}
          {(onPartialPayment != null || onPayFull != null) && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button
              type="button"
              onClick={() => { onPartialPayment?.(); onClose?.(); }}
              className="flex h-[2.75rem] w-[25rem] items-center justify-center gap-2.5 rounded-[6.25rem] border border-[#FF7C65] bg-white px-6 py-2 font-inter text-Medium-Body-Medium text-[#FF7C65] hover:bg-[#FFF7F4]"
            >
              Make Partial Payment
            </Button>
            <Button
              type="button"
              onClick={() => { onPayFull?.(total); onClose?.(); }}
              className="flex h-[2.75rem] w-[25rem] items-center justify-center gap-2.5 rounded-[6.25rem] bg-primary-40 px-6 py-2 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50"
            >
              Pay Full Amount (N{formatAmount(total)})
            </Button>
          </div>
          )}
            
          </div>

          {/* Footer disclaimer – employer only, hidden on admin */}
          {(onPartialPayment != null || onPayFull != null) && (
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
