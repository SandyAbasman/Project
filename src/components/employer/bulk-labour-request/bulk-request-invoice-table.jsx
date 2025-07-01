
import { useState } from "react"
import { Button } from "../payment-history/button" 
import { Badge } from "../payment-history/badge"
import { PaymentModal } from "../payment-history/payment-modal"
import { InvoiceModal } from "./bulk-request-invoice-modal"
import CreateInvoiceModal from "./create-invoice-modal"

const initialPayments = [
    {
        id: "INV0001",
        date: "May 21, 2025",
        job: "Residential Housing Development",
        amount: 100000,
        status: "Paid",
        transactionId: "TXN001",
        description: "Resource Request",
    },
    {
        id: "INV0002",
        date: "May 22, 2025",
        job: "Residential Housing Development",
        amount: 250000,
        status: "Pending",
        transactionId: "TXN002",
        description: "Resource Request",
    },
    {
        id: "INV0003",
        date: "May 23, 2025",
        job: "Residential Housing Development",
        amount: 500000,
        status: "Paid",
        transactionId: "TXN003",
        description: "Resource Request",
    },
    {
        id: "INV0004",
        date: "May 24, 2025",
        job: "Residential Housing Development",
        amount: 150000,
        status: "Paid",
        transactionId: "TXN004",
        description: "Resource Request",
    },
]

export default function BulkRequestInvoiceTable() {
    const [payments, setPayments] = useState(initialPayments)
    const [selectedPayment, setSelectedPayment] = useState(null)
    const [showReceiptModal, setShowReceiptModal] = useState(false)
    const [showPaymentModal, setShowPaymentModal] = useState(false)
    const [showCreateInvoiceModal, setShowCreateInvoiceModal] = useState(false)


    const handleViewReceipt = (payment) => {
        setSelectedPayment(payment)
        setShowReceiptModal(true)
    }

    const handlePayNow = (payment) => {
        setSelectedPayment(payment)
        setShowPaymentModal(true)
    }
    const handlePaymentSuccess = (paymentId) => {
        setPayments((prev) => prev.map((p) => (p.id === paymentId ? { ...p, status: "Paid" } : p)))
    }

    const formatAmount = (amount) => {
        return amount.toLocaleString()
    }

    return (
        <div className="w-full mx-auto p-6 bg-white mt-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">                
                <h1 className="text-Medium-Title-Medium text-neutral-20">Bulk Labor Requests & Invoices</h1>
                <Button size="lg" onClick={() => setShowCreateInvoiceModal(true)} className="text-white !rounded-full">Create New Invoice</Button>            
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-primary-98 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Invoice ID</th>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Sent On</th>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Description</th>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Amount (N)</th>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Status</th>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {payments.map((payment) => (
                                <tr key={payment.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm text-neutral-40">{payment.id}</td>
                                    <td className="px-6 py-4 text-sm text-neutral-40">{payment.date}</td>
                                    <td className="px-6 py-4 text-sm text-neutral-40">{payment.job}</td>
                                    <td className="px-6 py-4 text-sm text-neutral-40">{formatAmount(payment.amount)}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={payment.status === "Paid" ? "paid" : "pending"}>{payment.status}</Badge>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <Button variant="outline" onClick={() => handleViewReceipt(payment)}>
                                                View Invoice
                                            </Button>
                                            {payment.status === "Pending" && (
                                                <Button                                                    
                                                    onClick={() => handlePayNow(payment)}                                                    
                                                >
                                                    Pay Now
                                                </Button>
                                            )}
                                            {payment.status === "Paid" && (
                                                <Button                                                    
                                                    onClick={() => setShowReceiptModal(true)}
                                                    variant="outline"                                                    
                                                >
                                                   Download Receipt
                                                </Button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modals */}
            <InvoiceModal isOpen={showReceiptModal} onPaymentClick={() => setShowPaymentModal(true)} onClose={() => setShowReceiptModal(false)} payment={selectedPayment} />

            <PaymentModal
                isOpen={showPaymentModal}
                onClose={() => setShowPaymentModal(false)}
                payment={selectedPayment}
                onPaymentSuccess={handlePaymentSuccess}
            />
            <CreateInvoiceModal 
                isOpen={showCreateInvoiceModal}
                onClose={() => setShowCreateInvoiceModal(false)}
            />
        </div>
    )
}
