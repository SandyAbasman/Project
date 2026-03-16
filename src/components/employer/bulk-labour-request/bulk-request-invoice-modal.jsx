"use client";

import { jsPDF } from "jspdf";
import { Modal } from "../payment-history/modal";
import { Button } from "../payment-history/button";
import { Badge } from "../payment-history/badge";

export function InvoiceModal({ isOpen, onClose, payment, onPaymentClick }) {
  if (!payment) return null;

  const formatAmount = (amount) => amount.toLocaleString();

  const triggerAdminUploads = () => {
    const uploads = payment?.adminResponseUploads || [];
    if (!uploads.length) return;

    uploads.forEach((file, i) => {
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
  };

  const handleDownloadDocument = (type) => {
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    let y = 18;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text(type === "receipt" ? "PAYMENT RECEIPT" : "INVOICE", 14, y);
    y += 8;

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(`Invoice ID: ${payment.transactionId}`, 14, y);
    y += 6;
    doc.text(`Sent On: ${payment.date}`, 14, y);
    y += 6;
    doc.text(`Description: ${payment.description}`, 14, y);
    y += 6;
    doc.text(`Amount: ₦${formatAmount(payment.amount)}`, 14, y);
    y += 6;
    doc.text(`Status: ${payment.status}`, 14, y);

    const filenameBase = (payment.transactionId || "export").toString().replace(/\s+/g, "-");
    const filename =
      type === "receipt" ? `receipt-${filenameBase}.pdf` : `invoice-${filenameBase}.pdf`;
    doc.save(filename);

    triggerAdminUploads();
  };

  const handleProcessPayment = () => {
    setTimeout(() => {
      onPaymentClick();
      onClose();
    }, 1000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Invoice Details" panelClassName="w-full bg-white">
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-Bold-Body-Large text-neutral-40">Invoice ID</p>
            <p className="text-Medium-Body-Large text-primary-40">
              {payment.transactionId}
            </p>
          </div>
          <div className="text-right text-neutral-40">
            <p className="text-Semi-bold-Body-Large">Sent On</p>
            <p className="text-Medium-Body-Large">
              {payment.date.split(",")[0]}{" "}
              {payment.date.split(",")[1]?.trim().split(" ")[1]}
            </p>
          </div>
        </div>

        <div>
          <p className="mb-1 text-Bold-Body-Large text-neutral-40">Description</p>
          <p className="break-words text-Medium-Body-Large text-neutral-40">
            {payment.description}
          </p>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-Bold-Body-Large text-neutral-40">Amount</p>
            <p className="mt-1 text-Semi-bold-Body-Large text-neutral-20">
              N{formatAmount(payment.amount)}
            </p>
          </div>
          <div>
            <p className="mb-1 text-right text-Semi-bold-Body-Large text-neutral-40">
              Status
            </p>
            <Badge variant={payment.status === "Paid" ? "paid" : "pending"}>
              {payment.status}
            </Badge>
          </div>
        </div>

        <div className="space-y-2 !mt-8">
          {payment.status === "Paid" ? (
            <Button
              variant="outline"
              onClick={() => handleDownloadDocument("invoice")}
              className="w-full !rounded-full !border border-primary-40 !py-2 !px-3 text-Regular-Body-Small whitespace-nowrap"
            >
              Download Invoice
            </Button>
          ) : (
            <Button
              onClick={handleProcessPayment}
              className="w-full !rounded-full !py-2 !px-3 text-Regular-Body-Small whitespace-nowrap"
            >
              Pay now
            </Button>
          )}

          <Button
            variant="outline"
            onClick={() => handleDownloadDocument("receipt")}
            className="w-full !rounded-full !border border-primary-40 !py-2 !px-3 text-Regular-Body-Small whitespace-nowrap"
          >
            Download Receipt
          </Button>
        </div>
      </div>
    </Modal>
  );
}
