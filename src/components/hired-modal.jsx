import { Bell, X } from "lucide-react";

export const HiredModal = ({ closeModal, setShowModal }) => {




    return (
        <div onClick={() => setShowModal(false)} className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-lg space-y-4">
                <div className="bg-PrimaryColor flex justify-between p-4 rounded-tr-2xl rounded-tl-2xl items-center">
                    <div className="flex items-center gap-2">
                        <Bell className="text-success-100" />
                        <p className="text-Regular-Title-Large text-neutral-100">You&apos;ve been hired</p>
                    </div>
                    <button onClick={() => { closeModal(true); setShowModal(false) }} className="text-success-100"><X /></button>
                </div>
                <div className="flex flex-col p-4 space-y-6 mt-8">

                    <h2 className="flex gap-2">
                        <img src="/images/gratulations.svg" alt="congratulations-icon" />
                        <span className="text-Regular-Title-Large text-neutral-40">Congratulations,</span>
                        <span className="text-neutral-20 text-Semi-bold-Title-Large">John!</span>
                    </h2>
                    <div className="space-y-2 text-Regular-Body-Large text-neutral-40">
                        <p className="">You've been selected for the job <span className="text-Medium-Body-Large text-neutral-20">"Construction Manager"</span> by ABC Builders.</p>
                        <p>Please review the job details and confirm your availability.</p>
                    </div>
                    <div className="space-y-2 text-Regular-Body-Large text-neutral-40">
                        <p className="flex gap-2 items-center">Start Date:<span className="text-Medium-Body-Large text-neutral-20">May 10, 2025</span></p>
                        <p className="flex gap-2 items-center">Location:<span className="text-Medium-Body-Large text-neutral-20">Lekki, Lagos</span></p>

                    </div>
                    <p className="text-Regular-Body-Large text-neutral-40">Tap Accept to confirm or Reject if you're unavailable.</p>
                    <div className="flex items-center justify-between">
                        <button onClick={() => { closeModal(true); setShowModal(false) }} className="rounded-full px-4 py-3 w-2/5 text-success-100 bg-PrimaryColor">Accept</button>
                        <button onClick={() => setShowModal(false)} className="rounded-full px-4 py-3 w-2/5 text-success-100 bg-red-600">Reject</button>
                    </div>
                </div>

            </div>
        </div>
    );
};

