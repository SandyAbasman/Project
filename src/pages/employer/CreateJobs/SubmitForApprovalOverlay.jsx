/* eslint-disable react/prop-types */
import Button from "../../../components/Button";

const SubmitForApprovalOverlay = ({ setIsOverlay, jobId, handlePayment }) => (
  <div className="fixed inset-0 z-50 flex h-screen w-full items-center justify-center overflow-y-auto bg-[#93939380]/40 p-4 backdrop-blur-sm md:pl-20">
    <div className="flex w-full flex-col items-start gap-8 rounded-3xl bg-white p-4 md:w-1/2 md:items-center md:p-12">
      <div className="flex w-full flex-col items-center gap-8">
        <img
          src="/images/warning-circle.svg"
          alt="Warning"
          className="h-16 w-16"
        />
        <h2 className="text-center text-2xl font-medium text-primary-10">
          Important Notice Before Posting Your Job
        </h2>
      </div>
      <div className="flex w-full flex-col items-center gap-8">
        <div className="flex w-full flex-col gap-6">
          <div className="rounded-xl bg-accent-95 p-4">
            <p className="text-lg font-medium text-accent-20">
              Once a job is posted, you cannot edit or modify it. Ensure all
              details are correct before submission.
            </p>
          </div>
          <div className="rounded-xl bg-secondary-95 p-4">
            <p className="text-lg font-medium text-secondary-20">
              Payment is required before your job goes live. Your funded account
              will be used to pay employees after they complete their tasks.
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4">
          <Button type="button" onClick={() => handlePayment(jobId)}>
            Proceed to Payment
          </Button>
          <Button
            type="button"
            onClick={() => setIsOverlay(false)}
            className="flex items-center justify-center gap-2 border border-primary-40 bg-white text-primary-40 hover:bg-primary-50"
          >
            Go Back & Edit Job Details
          </Button>
        </div>
      </div>
    </div>
  </div>
);

export default SubmitForApprovalOverlay;
