
import { useState } from "react"
import { Button } from "./button"
import { Badge } from "./badge"
import { Dropdown, DropdownItem } from "./dropdown"
import { ReceiptModal } from "./receipt-modal"
import { PaymentModal } from "./payment-modal"
import { formatDate } from "../../../utils/date-formatter"

const initialPayments = [
    {
        id: "1",
        date: "May 21, 2025",
        job: "Residential Housing Development",
        amount: 100000,
        status: "Paid",
        transactionId: "TXN001",
        description: "Resource Request",
    },
    {
        id: "2",
        date: "May 22, 2025",
        job: "Residential Housing Development",
        amount: 250000,
        status: "Pending",
        transactionId: "TXN002",
        description: "Resource Request",
    },
    {
        id: "3",
        date: "May 23, 2025",
        job: "Residential Housing Development",
        amount: 500000,
        status: "Paid",
        transactionId: "TXN003",
        description: "Resource Request",
    },
    {
        id: "4",
        date: "May 24, 2025",
        job: "Residential Housing Development",
        amount: 150000,
        status: "Paid",
        transactionId: "TXN004",
        description: "Resource Request",
    },
]

export default function PaymentsTable({ paymentHistoryData }) {
    const [payments, setPayments] = useState(initialPayments)
    const [sortBy, setSortBy] = useState("date")
    const [sortOrder, setSortOrder] = useState("desc")
    const [selectedPayment, setSelectedPayment] = useState(null)
    const [showReceiptModal, setShowReceiptModal] = useState(false)
    const [showPaymentModal, setShowPaymentModal] = useState(false)
    console.log(paymentHistoryData, "paymentHistoryData")

    const sortedPayments = [...payments].sort((a, b) => {
        if (sortBy === "date") {
            const dateA = new Date(a.date).getTime()
            const dateB = new Date(b.date).getTime()
            return sortOrder === "asc" ? dateA - dateB : dateB - dateA
        } else {
            const statusOrder = { Paid: 1, Pending: 2 }
            const statusA = statusOrder[a.status]
            const statusB = statusOrder[b.status]
            return sortOrder === "asc" ? statusA - statusB : statusB - statusA
        }
    })

    const handleSort = (type) => {
        if (sortBy === type) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc")
        } else {
            setSortBy(type)
            setSortOrder("desc")
        }
    }

    const handleExport = () => {
        const csvContent = [
            ["Date", "Job", "Amount (N)", "Status", "Transaction ID"],
            ...payments.map((payment) => [
                payment.date,
                payment.job,
                payment.amount.toLocaleString(),
                payment.status,
                payment.transactionId,
            ]),
        ]
            .map((row) => row.join(","))
            .join("\n")

        const blob = new Blob([csvContent], { type: "text/csv" })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = "payments.csv"
        a.click()
        window.URL.revokeObjectURL(url)
    }

    // Helper to map paymentHistoryData item to modal shape
    const mapToModalPayment = (payment) => {
        return {
            id: payment.id,
            date: payment.created_at || payment.date || '',
            job: payment.title || payment.job || '',
            amount: payment.salary || payment.amount || 0,
            status: payment.payment_complete === true || payment.status === 'Paid' ? 'Paid' : 'Pending',
            transactionId: payment.transaction_id || payment.transactionId || '',
            description: payment.description || payment.job || '',
        }
    }

    const handleViewReceipt = (payment) => {
        // Find the payment in paymentHistoryData by id and map it
        const found = paymentHistoryData?.find((p) => p.id === payment.id)
        setSelectedPayment(mapToModalPayment(found || payment))
        setShowReceiptModal(true)
    }

    const handlePayNow = (payment) => {
        // Find the payment in paymentHistoryData by id and map it
        const found = paymentHistoryData?.find((p) => p.id === payment.id)
        setSelectedPayment(mapToModalPayment(found || payment))
        setShowPaymentModal(true)
    }

    const handlePaymentSuccess = (paymentId) => {
        setPayments((prev) => prev.map((p) => (p.id === paymentId ? { ...p, status: "Paid" } : p)))
    }

    const formatAmount = (amount) => {
        return amount.toLocaleString()
    }

    return (
        <div className="w-full mx-auto p-6 bg-white rounded-md">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-Medium-Title-Medium text-neutral-20">All Past Payments & Fees</h1>
                <div className="flex items-center gap-4">
                    <Dropdown
                        trigger={
                            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                                Date
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </Button>
                        }
                    >
                        <DropdownItem onClick={() => handleSort("date")}>
                            Sort by Date {sortBy === "date" && (sortOrder === "asc" ? "↑" : "↓")}
                        </DropdownItem>
                    </Dropdown>

                    <Dropdown
                        trigger={
                            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                                Status
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </Button>
                        }
                    >
                        <DropdownItem onClick={() => handleSort("status")}>
                            Sort by Status {sortBy === "status" && (sortOrder === "asc" ? "↑" : "↓")}
                        </DropdownItem>
                    </Dropdown>

                    <Button onClick={handleExport} className="flex items-center gap-2">                       
                        Export
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-primary-98 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Date</th>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Job</th>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Amount (N)</th>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Status</th>
                                <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium tracking-wider text-neutral-40">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {paymentHistoryData?.map((payment) => (
                                <tr key={payment.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm text-neutral-50">{formatDate(payment.created_at)}</td>
                                    <td className="px-6 py-4 text-sm text-neutral-40">{payment.title}</td>
                                    <td className="px-6 py-4 text-sm text-neutral-40">{formatAmount(payment.salary)}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={payment.payment_complete === true ? "paid" : "pending"}>{payment.payment_complete === true ? "Paid" : "Pending"}</Badge>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <Button variant="ghost" size="sm" onClick={() => handleViewReceipt(payment)}>
                                                View
                                            </Button>
                                            {payment.payment_complete === false && (
                                                <Button                                                    
                                                    onClick={() => handlePayNow(payment)}                                                    
                                                >
                                                    Pay Now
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
            <ReceiptModal isOpen={showReceiptModal} onClose={() => setShowReceiptModal(false)} payment={selectedPayment} />

            <PaymentModal
                isOpen={showPaymentModal}
                onClose={() => setShowPaymentModal(false)}
                payment={selectedPayment}
                onPaymentSuccess={handlePaymentSuccess}
            />
        </div>
    )
}
