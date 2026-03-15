
import { useState, useEffect } from "react"
import { Button } from "./button"
import { Badge } from "./badge"
import { Dropdown, DropdownItem } from "./dropdown"
import { ReceiptModal } from "./receipt-modal"
import { PaymentModal } from "./payment-modal"
import { useGetUserJobsMutation } from '../../../redux/employerSlice'

export default function PaymentsTable() {
    // Filter and sort state
    const [sortBy, setSortBy] = useState("date")
    const [sortOrder, setSortOrder] = useState("desc")
    const [status, setStatus] = useState("")
    const [dateStart, setDateStart] = useState("")
    const [dateEnd, setDateEnd] = useState("")
    const [selectedPayment, setSelectedPayment] = useState(null)
    const [showReceiptModal, setShowReceiptModal] = useState(false)
    const [showPaymentModal, setShowPaymentModal] = useState(false)
    const [paid, setPaid] = useState(false)
    const [page, setPage] = useState(0)

    const [getUserJobs, { data: paymentHistoryRaw, isLoading }] = useGetUserJobsMutation()

    // Fetch data on mount and when filters change
    useEffect(() => {
        getUserJobs({
            page,
            paid: paid,
            status: status || undefined,
            date_start: dateStart ? new Date(dateStart).toISOString() : undefined,
            date_end: dateEnd ? new Date(dateEnd).toISOString() : undefined,
        })
    }, [status, dateStart, dateEnd, page, getUserJobs, paid])

    useEffect(() => {
        setPage(0)
    }, [status, dateStart, dateEnd, paid])

    const paymentHistoryData = Array.isArray(paymentHistoryRaw)
        ? paymentHistoryRaw
        : Array.isArray(paymentHistoryRaw?.results)
            ? paymentHistoryRaw.results
            : paymentHistoryRaw?.data ?? []
    const totalCount = paymentHistoryRaw?.count ?? paymentHistoryRaw?.total ?? paymentHistoryData.length
    const pageSize = 10
    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize))
    const showPagination = paymentHistoryData.length > 0

    const handleSort = (type) => {
        if (sortBy === type) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc")
        } else {
            setSortBy(type)
            setSortOrder("desc")
        }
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
        const found = paymentHistoryData?.find((p) => p.id === payment.id)
        setSelectedPayment(mapToModalPayment(found || payment))
        setShowReceiptModal(true)
    }

    const handlePayNow = (payment) => {
        const found = paymentHistoryData?.find((p) => p.id === payment.id)
        setSelectedPayment(mapToModalPayment(found || payment))
        setShowPaymentModal(true)
    }

    const handlePaymentSuccess = () => {
        getUserJobs({
            page,
            paid: paid,
            status: status || undefined,
            date_start: dateStart ? new Date(dateStart).toISOString() : undefined,
            date_end: dateEnd ? new Date(dateEnd).toISOString() : undefined,
        })
    }

    const formatAmount = (amount) => {
        return amount.toLocaleString()
    }

    // Format ISO date to 'MMM DD, YYYY'
    const formatDate = (dateString) => {
        if (!dateString) return ''
        const date = new Date(dateString)
        if (isNaN(date)) return dateString
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
        })
    }

    // Sort payments client-side after fetching
    const sortedPayments = paymentHistoryData?.slice()?.sort((a, b) => {
        if (sortBy === "date") {
            const dateA = new Date(a.created_at).getTime()
            const dateB = new Date(b.created_at).getTime()
            return sortOrder === "asc" ? dateA - dateB : dateB - dateA
        } else {
            const statusOrder = { Paid: 1, Pending: 2 }
            const statusA = statusOrder[a.payment_complete === true ? 'Paid' : 'Pending']
            const statusB = statusOrder[b.payment_complete === true ? 'Paid' : 'Pending']
            return sortOrder === "asc" ? statusA - statusB : statusB - statusA
        }
    }) || []

    const handleExport = () => {
        const csvContent = [
            ["Date", "Job", "Amount (N)", "Status", "Transaction ID"],
            ...sortedPayments.map((payment) => [
                formatDate(payment.created_at),
                payment.title,
                formatAmount(payment.salary),
                payment.payment_complete === true ? "Paid" : "Pending",
                payment.transaction_id,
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

    return (
        <div className="w-full mx-auto p-4 md:p-6 bg-white rounded-md">
            {/* Mobile: All Past Payments & Fees per Figma 5008:11258 – Date, Amount (N), Action */}
            <div className="md:hidden">
                <div className="flex items-center justify-between pb-4 pt-2">
                    <h1 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">All Past Payments & Fees</h1>
                    <button
                        type="button"
                        onClick={handleExport}
                        className="flex h-[42px] items-center justify-between rounded-lg border border-neutral-90 bg-white px-2.5 py-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-30"
                    >
                        Export
                    </button>
                </div>
                {isLoading ? (
                    <div className="rounded-2xl border border-neutral-90 bg-white py-12 text-center text-Regular-Body-Large text-neutral-40">Loading…</div>
                ) : (
                    <div className="flex flex-col gap-2 rounded-2xl bg-white">
                        <div className="flex items-center justify-between rounded-t-2xl bg-primary-98 py-2">
                            <div className="min-w-[84px] px-2.5 py-2.5">
                                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Date</span>
                            </div>
                            <div className="min-w-[82px] px-2.5 py-2.5">
                                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Amount (N)</span>
                            </div>
                            <div className="min-w-[91px] px-2.5 py-2.5">
                                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Action</span>
                            </div>
                        </div>
                        {sortedPayments.length === 0 ? (
                            <div className="border-b border-neutral-90 py-8 text-center text-Regular-Body-Large text-neutral-40">No payments yet.</div>
                        ) : (
                            sortedPayments.map((payment) => (
                                <div
                                    key={payment.id}
                                    className="flex items-center justify-between border-b border-neutral-90 py-2"
                                >
                                    <div className="min-w-[84px] px-2.5 py-2.5">
                                        <span className="text-Medium-Body-Large tracking-[0.5px] text-neutral-50">{formatDate(payment.created_at)}</span>
                                    </div>
                                    <div className="min-w-[82px] px-2.5 py-2.5">
                                        <span className="text-sm text-Medium-Body-Large text-neutral-40">{formatAmount(payment.salary)}</span>
                                    </div>
                                    <div className="flex min-w-[91px] flex-col items-start gap-2 py-2.5">
                                        <button
                                            type="button"
                                            onClick={() => handleViewReceipt(payment)}
                                            className="w-full rounded-lg border border-neutral-95 bg-white px-2.5 py-2.5 text-center text-Medium-Body-Large tracking-[0.5px] text-neutral-20 hover:bg-neutral-98"
                                        >
                                            View
                                        </button>
                                        {payment.payment_complete === false && (
                                            <button
                                                type="button"
                                                onClick={() => handlePayNow(payment)}
                                                className="w-full rounded-lg border border-neutral-95 bg-primary-40 px-2.5 py-2.5 text-center text-Medium-Body-Large tracking-[0.5px] text-white hover:bg-primary-50"
                                            >
                                                Pay Now
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Desktop: full table with filters */}
            <div className="hidden md:block">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-Medium-Title-Medium text-neutral-20">All Past Payments & Fees</h1>
                <div className="flex items-center gap-4">
                    {/* Date sort dropdown */}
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
                        <DropdownItem onClick={() => handleSort("date")}>Sort by Date {sortBy === "date" && (sortOrder === "asc" ? "↑" : "↓")}</DropdownItem>
                    </Dropdown>

                    {/* Status filter dropdown */}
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
                        <DropdownItem onClick={() => setStatus("")}>All Statuses</DropdownItem>
                        <DropdownItem onClick={() => setStatus("completed")}>Completed</DropdownItem>
                        <DropdownItem onClick={() => setStatus("∫")}>Active</DropdownItem>
                        <DropdownItem onClick={() => setPaid(true)}>Paid</DropdownItem>
                        <DropdownItem onClick={() => setPaid(false)}>Pending</DropdownItem>
                        {/* Add more statuses as needed */}
                    </Dropdown>

                    {/* Date range pickers */}
                    <input
                        type="date"
                        value={dateStart}
                        onChange={e => setDateStart(e.target.value)}
                        className="border rounded px-3 py-2"
                        placeholder="Start Date"
                    />
                    <input
                        type="date"
                        value={dateEnd}
                        onChange={e => setDateEnd(e.target.value)}
                        className="border rounded px-3 py-2"
                        placeholder="End Date"
                    />

                    <Button onClick={handleExport} className="flex items-center gap-2">
                        Export
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg border border-gray-200">
                <div className="overflow-x-auto">
                    {isLoading ? (
                        <div className="p-8 text-center">Loading...</div>
                    ) : (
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
                                {sortedPayments.map((payment) => (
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
                                                    <Button onClick={() => handlePayNow(payment)}>
                                                        Pay Now
                                                    </Button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
            {showPagination && (
                <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                    <button
                        type="button"
                        disabled={page === 0}
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <span className="text-Regular-Body-Small text-neutral-40">
                        Page {page + 1} of {totalPages}
                    </span>
                    <button
                        type="button"
                        disabled={page >= totalPages - 1}
                        onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                        className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}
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
