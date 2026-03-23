"use client";

import { X } from "lucide-react";
import { MobileModalStackedCloseHeader } from "../MobileModalStackedCloseHeader";
import { Modal } from "./payment-history/modal";

function formatAmount(n) {
  if (n == null || Number.isNaN(Number(n))) return "₦0";
  return `₦${Number(n).toLocaleString()}`;
}

/**
 * Payment Reminder Details modal.
 * Use later for showing reminder summary and "Proceed to Payment" action.
 *
 * @param {boolean} isOpen
 * @param {function} onClose
 * @param {string} requestId - e.g. "B-0071"
 * @param {number} totalAmount
 * @param {number} amountPaid
 * @param {number} outstanding
 * @param {string} reminderMessage - Body of the reminder (e.g. "Dear BuildPro Ltd...")
 * @param {function} onProceedToPayment - Called when user clicks "Proceed to Payment"
 * @param {number} stepNumber - Optional badge number in header (default 1)
 */
export function PaymentReminderDetailsModal({
  isOpen,
  onClose,
  requestId = "—",
  totalAmount = 0,
  amountPaid = 0,
  outstanding = 0,
  reminderMessage = "",
  onProceedToPayment,
  stepNumber = 1,
}) {
  const total = Number(totalAmount) || 0;
  const paid = Number(amountPaid) || 0;
  const remaining = Number(outstanding) || 0;
  const progressPercent = total > 0 ? Math.round((paid / total) * 100) : 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="5xl"
      panelClassName="w-full bg-white"
      contentClassName="bg-white p-0"
    >
      <div className="flex flex-col">
        {/* Header: mobile — X row then title/subtitle; desktop — title + subtitle with absolute close */}
        <div className="relative border-b border-neutral-90 px-4 pt-6 pb-4 sm:px-6">
          <MobileModalStackedCloseHeader
            title="Payment Reminder Details"
            subTitle="Review your payment reminder and outstanding balance information"
            onClose={onClose}
            titleClassName="font-inter text-Semi-bold-Headline-Small text-neutral-20"
            subTitleClassName="mt-1 font-inter text-Regular-Body-Medium text-neutral-40"
            closeButtonClassName="rounded-md p-1.5 text-neutral-40 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40 shrink-0"
            className="!px-0 !pt-0"
          />
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={onClose}
              className="absolute right-0 top-0 rounded-md p-1.5 text-neutral-40 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40"
              aria-label="Close"
            >
              <X className="h-6 w-6" aria-hidden />
            </button>
            <h2 className="pr-10 font-inter text-Semi-bold-Headline-Small text-neutral-20">
              Payment Reminder Details
            </h2>
            <p className="mt-1 font-inter text-Regular-Body-Medium text-neutral-40">
              Review your payment reminder and outstanding balance information
            </p>
          </div>
        </div>

        {/* Payment summary card – header per Figma 5406-70901: secondary-40 bar, step badge secondary-95 */}
        <div className="mx-6 mt-6 overflow-hidden rounded-xl border border-neutral-90 bg-neutral-98">
          <div className="flex size-full items-center justify-between bg-secondary-40 p-4 sm:px-6">
            <p className="shrink-0 font-inter text-[16px] font-semibold leading-6 tracking-[0.15px] text-white whitespace-nowrap">
              Request {requestId}
            </p>
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[100px] bg-secondary-95">
              <p className="font-inter text-[16px] font-semibold leading-6 text-secondary-40 text-center tracking-[0.15px]">
                {stepNumber}
              </p>
            </div>
          </div>
          {/* Card body – Figma 5410-71130: gap-24px, p-16px, rounded-8px */}
          <div className="flex flex-col gap-6 px-4 py-4 sm:px-6">
            {/* Payment summary row – Figma 5410-71131 */}
            <div className="flex w-full items-center justify-between">
              <div className="flex shrink-0 flex-col gap-[2px]">
                <p className="font-inter text-xs font-normal leading-4 tracking-[0.4px] text-neutral-60">
                  Total Amount
                </p>
                <p className="font-inter text-sm font-medium leading-5 tracking-[0.25px] text-neutral-20">
                  {formatAmount(total)}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-[2px]">
                <p className="font-inter text-xs font-normal leading-4 tracking-[0.4px] text-neutral-60">
                  Amount Paid
                </p>
                <p className="font-inter text-sm font-medium leading-5 tracking-[0.25px] text-success-40">
                  {formatAmount(paid)}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-[2px]">
                <p className="font-inter text-xs font-normal leading-4 tracking-[0.4px] text-neutral-60">
                  Outstanding
                </p>
                <p className="font-inter text-base font-normal leading-6 tracking-[0.5px] text-error-50">
                  {formatAmount(remaining)}
                </p>
              </div>
            </div>
            {/* Payment Progress – Figma 5410-71130: label row justify-between body large; bar secondary-90 track, secondary-50 fill, h-8 */}
            <div className="flex w-full flex-col gap-2">
              <div className="flex w-full items-start justify-between font-inter text-base font-normal leading-6 tracking-[0.5px] text-neutral-20">
                <p>Payment Progress</p>
                <p>{progressPercent}%</p>
              </div>
              <div className="h-2 w-full overflow-clip rounded-[100px] bg-secondary-90">
                <div
                  className="h-full rounded-[100px] bg-secondary-50 transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Reminder Message – Figma 5410-71130: title Semi Bold 16px; box border 0.5px neutral-80, bg neutral-98, p-4, rounded-lg; text body large neutral-40 */}
        <div className="mt-6 flex w-full flex-col gap-2.5 px-4 sm:px-6">
          <p className="font-inter text-base font-semibold leading-6 tracking-[0.15px] text-neutral-20">
            Reminder Message
          </p>
          <div className="rounded-lg border border-neutral-80 bg-neutral-98 p-4">
            <p className="whitespace-pre-wrap font-inter text-base font-normal leading-6 tracking-[0.5px] text-neutral-40">
              {reminderMessage || "No reminder message."}
            </p>
          </div>
        </div>

        {/* CTA – Figma 5410-71201: primary-40, rounded-[100px], px-6 py-2, Medium body large white */}
        <div className="flex justify-center px-4 pb-8 pt-2 sm:px-6">
          <button
            type="button"
            onClick={() => {
              onProceedToPayment?.();
              onClose?.();
            }}
            className="flex h-11 w-full items-center justify-center rounded-[100px] bg-primary-40 px-6 py-2 font-inter text-base font-medium leading-6 tracking-[0.5px] text-white hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-40 focus:ring-offset-2"
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default PaymentReminderDetailsModal;
