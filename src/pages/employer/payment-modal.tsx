import React from "react"
import { X } from "lucide-react";

const PaymentModal = ({ payment, onClose, onApprove }) => {
    return (
        <>
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40"
                onClick={onClose}
            ></div>

            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 lg:pl-[12rem]">
                <div className="bg-primary-20 rounded-xl p-6 w-full lg:w-[600px]">
                    <div className="flex items-start justify-between w-full border-b border-b-[#B3B3B3] mb-6">
                        <h1 className="text-Semi-bold-Title-Medium md:text-Semi-bold-Headline-Small text-primary-100 mb-4">Review Payment Request</h1>
                        <button onClick={onClose}>
                            <X className="text-primary-100" />
                        </button>
                    </div>

                    <div className="mb-6">
                        <p className="text-Regular-Body-Small md:text-Regular-Body-Large mb-1 text-neutral-90">
                            <span className="text-neutral-98">Employee:</span> {payment?.employee}
                        </p>
                        <p className="text-Regular-Body-Small md:text-Regular-Body-Large mb-1 text-neutral-90">
                            <span className="text-neutral-98">Job Title:</span> {payment?.jobTitle}
                        </p>
                        <p className="text-Regular-Body-Small md:text-Regular-Body-Large mb-1 text-neutral-90">
                            <span className="text-neutral-98">Status:</span>{" "}
                            <span className={payment?.status === "Ongoing" ? "text-accent-70" : "text-success-50"}>
                                {payment?.status}
                            </span>
                        </p>
                        <p className="text-Regular-Body-Small md:text-Regular-Body-Large text-neutral-90">
                            <span className="text-neutral-98">Payment:</span> {payment?.payment}
                        </p>
                    </div>
                    <div className="mb-6">
                        <h3 className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100">Approval Notes</h3>
                        <textarea name="approval-notes" id="approval-notes" rows={4} className="w-full rounded-lg bg-transparent border border-primary-70"></textarea>
                    </div>

                    <div className="flex flex-col md:flex-row md:justify-between gap-4">
                        <button
                            className="bg-primary-100 text-primary-40 py-2 px-6 rounded-full text-Medium-Body-Small border border-primary-40 flex-1 order-2 md:order-none"
                            onClick={onClose}
                        >
                            Reject Request
                        </button>
                        <button
                            className="bg-primary-40 text-Medium-Body-Small text-primary-100 py-2 px-6 rounded-full flex-1"
                            onClick={onApprove}
                        >
                            Approve & Release Payment
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PaymentModal;