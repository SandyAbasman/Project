import { Check, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { HiredModal } from "./hired-modal";

function AcceptJobBanner({ applicationData }) {
  const [isVerified] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  console.log(` applicationData : ${applicationData}`);

  return (
    <>
      <div
        className={`flex w-full items-center justify-between rounded-md border px-4 py-3 ${isVerified ? "border-[#008000] !bg-success-90" : "border-yellow-200 bg-yellow-100/50"}`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`${isVerified ? "bg-[#008000]" : "bg-yellow-400"} grid size-12 place-items-center rounded-full p-2`}
          >
            {isVerified ? (
              <Check className="h-6 w-6 text-white" />
            ) : (
              <TriangleAlert className="h-6 w-6 text-white" />
            )}
          </div>
          {isVerified ? (
            <p className="text-[#008000]">
              Your account has been verified successfully!
            </p>
          ) : (
            <p className="text-yellow-600">{`You've been hired for a Job.`}</p>
          )}
        </div>
        {!isVerified && (
          <button
            onClick={() => setShowVerificationModal(true)}
            className="rounded-md px-2 py-3 text-center text-Regular-Body-Medium text-success-50 underline"
          >
            Click to Accept
          </button>
        )}
      </div>
      {showVerificationModal && (
        <HiredModal
          application={applicationData}
          closeModal={() => setShowVerificationModal(false)}
        />
      )}
    </>
  );
}

export default AcceptJobBanner;
