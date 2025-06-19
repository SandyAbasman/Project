import { useState } from "react";
// import { Check, TriangleAlert } from "lucide-react";
import { VerifyIdentityModal } from "./verification-modal";
// import { useNavigate } from "react-router";

export const VerificationButton = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  // const navigate = useNavigate();
  return (
    <>
      <div className={`flex w-full`}>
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
