import { useState } from "react";

export const VerifyIdentityModal = ({ setIsVerified, setShowVerificationModal }) => {
    const [idType, setIdType] = useState("");
    const [idNumber, setIdNumber] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ idType, idNumber });
        setIsVerified(true)
        setShowVerificationModal(false)
        setIdNumber("")
        setIdType("")
    };

    return (
        <div onClick={() => setShowVerificationModal(false)} className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-2xl rounded-2xl p-8 shadow-lg space-y-4 overflow-y-scroll scrollbar-hide" style={{ maxHeight: "98vh" }}>
                <div className="flex flex-col items-center text-center space-y-4">
                    <div className="">
                        <svg width="36" height="38" viewBox="0 0 36 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M33 0.5H3C2.20435 0.5 1.44129 0.81607 0.87868 1.37868C0.31607 1.94129 0 2.70435 0 3.5V14.5212C0 31.3231 14.2162 36.8975 17.0625 37.8444C17.6704 38.0511 18.3296 38.0511 18.9375 37.8444C21.7875 36.8975 36 31.3231 36 14.5212V3.5C36 2.70435 35.6839 1.94129 35.1213 1.37868C34.5587 0.81607 33.7957 0.5 33 0.5ZM33 14.5231C33 29.2269 20.5594 34.1394 18 34.9944C15.4631 34.1488 3 29.24 3 14.5231V3.5H33V14.5231ZM9.43875 19.5613C9.15729 19.2798 8.99917 18.898 8.99917 18.5C8.99917 18.102 9.15729 17.7202 9.43875 17.4387C9.72021 17.1573 10.102 16.9992 10.5 16.9992C10.898 16.9992 11.2798 17.1573 11.5613 17.4387L15 20.8775L24.4387 11.4387C24.5781 11.2994 24.7436 11.1888 24.9257 11.1134C25.1077 11.038 25.3029 10.9992 25.5 10.9992C25.6971 10.9992 25.8923 11.038 26.0743 11.1134C26.2564 11.1888 26.4219 11.2994 26.5613 11.4387C26.7006 11.5781 26.8112 11.7436 26.8866 11.9257C26.962 12.1077 27.0008 12.3029 27.0008 12.5C27.0008 12.6971 26.962 12.8923 26.8866 13.0743C26.8112 13.2564 26.7006 13.4219 26.5613 13.5613L16.0613 24.0613C15.9219 24.2007 15.7565 24.3114 15.5744 24.3868C15.3923 24.4623 15.1971 24.5012 15 24.5012C14.8029 24.5012 14.6077 24.4623 14.4256 24.3868C14.2435 24.3114 14.0781 24.2007 13.9387 24.0613L9.43875 19.5613Z" fill="#466804" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-semibold mb-2">Verify Your Identity</h2>
                    <p className="text-gray-600 text-sm mb-8">
                        Before we take you to your dashboard, we need to verify your identity. This helps keep our
                        platform safe and ensures trust between talents and employers. Your information is private and secure.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="">
                    <div className="border rounded-md p-4 space-y-8 mb-8">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Select ID Type</label>
                            <select
                                value={idType}
                                onChange={(e) => setIdType(e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                                required
                            >
                                <option value="">Select ID</option>
                                <option value="nin">NIN</option>
                                <option value="bvn">BVN</option>
                                <option value="voters_card">Voter's Card</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">ID Number</label>
                            <input
                                type="text"
                                value={idNumber}
                                onChange={(e) => setIdNumber(e.target.value)}
                                placeholder="Enter your ID Number"
                                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-8">
                        <button
                            type="submit"
                            className="w-full bg-PrimaryColor hover:bg-PrimaryColor/90 text-white py-2 rounded-full font-medium"
                        >
                            Submit & Continue to Dashboard
                        </button>
                        <button
                            onClick={() => setIsVerified(false)}
                            type="button"
                            className="w-full border border-PrimaryColor text-PrimaryColor py-2 rounded-full font-medium"
                        >
                            Back
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

