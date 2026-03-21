import { useState } from "react";
// import { Check, TriangleAlert } from "lucide-react";
import { VerifyIdentityModal } from "./verification-modal";
// import { useNavigate } from "react-router";

export const VerificationButton = ({ status }) => {
  const [isVerified, setIsVerified] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  // const navigate = useNavigate();
  return (
    <>
      <div className="inline-flex shrink-0">
        {!isVerified && (
          <button
            disabled={status === "success"}
            onClick={
              () => setShowVerificationModal(true)

              // navigate("/employee/verifyId")
            }
            className={`whitespace-nowrap rounded-[6.25rem] px-4 py-2 text-center text-Medium-Body-Small text-white sm:px-8 sm:py-[0.7rem] sm:text-base ${status === "success" ? "cursor-not-allowed bg-neutral-80 text-white" : "bg-primary-40"}`}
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
