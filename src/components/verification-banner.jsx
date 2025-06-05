import { useState } from "react";
import { Check, TriangleAlert } from "lucide-react";
import { VerifyIdentityModal } from "./verification-modal";

export const VerificationBanner = () => {
    const [isVerified, setIsVerified] = useState(false);
    const [showVerificationModal, setShowVerificationModal] = useState(false);
    return (
        <>
            <div className={`w-full flex items-center justify-between px-2 py-3 rounded-md border ${isVerified ? "border-[#008000] !bg-success-90" : "border-red-600 bg-red-50"}`}>
                <div className="flex gap-2 items-center">
                    <div className={`${isVerified ? "bg-[#008000]" : "bg-red-600"}  size-12 rounded-full grid place-items-center p-2`}>
                        {isVerified ? (
                            <Check className="text-white h-6 w-6" />
                        ) : (
                            <TriangleAlert className="text-white h-6 w-6" />
                        )}
                    </div>
                    {isVerified ? (<p className="text-[#008000]">Your account has been verified successfully!</p>) : (
                        <p className="text-red-600">You are yet to verify your account!</p>
                    )}
                </div>
                {!isVerified && (
                    <button onClick={() => setShowVerificationModal(true)} className="text-white bg-[#008000] px-2 py-3 text-center rounded-md">Click to verify</button>
                )
                }
            </div>
            {showVerificationModal && <VerifyIdentityModal setShowVerificationModal={setShowVerificationModal} setIsVerified={setIsVerified} />}

        </>
    )
}