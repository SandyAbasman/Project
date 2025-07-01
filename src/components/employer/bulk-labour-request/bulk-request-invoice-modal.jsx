"use client"

import { Modal } from "../payment-history/modal"
import { Button } from "../payment-history/button"
import { Badge } from "../payment-history/badge" 



export function InvoiceModal({ isOpen, onClose, payment, onPaymentClick }) {
    if (!payment) return null

    const formatAmount = (amount) => {
        return amount.toLocaleString()
    }

    const handleDownloadInvoice = () => {
        // Simulate invoice download
        console.log("Downloading receipt for:", payment.transactionId)
    }
    const handleProcessPayment = () => {
        // Simulate payment processing
        setTimeout(() => {
            onPaymentClick()
            onClose()
        }, 1000)
    }
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Invoice Details">
            <div className="space-y-6">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-Bold-Body-Large text-neutral-40">Invoice ID</p>
                        <p className="text-Medium-Body-Large text-primary-40">{payment.transactionId}</p>
                    </div>
                    <div className="text-right text-neutral-40">
                        <p className="text-Semi-bold-Body-Large">Sent On</p>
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
                <div className="space-y-1 !mt-10">
                    {payment.status === "Paid" ? (
                        <Button variant="outline" onClick={handleDownloadInvoice} className="w-full !border border-primary-40 !rounded-full">
                            Download Invoice
                        </Button>
                    ) : (
                        <Button onClick={handleProcessPayment} className="w-full !rounded-full">
                            Pay now
                        </Button>
                    )}

                    <Button variant="outline" onClick={handleDownloadInvoice} className="w-full !border border-primary-40 !rounded-full !mt-8">
                        Download Receipt
                    </Button>
                </div>


            </div>
        </Modal>
    )
}
