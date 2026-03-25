import { X } from "lucide-react";
import { Modal } from "../../components/employer/payment-history/modal";
import Button from "../../components/Button";

/**
 * Shown when admin clicks View on a bulk labour row with offer rejected (terms rejected by employer).
 */
export function AdminBulkOfferRejectedModal({ isOpen, onClose, row }) {
  const reference = row ? String(row.reference ?? "").trim() || "—" : "—";
  const employer = row?.employer ?? "—";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      panelClassName="w-full !bg-[#274706]"
      contentClassName="!bg-[#274706]"
      centerOnMobile
    >
      <div className="flex flex-col gap-6 rounded-2xl bg-[#274706] px-4 pb-6 pt-6 sm:px-8 sm:pb-8 sm:pt-8">
        <div className="flex w-full items-center justify-between border-b border-white/30 pb-4">
          <h2 className="font-inter text-xl font-semibold text-white sm:text-2xl">
            Offer Rejected
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <p className="font-inter text-base leading-6 tracking-wide text-primary-95">
          The employer has rejected the offer for this bulk labour request. No further action is
          required unless they submit a new request.
        </p>

        <dl className="flex flex-col gap-3 rounded-lg border border-white/20 bg-white/5 p-4 font-inter text-sm text-white sm:text-base">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
            <dt className="shrink-0 text-primary-95">Request ID</dt>
            <dd className="font-medium sm:text-right">{reference}</dd>
          </div>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
            <dt className="shrink-0 text-primary-95">Employer</dt>
            <dd className="break-words font-medium sm:text-right">{employer}</dd>
          </div>
        </dl>

        <div className="flex justify-end pt-2">
          <Button type="button" variant="primary" onClick={onClose} className="!px-8">
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default AdminBulkOfferRejectedModal;
