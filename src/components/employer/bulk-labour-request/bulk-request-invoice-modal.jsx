"use client";

import { Modal } from "../payment-history/modal";
import { Button } from "../payment-history/button";
import { downloadBulkInvoicePdf, downloadBulkReceiptPdf } from "./bulk-payment-pdf";

export function InvoiceModal({ isOpen, onClose, payment, onPayNow, isPaying = false }) {
  if (!payment) return null;

  const formatAmount = (amount) => amount.toLocaleString();
  const sentOnShort = (() => {
    const d = payment?.raw?.created_at ? new Date(payment.raw.created_at) : null;
    if (d && !Number.isNaN(d.getTime())) {
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }
    return payment?.dateCompact || payment?.date || "—";
  })();

  const handleDownloadInvoice = () => downloadBulkInvoicePdf(payment);

  const handleDownloadReceipt = () => downloadBulkReceiptPdf(payment);

  const handleProcessPayment = async () => {
    const ok = await onPayNow?.(payment);
    if (ok) onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Invoice Details"
      size="2xl"
      centerOnMobile
      zIndexClass="z-[200]"
      headerClassName="mb-8 items-center justify-between border-b border-[#b3b3b3] pb-6"
      panelClassName="w-full !rounded-3xl bg-white sm:max-w-[629px]"
      contentClassName="bg-white px-6 pb-6 pt-6"
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-6">
          <div className="flex w-full items-center justify-between text-Medium-Body-Large tracking-[0.5px]">
            <div className="flex w-[131px] shrink-0 flex-col gap-1">
              <p className="text-Bold-Body-Large text-neutral-40">Invoice ID</p>
              <p className="text-Medium-Body-Large text-primary-40">
                {payment.transactionId}
              </p>
            </div>
            <div className="flex w-[117px] shrink-0 flex-col items-end gap-1 text-right text-neutral-40">
              <p className="w-full text-Semi-bold-Body-Large">Sent On</p>
              <p className="w-full text-Regular-Body-Large">{sentOnShort}</p>
            </div>
          </div>

          <div className="flex w-full max-w-[210px] flex-col gap-1 sm:max-w-full">
            <p className="text-Bold-Body-Large text-neutral-40">Description</p>
            <p className="break-words text-Regular-Body-Large text-neutral-40">
              {payment.description}
            </p>
          </div>

          <div className="flex w-full min-w-0 items-center justify-between gap-3">
            <div className="flex min-w-0 w-[166px] max-w-[calc(100%-8rem)] flex-col items-start gap-1 text-Regular-Body-Large tracking-[0.5px]">
              <p className="text-Bold-Body-Large text-neutral-40">Amount</p>
              <p className="text-Semi-bold-Body-Large text-neutral-20">
                N{formatAmount(payment.amount)}
              </p>
            </div>
            <div className="flex w-[131px] shrink-0 flex-col items-end gap-1">
              <p className="text-right text-Bold-Body-Large tracking-[0.5px] text-neutral-40">
                Status
              </p>
              {payment.status === "Paid" ? (
                <span className="flex w-[62px] shrink-0 items-center justify-center rounded-full bg-[#F5FCF7] p-1">
                  <span className="flex h-[23px] w-[35px] shrink-0 items-center justify-center text-Medium-Body-Large leading-6 tracking-[0.5px] text-primary-40">
                    Paid
                  </span>
                </span>
              ) : (
                <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent-95 p-1">
                  <span className="flex h-[23px] w-[70px] shrink-0 items-center justify-center text-Medium-Body-Large leading-6 tracking-[0.5px] text-accent-20">
                    Pending
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {payment.status === "Pending" ? (
            <>
              <Button
                onClick={handleProcessPayment}
                disabled={isPaying}
                className="w-full !rounded-full !border-transparent !bg-primary-40 !px-6 !py-3 !text-white hover:!bg-primary-50 focus:!ring-primary-40 text-Medium-Body-Large whitespace-nowrap"
              >
                {isPaying ? "Processing…" : "Pay Now"}
              </Button>
              <Button
                variant="outline"
                onClick={handleDownloadInvoice}
                className="w-full !rounded-full !border !border-primary-40 !bg-white !px-6 !py-3 !text-primary-40 hover:!border-primary-40 hover:!bg-primary-98 hover:!text-primary-10 focus:!ring-primary-40 text-Medium-Body-Large whitespace-nowrap"
              >
                Download Invoice
              </Button>
            </>
          ) : (
            <Button
              onClick={handleDownloadReceipt}
              className="w-full !rounded-full !border-transparent !bg-primary-40 !px-6 !py-3 !text-white hover:!bg-primary-50 focus:!ring-primary-40 text-Medium-Body-Large whitespace-nowrap"
            >
              Download Receipt
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}
