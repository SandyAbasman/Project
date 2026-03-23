"use client"

import { Modal } from "./modal"
import { formatDate } from "../../../utils/date-formatter"



export function ReceiptModal({ isOpen, onClose, payment }) {
    if (!payment) return null

    const formatAmount = (amount) => {
        return amount.toLocaleString()
    }

    const shortDate = (value) => {
        if (!value) return ""
        const date = new Date(value)
        if (Number.isNaN(date.getTime())) return formatDate(value)
        return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    }

    const handleDownloadReceipt = () => {
        // Simulate receipt download
        console.log("Downloading receipt for:", payment.id)
    }

    return (
        <Modal
            size="3xl"
            isOpen={isOpen}
            onClose={onClose}
            centerOnMobile
            panelClassName="bg-white !rounded-[24px] sm:!max-w-3xl"
            contentClassName="bg-white px-6 py-6"
        >
            <div className="flex flex-col gap-8">
                <div className="flex items-center justify-between border-b border-[#B3B3B3] pb-6">
                    <h3 className="text-Semi-bold-Headline-Small leading-8 text-neutral-10">
                        Transaction Details
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex size-6 items-center justify-center text-neutral-20 hover:text-neutral-30"
                        aria-label="Close"
                    >
                        <svg
                            className="size-6"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M6 6L18 18M18 6L6 18"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>

                {/* Figma 5008:11978 — mobile details block width */}
                <div className="flex w-full max-w-[349px] flex-col gap-6 sm:max-w-full">
                    <div className="flex items-center justify-between text-Regular-Body-Large tracking-[0.5px]">
                        <div className="flex w-[220px] max-w-[220px] flex-col items-start gap-1">
                            <p className="text-Bold-Body-Large text-neutral-40">Transaction ID</p>
                            <p
                                className="w-full break-all text-Medium-Body-Large text-primary-40 sm:truncate sm:whitespace-nowrap sm:break-normal"
                                title={payment.transactionId || payment.id}
                            >
                                {payment.transactionId || payment.id}
                            </p>
                        </div>
                        <div className="flex w-[117px] flex-col items-end gap-1 text-right text-neutral-40">
                            <p className="text-Semi-bold-Body-Large">Date</p>
                            <p className="text-Medium-Body-Large">{shortDate(payment.date)}</p>
                        </div>
                    </div>

                    <div className="flex w-[166px] flex-col items-start gap-1 text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                        <p className="text-Bold-Body-Large">Job Title</p>
                        <p className="text-Medium-Body-Large break-words">{payment.job || payment.description}</p>
                    </div>

                    <div className="flex items-end justify-between gap-3">
                        <div className="flex min-w-0 max-w-[166px] flex-col items-start gap-1 text-Regular-Body-Large tracking-[0.5px]">
                            <p className="text-Bold-Body-Large text-neutral-40">Amount</p>
                            <p className="text-Semi-bold-Body-Large text-neutral-20">N{formatAmount(payment.amount)}</p>
                        </div>
                        <div className="flex min-w-0 shrink-0 flex-col items-end gap-1">
                            <p className="text-right text-Bold-Body-Large tracking-[0.5px] text-neutral-40">Status</p>
                            {payment.status === "Paid" ? (
                                <span className="inline-flex w-[3.875rem] shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] bg-[#F5FCF7] p-1 text-Medium-Body-Large tracking-[0.5px] text-primary-40">
                                    {payment.status}
                                </span>
                            ) : (
                                <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent-95 p-1">
                                    <span className="flex h-[23px] w-[70px] shrink-0 items-center justify-center text-Medium-Body-Large leading-6 tracking-[0.5px] text-accent-20">
                                        {payment.status}
                                    </span>
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {payment.status === "Paid" && (
                    <button
                        type="button"
                        onClick={handleDownloadReceipt}
                        className="flex w-full max-w-[355px] self-center items-center justify-center gap-2.5 rounded-[100px] bg-primary-40 px-6 py-3 text-Medium-Body-Large tracking-[0.5px] text-white hover:bg-primary-50 sm:max-w-none"
                    >
                        Download Receipt
                    </button>
                )}
            </div>
        </Modal>
    )
}
