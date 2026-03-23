"use client";

import { MobileModalStackedCloseHeader } from "../MobileModalStackedCloseHeader";
import { Modal } from "./payment-history/modal";

const DEFAULT_MESSAGE =
  "Our admin team will begin sourcing your requested talents shortly.";

export function PaymentSuccessModal({
  isOpen,
  onClose,
  title = "Payment Made Successfully!",
  message = DEFAULT_MESSAGE,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      panelClassName="bg-primary-20"
      contentClassName="bg-primary-20"
    >
      <div className="flex flex-col items-stretch px-6 pb-8 pt-6 sm:px-8 sm:pb-10 sm:pt-8">
        <MobileModalStackedCloseHeader
          variant="inverse"
          title={title}
          onClose={onClose}
          titleClassName="w-full text-left font-inter text-[1.375rem] font-medium leading-7 text-white"
          closeIconClassName="h-6 w-6"
          className="w-full !px-0 !pt-0"
        />
        <h2 className="mb-4 mt-2 hidden text-center font-inter text-[1.375rem] font-medium leading-7 text-white md:block">
          {title}
        </h2>

        <div className="mb-6 w-full border-b border-white/30" />

        <div className="mb-6 flex justify-center">
          <img
            src="/images/success.png"
            alt=""
            className="h-auto max-h-32 w-auto object-contain"
            aria-hidden
          />
        </div>

        <p className="text-center font-inter text-xs font-normal leading-4 text-white/95">
          {message}
        </p>
      </div>
    </Modal>
  );
}

export default PaymentSuccessModal;
