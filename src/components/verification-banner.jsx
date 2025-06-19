import { useState } from "react";
import { Check, TriangleAlert } from "lucide-react";
import { VerifyIdentityModal } from "./verification-modal";
// import { VerifyIdentityModal } from "./verification-modal";
// import { useNavigate } from "react-router";

export const VerificationBanner = ({ status }) => {
  const [isVerified, setIsVerified] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  // const navigate = useNavigate();
  return (
    <>
      <div
        className={`flex w-full items-center justify-between rounded-md border px-4 py-3 ${status === "success" ? "border-[#008000] !bg-success-90" : "border-error-80 bg-red-50"}`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`${status === "success" ? "bg-[#008000]" : "bg-error-70"} grid size-12 place-items-center rounded-full p-2`}
          >
            {isVerified ? (
              <Check className="h-6 w-6 text-white" />
            ) : (
              <TriangleAlert className="h-6 w-6 text-white" />
            )}
          </div>
          {status === "success" ? (
            <p className="text-[#008000]">
              Your account has been verified successfully!
            </p>
          ) : status === "failed" ? (
            <p className="text-error-50">
              We couldn’t verify your account. Please try again!
            </p>
          ) : (
            <p className="text-error-50">You are yet to verify your account!</p>
          )}
        </div>
        {!isVerified && (
          <button
            onClick={
              () => setShowVerificationModal(true)

              // navigate("/employee/verifyId")
            }
            className="rounded-[6.25rem] bg-primary-40 px-[2rem] py-[0.7rem] text-center text-white"
          >
            Verify Now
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
