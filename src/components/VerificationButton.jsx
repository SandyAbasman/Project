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
            className={`whitespace-nowrap rounded-[6.25rem] !px-3 !py-1.5 text-center !text-xs text-white md:!px-[0.7rem] md:!py-[0.4rem] md:!text-base ${status === "success" ? "cursor-not-allowed bg-neutral-80 text-white" : "bg-primary-40"}`}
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
