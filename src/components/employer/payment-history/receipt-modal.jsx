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
                        <p className="text-sm text-gray-600">Transaction ID</p>
                        <p className="font-medium text-green-600">{payment.transactionId}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-600">Date</p>
                        <p className="font-medium">
                            {payment.date.split(",")[0]} {payment.date.split(",")[1]?.trim().split(" ")[1]}
                        </p>
                    </div>
                </div>

                <div>
                    <p className="text-sm text-gray-600 mb-1">Description</p>
                    <p className="text-gray-900">{payment.description}</p>
                </div>

                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-sm text-gray-600">Amount</p>
                        <p className="text-xl font-semibold">N{formatAmount(payment.amount)}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-600">Status</p>
                        <Badge variant={payment.status === "Paid" ? "paid" : "pending"}>{payment.status}</Badge>
                    </div>
                </div>

                {payment.status === "Paid" && (
                    <Button onClick={handleDownloadReceipt} className="w-full bg-green-600 hover:bg-green-700 text-white">
                        Download Receipt
                    </Button>
                )}
            </div>
        </Modal>
    )
}
