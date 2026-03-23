"use client";

import { useState, useMemo } from "react";
import { X } from "lucide-react";
import { MobileModalStackedCloseHeader } from "../MobileModalStackedCloseHeader";
import { Modal } from "./payment-history/modal";
import Button from "../Button";

function formatAmount(n) {
  return Number(n).toLocaleString();
}

const NOTE_TEXT =
  "After submitting this partial payment, you can continue sourcing talents while you arrange for the remaining balance. The admin will send reminders for the outstanding amount.";

/**
 * Make Partial Payment modal.
 * @param {number} totalInvoice - Total invoice amount (e.g. from invoice.total)
 * @param {number} remainingBalance - Amount still owed (e.g. total - amountPaid)
 * @param {function} onClose - Close handler
 * @param {function} onConfirm - Called with (amount: number) when user submits
 */
export function MakePartialPaymentModal({
  isOpen,
  onClose,
  totalInvoice = 0,
  remainingBalance,
  onConfirm,
}) {
  const balance = remainingBalance ?? totalInvoice;
  const [inputValue, setInputValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { amount, exceedsBalance, errorMessage } = useMemo(() => {
    const raw = String(inputValue).replace(/,/g, "").trim();
    if (!raw) return { amount: null, exceedsBalance: false, errorMessage: "" };
    const parsed = parseFloat(raw);
    if (Number.isNaN(parsed)) return { amount: null, exceedsBalance: false, errorMessage: "Enter a valid amount." };
    if (parsed <= 0) return { amount: null, exceedsBalance: false, errorMessage: "Amount must be greater than 0." };
    if (parsed > balance) {
      return {
        amount: null,
        exceedsBalance: true,
        errorMessage: `Amount cannot exceed the remaining balance (₦${formatAmount(balance)}).`,
      };
    }
    return { amount: parsed, exceedsBalance: false, errorMessage: "" };
  }, [inputValue, balance]);

  const displayAmount = amount ?? 0;
  const isValid = amount !== null && amount > 0 && !exceedsBalance;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid || amount == null) return;
    setIsSubmitting(true);
    try {
      const result = onConfirm?.(amount);
      if (result && typeof result.then === "function") await result;
      setInputValue("");
      onClose?.();
    } catch {
      // Error handled by parent (e.g. toast); keep modal open to retry
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setInputValue("");
    onClose?.();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="5xl" panelClassName="w-full bg-white">
      <div className="-mx-4 -mt-5 overflow-hidden rounded-lg sm:-mx-6 sm:-mt-6">
        {/* Orange header */}
        <div className="bg-accent-50 px-4 py-4 sm:px-8">
          <MobileModalStackedCloseHeader
            variant="inverse"
            title="Make Partial Payment"
            titleClassName="font-inter text-Semi-bold-Headline-Small text-white"
            onClose={handleClose}
            closeIconClassName="h-6 w-6"
            className="!px-0 !pt-0"
          />
          <div className="hidden items-center justify-between gap-4 md:flex">
            <h2 className="font-inter text-Semi-bold-Headline-Small text-white">
              Make Partial Payment
            </h2>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white px-4 py-6 sm:px-8 sm:py-8">
          {/* Payment Summary – styled per Figma (node 5383-67909) */}
          <div
            className="flex flex-col justify-center items-center gap-2 self-stretch rounded-lg border-[0.5px] border-neutral-90 bg-neutral-98 p-4"
            style={{
              borderColor: "var(--Neutral-Neutral-90, #E3E3E3)",
              background: "var(--Neutral-Neutral-98, #FBFBFB)",
            }}
          >
            <h3 className="w-full font-inter text-base font-normal leading-6 tracking-[0.03125rem] text-secondary-30">
              Payment Summary
            </h3>
            <div className="w-full border-b border-neutral-90" aria-hidden />
            <div className="flex w-full flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="font-inter text-sm font-normal leading-5 tracking-[0.01563rem] text-neutral-20">
                  Total Invoice:
                </span>
                <span className="text-neutral-10">₦{formatAmount(totalInvoice)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-inter text-sm font-normal leading-5 tracking-[0.01563rem] text-neutral-20">
                  Remaining Balance:
                </span>
                <span className="font-inter text-sm font-normal leading-5 tracking-[0.01563rem] text-red-600">
                  ₦{formatAmount(balance)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Amount Input */}
          <div>
            <label
              htmlFor="partial-payment-amount"
              className="mb-2 block font-inter text-sm font-normal leading-[1.3125rem] text-neutral-60"
            >
              Payment Amount (N)
            </label>
            <input
              id="partial-payment-amount"
              type="text"
              inputMode="numeric"
              placeholder="Enter amount to pay"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className={`w-full rounded-lg border bg-white px-4 py-3 font-inter text-sm font-normal text-neutral-10 placeholder:text-neutral-60 focus:outline-none focus:ring-1 ${
                errorMessage
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-neutral-90 focus:border-primary-40 focus:ring-primary-40"
              }`}
              aria-invalid={!!errorMessage}
              aria-describedby={errorMessage ? "partial-payment-error" : undefined}
            />
            {errorMessage && (
              <p id="partial-payment-error" className="mt-1.5 font-inter text-sm text-red-600" role="alert">
                {errorMessage}
              </p>
            )}
          </div>

          {/* Note */}
          <div
            className="flex h-[5.3125rem] flex-col justify-center items-start gap-4 self-stretch rounded-lg border-l-4 bg-secondary-98 px-4 py-4"
            style={{
              borderLeftColor: "var(--Secondary-Secondary-40, #3B6768)",
              background: "var(--Secondary-Secondary-98, #F8FBFB)",
            }}
          >
            <p className="font-inter text-Semi-bold-Title-Small text-secondary-30">
              Note
            </p>
            <p className="font-inter text-xs font-normal leading-4 tracking-[0.025rem] text-secondary-50">
              {NOTE_TEXT}
            </p>
          </div>

          {/* Actions */}
          <div className="flex h-[2.75rem] w-full self-stretch items-center justify-between gap-4 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              style={{ borderColor: "#E3E3E3" }}
              className="flex h-full w-[25rem] items-center justify-center !rounded-[6.25rem] !border-neutral-90 !bg-white px-6 py-2.5 font-inter text-Medium-Body-Medium !text-neutral-40 hover:!border-neutral-90 hover:!bg-neutral-98 hover:!text-neutral-40"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isValid || isSubmitting}
              className="flex h-full w-[25rem] items-center justify-center rounded-[6.25rem] bg-primary-40 px-6 py-2.5 font-inter text-Medium-Body-Medium text-white hover:bg-primary-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Processing…" : `Pay ₦${formatAmount(displayAmount)}`}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}

export default MakePartialPaymentModal;
