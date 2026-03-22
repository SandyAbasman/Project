/* eslint-disable react/prop-types */
import { CheckCircle2 } from "lucide-react";
import Button from "../../../components/Button";

const SubmitForApprovalOverlay = ({ onClose }) => (
  <div className="fixed inset-0 z-50 flex h-screen w-full items-center justify-center overflow-y-auto bg-[#93939380]/40 p-4 backdrop-blur-sm md:pl-20">
    <div
      className="flex w-full max-w-lg flex-col items-center gap-6 rounded-3xl bg-white p-6 shadow-lg md:max-w-xl md:p-10"
      role="dialog"
      aria-labelledby="job-submit-success-title"
      aria-modal="true"
    >
      <div className="flex w-full flex-col items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-98">
          <CheckCircle2
            className="h-10 w-10 text-primary-40"
            strokeWidth={1.75}
            aria-hidden
          />
        </span>
        <h2
          id="job-submit-success-title"
          className="text-center text-2xl font-medium text-primary-10"
        >
          Job submitted successfully
        </h2>
        <p className="text-center text-Regular-Body-Large text-neutral-40">
          Your job post has been sent out for review. Your job post will be
          live once it has been approved.
        </p>
      </div>
      <div className="w-full rounded-xl bg-secondary-95 p-4">
        <p className="text-center text-base font-medium text-secondary-20">
          Please note: payment will be required before a talent is assigned
          to your job.
        </p>
      </div>
      <div className="flex w-full flex-col">
        <Button
          type="button"
          variant="primary"
          className="w-full"
          onClick={onClose}
        >
          Close
        </Button>
      </div>
    </div>
  </div>
);

export default SubmitForApprovalOverlay;
