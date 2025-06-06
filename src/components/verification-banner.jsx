import { useState } from "react";
import { Check, TriangleAlert } from "lucide-react";
import { VerifyIdentityModal } from "./verification-modal";

export const VerificationBanner = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  return (
    <>
      <div
        className={`flex w-full items-center justify-between rounded-md border px-4 py-3 ${isVerified ? "border-[#008000] !bg-success-90" : "border-error-80 bg-red-50"}`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`${isVerified ? "bg-[#008000]" : "bg-error-70"} grid size-12 place-items-center rounded-full p-2`}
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
            <p className="text-error-50">You are yet to verify your account!</p>
          )}
        </div>
        {!isVerified && (
          <button
            onClick={() => setShowVerificationModal(true)}
            className="rounded-md px-2 py-3 text-center text-success-50 underline"
          >
            Click to verify
          </button>
        )}
      </div>
      {showVerificationModal && (
        <VerifyIdentityModal
          setShowVerificationModal={setShowVerificationModal}
          setIsVerified={setIsVerified}
        />
      )}
    </>
  );
};
