import { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { Button } from "./employer/payment-history/button";
import { Modal } from "./employer/payment-history/modal";

export const ReviewPaymentModal = ({
  onClose,
  onConfirm,
  talent,
  job,
  isOpen,
  confirmLoading = false,
}) => {
  const [showPaidSuccess, setShowPaidSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) setShowPaidSuccess(false);
  }, [isOpen]);

  const handleMarkAsPaid = async () => {
    try {
      await onConfirm?.();
      setShowPaidSuccess(true);
    } catch (error) {
      console.error("Failed to mark payment as paid:", error);
    }
  };

  if (showPaidSuccess) {
    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="2xl"
        panelClassName="bg-primary-20 border border-[#B3B3B3] rounded-2xl"
        contentClassName="bg-primary-20 p-6 md:p-12"
      >
        <div className="flex flex-col items-center gap-8 md:gap-12">
          <div className="flex w-full justify-end border-b border-[#B3B3B3] pb-6">
            <button
              type="button"
              onClick={onClose}
              className="text-white transition-opacity hover:opacity-80"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <p className="text-center text-Medium-Title-Large text-white">
            Congratulations!
          </p>

          <img
            src="/images/success.png"
            alt="Success"
            className="h-[14.5rem] w-[13.875rem] object-contain"
          />

          <p className="text-center text-Regular-Body-Large text-white">
            Candidate has been paid successfully
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <div className="flex flex-col gap-6 p-1 md:gap-8">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-Medium-Title-Large text-neutral-20 md:text-Medium-Title-Large">
            Review and Release Payment for Completed Job
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 text-neutral-40 transition-colors hover:text-neutral-20"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl bg-neutral-98 p-4">
            <div className="mb-4 border-b border-neutral-90 pb-2">
              <p className="text-Semi-bold-Title-Medium text-neutral-20">
                Talent Details
              </p>
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <p className="text-Regular-Body-Large text-neutral-40">Name</p>
                  <p className="text-Medium-Title-Medium text-neutral-30">
                    {talent.name}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-Regular-Body-Large text-neutral-40">Role</p>
                  <p className="text-Medium-Title-Medium text-neutral-30">
                    {talent.role}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <p className="text-Regular-Body-Large text-neutral-40">Bank</p>
                  <p className="text-Medium-Title-Medium text-neutral-30">
                    {talent.bank}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="flex items-center gap-1 text-Regular-Body-Large text-neutral-40">
                    Account Number
                    <button
                      type="button"
                      className="text-primary-40 hover:text-primary-30"
                      onClick={() =>
                        navigator.clipboard.writeText(talent.accountNumber)
                      }
                      aria-label="Copy account number"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </p>
                  <p className="text-Medium-Title-Medium text-secondary-40">
                    {talent.accountNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-neutral-98 p-4">
            <div className="mb-4 border-b border-neutral-90 pb-2">
              <p className="text-Semi-bold-Title-Medium text-neutral-20">
                Job Details
              </p>
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <p className="text-Regular-Body-Large text-neutral-40">
                    Job Title
                  </p>
                  <p className="text-Medium-Title-Medium text-neutral-30">
                    {job.title}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-Regular-Body-Large text-neutral-40">
                    Employer
                  </p>
                  <p className="text-Medium-Title-Medium text-neutral-30">
                    {job.employer}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <p className="text-Regular-Body-Large text-neutral-40">Salary</p>
                  <p className="text-Medium-Title-Medium text-neutral-30">
                    {job.salary}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-Regular-Body-Large text-neutral-40">
                    Completion Date
                  </p>
                  <p className="text-Medium-Title-Medium text-neutral-30">
                    {job.completionDate}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-secondary-95 p-2">
                <p className="text-Semi-bold-Title-Medium text-neutral-40">
                  Job Description
                </p>
                <p className="text-Regular-Body-Large text-neutral-40">
                  {job.description}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-secondary-70 bg-secondary-98 p-4">
            <div className="mb-4 border-b border-secondary-95 pb-2">
              <p className="text-Semi-bold-Title-Medium text-neutral-20">
                Actions
              </p>
            </div>

            <div className="mb-4">
              <p className="text-Semi-bold-Title-Medium text-neutral-40">
                Payment Sent Manually?
              </p>
              <p className="text-Regular-Body-Large text-neutral-40">
                Confirm only after you've manually credited the talent's
                account.
              </p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="!h-11 !rounded-[6.25rem] !border-neutral-80 !px-6 !py-2 !text-Medium-Body-Large !text-neutral-20"
              >
                <X className="h-5 w-5" />
                Cancel
              </Button>
              <Button
                onClick={handleMarkAsPaid}
                disabled={confirmLoading}
                className="!h-11 !rounded-[6.25rem] !bg-primary-40 !px-6 !py-2 !text-Medium-Body-Large !text-white disabled:opacity-60"
              >
                <Check className="h-5 w-5" />
                {confirmLoading ? "Saving…" : "Mark as Paid"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
