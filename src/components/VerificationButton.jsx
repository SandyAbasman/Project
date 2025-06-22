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
      <div className={`flex w-full`}>
        {!isVerified && (
          <button
            disabled={status === "success"}
            onClick={
              () => setShowVerificationModal(true)

              // navigate("/employee/verifyId")
            }
            className={` ${status === "success" ? "cursor-not-allowed bg-neutral-80 text-white" : "bg-primary-40"} rounded-[6.25rem] px-[2rem] py-[0.7rem] text-center text-white`}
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
