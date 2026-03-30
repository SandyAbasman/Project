import { useState, useEffect, useCallback } from "react"
import Loading from "../../Loading"
import { toast } from "react-toastify"
import CoreButton from "../../../components/Button"
import { Dropdown, DropdownItem } from "./dropdown"
import { ReceiptModal } from "./receipt-modal"
import { useGetUserJobsMutation, useLazyMakePaymentForJobQuery } from '../../../redux/employerSlice'

function toTitleCase(value) {
    if (value == null || value === "") return ""
    return String(value)
        .trim()
        .split(/\s+/)
        .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : ""))
        .join(" ")
}

function paymentJobId(payment) {
    return payment?.id ?? payment?.job_id ?? payment?.jobId ?? null
}

/** Transaction history: only rows where the related account has passed ID verification. */
function paymentHasSuccessfulIdVerification(payment) {
    if (payment == null || typeof payment !== "object") return false
    const status =
        payment?.user?.id_verification_status ??
        payment?.candidate?.id_verification_status ??
        payment?.employee?.id_verification_status ??
        payment?.job_application?.user?.id_verification_status ??
        payment?.application?.user?.id_verification_status ??
        payment?.id_verification_status
    return String(status ?? "").trim().toLowerCase() === "success"
}

export default function PaymentsTable() {
    // Filter and sort state
    const [sortBy, setSortBy] = useState("date")
    const [sortOrder, setSortOrder] = useState("desc")
    /** 'all' | 'paid' | 'pending' — matches Figma Status filter; omit `paid` when all */
    const [paymentStatus, setPaymentStatus] = useState("all")
    const [selectedPayment, setSelectedPayment] = useState(null)
    const [showReceiptModal, setShowReceiptModal] = useState(false)
    const [payingJobId, setPayingJobId] = useState(null)
    const [page, setPage] = useState(0)

    const [getUserJobs, { data: paymentHistoryRaw, isLoading }] = useGetUserJobsMutation()
    const [triggerJobPayment] = useLazyMakePaymentForJobQuery()

    const fetchHistory = useCallback(() => {
        const body = { page }
        if (paymentStatus === "paid") body.paid = true
        else if (paymentStatus === "pending") body.paid = false
        getUserJobs(body)
    }, [page, paymentStatus, getUserJobs])

    useEffect(() => {
        fetchHistory()
    }, [fetchHistory])

    useEffect(() => {
        setPage(0)
    }, [paymentStatus])

    const paymentHistoryData = (
        Array.isArray(paymentHistoryRaw)
            ? paymentHistoryRaw
            : Array.isArray(paymentHistoryRaw?.results)
                ? paymentHistoryRaw.results
                : paymentHistoryRaw?.data ?? []
    ).filter(paymentHasSuccessfulIdVerification)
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
            job: toTitleCase(payment.title || payment.job || ""),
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

    const startJobPayment = async (payment) => {
        const jobId = paymentJobId(payment)
        if (!jobId) {
            toast.error("Missing job for payment.")
            return
        }
        setPayingJobId(jobId)
        try {
            const paystackUrl = await triggerJobPayment({ job_id: jobId }).unwrap()
            if (paystackUrl) {
                window.open(paystackUrl, "_blank")
            } else {
                toast.error("No payment link found.")
            }
        } catch {
            toast.error("Payment could not be started. Please try again.")
        } finally {
            setPayingJobId(null)
            fetchHistory()
        }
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
                toTitleCase(payment.title),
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

    /** Figma 4934:19892 — toolbar control (Date / Status / Export) */
    const toolbarTriggerClass =
        "flex h-[42px] w-[102px] shrink-0 items-center justify-between rounded-lg border border-neutral-90 bg-white px-2.5 py-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-30"

    const statusToolbarClass =
        "flex h-[42px] w-[109px] shrink-0 items-center justify-between rounded-lg border border-neutral-90 bg-white px-2.5 py-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-30"

    const exportToolbarClass =
        "flex h-[42px] w-[109px] shrink-0 items-center justify-center rounded-lg border border-neutral-90 bg-white px-2.5 py-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-30 transition-colors duration-200 ease-out hover:border-primary-40 hover:bg-primary-40 hover:text-white"

    /** Figma 4950:22276 — View: centered label, neutral-95 border, p-10, no radius */
    const viewActionClass =
        "box-border flex w-[91px] shrink-0 items-center justify-center border border-neutral-95 bg-white p-2.5 text-center text-Medium-Body-Large tracking-[0.5px] text-neutral-20 whitespace-nowrap transition-colors hover:border-primary-40 hover:bg-primary-40 hover:text-white"

    /** Figma 4968:7241 — Pay Now: centered label, 8px radius, primary-40 fill */
    const payNowActionClass =
        "box-border flex w-[91px] shrink-0 items-center justify-center rounded-lg border border-neutral-95 bg-primary-40 p-2.5 text-center font-inter text-[0.875rem] font-medium leading-normal text-white whitespace-nowrap transition-colors hover:bg-primary-50"

    return (
        <div className="mx-auto w-full">
            {/* Mobile: All Past Payments & Fees per Figma 5008:11258 – Date, Amount (N), Action */}
            <div className="md:hidden">
                <div className="flex items-center justify-between pb-4 pt-2">
                    <h1 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">All Past Payments & Fees</h1>
                    <button
                        type="button"
                        onClick={handleExport}
                        className="flex h-[42px] items-center justify-between rounded-lg border border-neutral-90 bg-white px-2.5 py-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-30 transition-colors duration-200 ease-out hover:border-primary-40 hover:bg-primary-40 hover:text-white"
                    >
                        Export
                    </button>
                </div>
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-90 bg-white py-12 px-4">
                        <Loading />
                    </div>
                ) : (
                    <div className="flex flex-col gap-2 rounded-2xl bg-white">
                        {/* Figma 5008:11266 — mobile table header row */}
                        <div className="flex items-center justify-between rounded-t-2xl bg-primary-98 py-2">
                            <div className="box-border flex w-[84px] shrink-0 items-center p-2.5">
                                <span className="text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">Date</span>
                            </div>
                            <div className="box-border flex h-12 w-[82px] shrink-0 items-center p-2.5">
                                <span className="whitespace-nowrap text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">Amount (N)</span>
                            </div>
                            <div className="box-border flex w-[91px] shrink-0 items-center p-2.5">
                                <span className="text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">Action</span>
                            </div>
                        </div>
                        {sortedPayments.length === 0 ? (
                            <div className="border-b border-neutral-90 py-8 text-left text-Regular-Body-Large text-neutral-40">No payments yet.</div>
                        ) : (
                            sortedPayments.map((payment) => (
                                <div
                                    key={payment.id}
                                    className="flex items-center justify-between border-b border-neutral-90 py-2"
                                >
                                    <div className="box-border flex w-[84px] shrink-0 items-center p-2.5">
                                        <span className="font-inter text-[1rem] font-medium leading-6 tracking-[0.03125rem] text-neutral-50">{formatDate(payment.created_at)}</span>
                                    </div>
                                    <div className="box-border flex w-[82px] shrink-0 items-center p-2.5">
                                        <span className="whitespace-nowrap text-[14px] font-medium leading-normal text-neutral-40">{formatAmount(payment.salary)}</span>
                                    </div>
                                    <div className="flex shrink-0 flex-col items-start justify-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => handleViewReceipt(payment)}
                                            className="box-border flex w-[91px] shrink-0 items-center justify-center border border-neutral-95 bg-white p-2 text-center text-Medium-Body-Large tracking-[0.5px] text-neutral-20 transition-colors hover:border-primary-40 hover:bg-primary-40 hover:text-white"
                                        >
                                            View
                                        </button>
                                        {payment.payment_complete === false && (
                                            <button
                                                type="button"
                                                disabled={payingJobId === paymentJobId(payment)}
                                                onClick={() => startJobPayment(payment)}
                                                className="box-border flex w-[5.6875rem] shrink-0 items-center justify-center gap-2.5 rounded-[0.5rem] border border-neutral-95 bg-primary-40 p-2 text-center text-Medium-Body-Large tracking-[0.5px] text-white hover:bg-primary-50"
                                            >
                                                {payingJobId === paymentJobId(payment) ? "Processing..." : "Pay Now"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Desktop: Figma 4934:19892 — card, toolbar, table */}
            <div className="hidden md:block">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                    {/* Figma 4934:19893 — toolbar row */}
                    <div className="flex items-center justify-between pt-2 pb-4">
                        <h3 className="w-[205px] shrink-0 text-Medium-Title-Medium leading-6 tracking-[0.15px] text-neutral-20">
                            All Past Payments & Fees
                        </h3>
                        <div className="flex min-w-0 flex-row items-stretch">
                            <div className="flex h-full w-[344px] max-w-full shrink-0 items-center justify-between">
                                <Dropdown
                                    trigger={
                                        <button type="button" className={toolbarTriggerClass}>
                                            <span>Date</span>
                                            <svg className="size-5 shrink-0 text-neutral-30" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                    }
                                >
                                    <DropdownItem onClick={() => handleSort("date")}>
                                        Sort by date{" "}
                                        {sortBy === "date" ? (sortOrder === "asc" ? "(oldest first)" : "(newest first)") : ""}
                                    </DropdownItem>
                                </Dropdown>
                                <Dropdown
                                    trigger={
                                        <button type="button" className={statusToolbarClass}>
                                            <span>Status</span>
                                            <svg className="size-5 shrink-0 text-neutral-30" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                    }
                                >
                                    <DropdownItem onClick={() => setPaymentStatus("all")}>All statuses</DropdownItem>
                                    <DropdownItem onClick={() => setPaymentStatus("paid")}>Paid</DropdownItem>
                                    <DropdownItem onClick={() => setPaymentStatus("pending")}>Pending</DropdownItem>
                                </Dropdown>
                                <button type="button" onClick={handleExport} className={exportToolbarClass}>
                                    Export
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        {isLoading ? (
                            <div className="flex justify-center py-12">
                                <Loading />
                            </div>
                        ) : (
                            <table className="w-full min-w-[722px] table-fixed border-collapse">
                                <colgroup>
                                    <col className="w-[131px]" />
                                    <col className="w-[164px]" />
                                    <col className="w-[133px]" />
                                    <col className="w-[104px]" />
                                    <col className="w-[190px]" />
                                </colgroup>
                                <thead>
                                    {/* Figma 4934:19897 — header row */}
                                    <tr className="bg-primary-98">
                                        <th className="box-border w-[131px] p-2.5 text-left align-middle text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">
                                            Date
                                        </th>
                                        <th className="box-border min-h-[48px] w-[164px] p-2.5 text-left align-middle text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">
                                            Job
                                        </th>
                                        <th className="box-border min-h-[48px] w-[133px] p-2.5 text-left align-middle text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">
                                            Amount (N)
                                        </th>
                                        <th className="box-border w-[104px] p-2.5 text-left align-top text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">
                                            Status
                                        </th>
                                        <th className="box-border w-[190px] p-2.5 text-left align-middle text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedPayments.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={5}
                                                className="border-b border-neutral-90 py-8 text-left text-Regular-Body-Large text-neutral-40"
                                            >
                                                No payments yet.
                                            </td>
                                        </tr>
                                    ) : (
                                        sortedPayments.map((payment) => {
                                            const isPaid = payment.payment_complete === true
                                            return (
                                                <tr key={payment.id} className="border-b border-neutral-90">
                                                    {/* Figma 4934:19908 (Paid) / 4934:19919 (Pending + dual actions) */}
                                                    <td className="box-border w-[131px] p-2.5 text-left align-middle font-inter text-[1rem] font-medium leading-6 tracking-[0.03125rem] text-neutral-50 whitespace-nowrap">
                                                        {formatDate(payment.created_at)}
                                                    </td>
                                                    <td className="box-border w-[164px] p-2.5 text-left align-middle">
                                                        <div className="flex max-w-[143px] justify-start text-left">
                                                            <span className="text-[14px] font-medium leading-normal text-neutral-40">
                                                                {toTitleCase(payment.title)}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="box-border w-[133px] whitespace-nowrap p-2.5 text-left align-middle text-[14px] font-medium leading-normal text-neutral-40">
                                                        {formatAmount(payment.salary)}
                                                    </td>
                                                    <td className="box-border w-[104px] p-2.5 text-left align-middle">
                                                        <span
                                                            className={`whitespace-nowrap text-Regular-Body-Large tracking-[0.5px] ${isPaid ? "text-success-40" : "text-accent-60"}`}
                                                        >
                                                            {isPaid ? "Paid" : "Pending"}
                                                        </span>
                                                    </td>
                                                    <td className="box-border w-[190px] p-2.5 text-left align-middle">
                                                        <div
                                                            className={
                                                                payment.payment_complete === false
                                                                    ? "flex shrink-0 flex-row items-center justify-start gap-2"
                                                                    : "flex flex-col items-start justify-start"
                                                            }
                                                        >
                                                            <button
                                                                type="button"
                                                                onClick={() => handleViewReceipt(payment)}
                                                                className={viewActionClass}
                                                            >
                                                                View
                                                            </button>
                                                            {payment.payment_complete === false && (
                                                                <button
                                                                    type="button"
                                                                    disabled={payingJobId === paymentJobId(payment)}
                                                                    onClick={() => startJobPayment(payment)}
                                                                    className={payNowActionClass}
                                                                >
                                                                    {payingJobId === paymentJobId(payment) ? "Processing..." : "Pay Now"}
                                                                </button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            )
                                        })
                                    )}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
                {showPagination && (
                    <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                        <CoreButton
                            type="button"
                            variant="outline"
                            disabled={page === 0}
                            onClick={() => setPage((p) => Math.max(0, p - 1))}
                        >
                            Previous
                        </CoreButton>
                        <span className="text-Regular-Body-Small text-neutral-40">
                            Page {page + 1} of {totalPages}
                        </span>
                        <CoreButton
                            type="button"
                            variant="outline"
                            disabled={page >= totalPages - 1}
                            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                        >
                            Next
                        </CoreButton>
                    </div>
                )}
            </div>

            {/* Modals */}
            <ReceiptModal isOpen={showReceiptModal} onClose={() => setShowReceiptModal(false)} payment={selectedPayment} />
        </div>
    )
}
