import { X } from "lucide-react";
import { useNavigate } from "react-router";
import { Modal } from "../../components/employer/payment-history/modal";

const MESSAGE =
  "The invoice has been sent to the employer. The request status is now updated to Awaiting Payment. You will be notified once the employer makes the payment.";

export function InvoiceSentSuccessModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleClose = () => {
    onClose();
    navigate("/admin/bulk-labor-requests");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="3xl"
      panelClassName="w-full !bg-[#274706]"
      contentClassName="!bg-[#274706]"
    >
      {/* Figma 5481-14867 mobile: p-24, gap-48, title 22px, body 16px; desktop unchanged */}
      <div className="flex flex-col items-center gap-12 rounded-2xl bg-[#274706] px-4 pb-6 pt-6 sm:gap-6 sm:px-8 sm:pb-10 sm:pt-8">
        <div className="flex w-full items-center justify-end border-b border-white/30 pb-6 sm:border-0 sm:pb-0 sm:pt-0">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-md p-1.5 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="hidden w-full border-b border-white/30 sm:mb-4 sm:block" />

        <h2 className="text-center font-inter text-[22px] font-medium leading-7 text-white sm:font-semibold sm:text-2xl">
          Invoice Sent Successfully!
        </h2>

        <div className="flex justify-center sm:my-6 sm:gap-4">
          <img
            src="/images/success.png"
            alt=""
            className="h-[233px] w-[222px] object-contain sm:h-auto sm:max-h-32 sm:w-auto"
            aria-hidden
          />
        </div>

        <p className="text-center font-inter text-base font-normal leading-6 tracking-[0.5px] text-white sm:text-sm sm:leading-5 sm:tracking-normal">
          {MESSAGE}
        </p>
      </div>
    </Modal>
  );
}

export default InvoiceSentSuccessModal;
