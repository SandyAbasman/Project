import { Copy, X } from "lucide-react";
import { MobileModalStackedCloseHeader } from "./MobileModalStackedCloseHeader";
import { Button } from "./employer/payment-history/button";
import { Modal } from "./employer/payment-history/modal";

export const ReviewPaymentModal = ({
  onClose,
  onConfirm,
  talent,
  job,
  isOpen,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <div className="">
        <div className="">
          {/* Header */}
          <MobileModalStackedCloseHeader
            title={
              <h2 className="text-[2rem] font-semibold leading-tight text-neutral-20">
                Review and Release Payment for Completed Job
              </h2>
            }
            onClose={onClose}
            closeButtonClassName="text-gray-500 hover:text-black"
            closeIconClassName="h-5 w-5"
            className="!px-0 !pt-0"
          />
          <div className="mb-4 hidden items-center justify-between md:flex">
            <h2 className="text-Medium-Title-Large text-neutral-20">
              Review and Release Payment for Completed Job
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-500 hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Talent Details */}
          <div className="mb-4 rounded-xl border border-gray-100 bg-neutral-98 p-4">
            <h3 className="mb-2 text-Semi-bold-Title-Medium text-neutral-20">
              Talent Details
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm text-gray-800">
              <div>
                <p className="text-neutral-40">Name</p>
                <p className="text-Medium-Title-Medium text-neutral-30">
                  {talent.name}
                </p>
              </div>
              <div>
                <p className="text-neutral-40">Role</p>
                <p className="text-Medium-Title-Medium text-neutral-30">
                  {talent.role}
                </p>
              </div>
              <div>
                <p className="text-neutral-40">Bank</p>
                <p className="text-Medium-Title-Medium text-neutral-30">
                  {talent.bank}
                </p>
              </div>
              <div>
                <p className="flex items-center text-neutral-40">
                  Account Number{" "}
                  <Button
                    onClick={() =>
                      navigator.clipboard.write(talent.accountNumber)
                    }
                    size="sm"
                    variant="ghost"
                    className="ml-4 text-primary-40"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </p>
                <p className="cursor-pointer text-Medium-Title-Medium text-secondary-40">
                  {talent.accountNumber}
                </p>
              </div>
            </div>
          </div>

          {/* Job Details */}
          <div className="mb-4 rounded-xl bg-neutral-98 p-4">
            <h3 className="mb-4 border-b border-b-neutral-90 pb-2 text-Semi-bold-Title-Medium text-neutral-20">
              Job Details
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm text-gray-800">
              <div>
                <p className="text-neutral-40">Job Title</p>
                <p className="text-Medium-Title-Medium text-neutral-30">
                  {job.title}
                </p>
              </div>
              <div>
                <p className="text-neutral-40">Employer</p>
                <p className="text-Medium-Title-Medium text-neutral-30">
                  {job.employer}
                </p>
              </div>
              <div>
                <p className="text-neutral-40">Salary</p>
                <p className="text-Medium-Title-Medium text-neutral-30">
                  {job.salary}
                </p>
              </div>
              <div>
                <p className="font-medium">Completion Date</p>
                <p className="text-Medium-Title-Medium text-neutral-30">
                  {job.completionDate}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-md bg-secondary-95 p-4">
              <p className="text-Semi-bold-Title-Medium text-neutral-40">
                Job Description
              </p>
              <p className="text-neutral-40">{job.description}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="rounded-xl border border-secondary-95 bg-secondary-98 p-4">
            <p className="mb-4 text-Semi-bold-Title-Medium text-neutral-20">
              Actions
            </p>
            <div className="mb-8 space-y-1">
              <h5 className="text-neutral-40 text-Semi-bold-Title-Medium">Payment sent manually?</h5>
              <p className="text-sm text-gray-500">
                Confirm only after you&apos;ve manually credited the
                talent&apos;s account.
              </p>
            </div>

            <div className="flex justify-between gap-12">
              <Button variant="outline" className="!rounded-full" onClick={onClose}>
                Cancel
              </Button>
              <Button
                className="!rounded-full"
                onClick={onConfirm}
              >
                ✓ Mark as Paid
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
