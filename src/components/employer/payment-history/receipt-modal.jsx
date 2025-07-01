"use client"

import { Modal } from "./modal"
import { Button } from "./button"
import { Badge } from "./badge"



export function ReceiptModal({ isOpen, onClose, payment }) {
    if (!payment) return null

    const formatAmount = (amount) => {
        return amount.toLocaleString()
    }

    const handleDownloadReceipt = () => {
        // Simulate receipt download
        console.log("Downloading receipt for:", payment.transactionId)
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Transaction Details">
            <div className="space-y-6">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-Bold-Body-Large text-neutral-40">Transaction ID</p>
                        <p className="text-Medium-Body-Large text-primary-40">{payment.transactionId}</p>
                    </div>
                    <div className="text-right text-neutral-40">
                        <p className="text-Semi-bold-Body-Large">Date</p>
                        <p className="text-Medium-Body-Large">
                            {payment.date.split(",")[0]} {payment.date.split(",")[1]?.trim().split(" ")[1]}
                        </p>
                    </div>
                </div>

                <div>
                    <p className="text-Bold-Body-Large text-neutral-40 mb-1">Description</p>
                    <p className="text-neutral-40 text-Medium-Body-Large break-words">{payment.description}</p>
                </div>

                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-Bold-Body-Large text-neutral-40">Amount</p>
                        <p className="text-Semi-bold-Body-Large text-neutral-20 mt-1">N{formatAmount(payment.amount)}</p>
                    </div>
                    <div className="">
                        <p className="text-Semi-bold-Body-Large text-neutral-40 mb-1 text-right">Status</p>
                        <Badge variant={payment.status === "Paid" ? "paid" : "pending"}>{payment.status}</Badge>
                    </div>
                </div>

                {payment.status === "Paid" && (
                    <Button onClick={handleDownloadReceipt} className="w-full bg-primary-40 hover:bg-primary-30 text-white !rounded-full !mt-8">
                        Download Receipt
                    </Button>
                )}
            </div>
        </Modal>
    )
}
