import { useState, useMemo } from "react"
import { Button } from "../payment-history/button"
import { Badge } from "../payment-history/badge"
import { PaymentModal } from "../payment-history/payment-modal"
import { InvoiceModal } from "./bulk-request-invoice-modal"
import { useGetBulkLabourRequestsQuery } from "../../../redux/employerSlice"
import { formatDate } from "../../../utils/date-formatter"
import { formatAmount } from "../../../utils/date-formatter"

/** Map API bulk labour request item to table/modal row shape */
function mapRequestToPayment(item) {
  const sentOn = item.created_at ? formatDate(item.created_at) : "—"
  const description = Array.isArray(item.job_roles) && item.job_roles.length > 0
    ? item.job_roles.join(", ")
    : (item.talent_requests?.[0]?.job_role || item.talent_requests?.[0]?.job_title) || "Bulk labor request"
  const totalAmount = Array.isArray(item.invoices) && item.invoices.length > 0
    ? item.invoices.reduce((sum, inv) => sum + (Number(inv.amount) || 0), 0)
    : 0
  const status = item.payment_complete === true ? "Paid" : "Pending"
  const invoiceId = item.reference || item.id || "—"

  return {
    id: item.id,
    reference: invoiceId,
    date: sentOn,
    job: description,
    amount: totalAmount,
    status,
    transactionId: invoiceId,
    description,
    raw: item,
  }
}

export default function BulkRequestInvoiceTable() {
  const [page, setPage] = useState(0)
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [showReceiptModal, setShowReceiptModal] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const { data, isLoading, isError, error } = useGetBulkLabourRequestsQuery({ page })

  const rows = useMemo(() => {
    if (!data) return []
    const list = Array.isArray(data) ? data : (data.results ?? data.data ?? [])
    return list.map(mapRequestToPayment)
  }, [data])

  const pagination = useMemo(() => {
    if (!data || Array.isArray(data)) return null
    return {
      count: data.count ?? rows.length,
      next: data.next,
      previous: data.previous,
    }
  }, [data, rows.length])

  const handleViewReceipt = (payment) => {
    setSelectedPayment(payment)
    setShowReceiptModal(true)
  }

  const handlePayNow = (payment) => {
    setSelectedPayment(payment)
    setShowPaymentModal(true)
  }

  const handlePaymentSuccess = (paymentId) => {
    setSelectedPayment((prev) => (prev?.id === paymentId ? { ...prev, status: "Paid" } : prev))
  }

  const handleDownloadReceipt = (payment) => {
    setSelectedPayment(payment)
    setShowReceiptModal(true)
  }

    return (
        <div className="w-full mx-auto p-4 md:p-6 bg-white mt-6">
            {/* Desktop only: header + table per Figma 4950:21768 */}
            <div className="hidden md:block">
                <div className="pb-4 pt-2">
                    <h1 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">Bulk Labor Requests & Invoices</h1>
                </div>

                {isLoading && (
                    <div className="rounded-2xl border border-neutral-90 bg-white py-12 text-center text-Regular-Body-Large text-neutral-40">
                        Loading…
                    </div>
                )}

                {isError && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 py-6 px-4 text-center text-Regular-Body-Large text-red-600">
                        {error?.data?.message || error?.message || "Failed to load bulk labour requests."}
                    </div>
                )}

                {!isLoading && !isError && (
                    <>
                        <div className="flex flex-col gap-2 rounded-2xl bg-white">
                            {/* Table header – primary-98 per Figma */}
                            <div className="flex items-center justify-between rounded-t-2xl bg-primary-98 py-2">
                                <div className="min-w-[106px] px-2.5 py-2.5">
                                    <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Invoice ID</span>
                                </div>
                                <div className="min-w-[123px] px-2.5 py-2.5">
                                    <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Sent On</span>
                                </div>
                                <div className="min-w-[164px] px-2.5 py-2.5">
                                    <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                                        Description
                                    </span>
                                </div>
                                <div className="min-w-[118px] px-2.5 py-2.5">
                                    <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Amount (N)</span>
                                </div>
                                <div className="min-w-[104px] px-2.5 py-2.5 flex justify-center">
                                    <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 text-center">Status</span>
                                </div>
                                <div className="min-w-[297px] px-2.5 py-2.5 flex justify-center">
                                    <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 text-center">
                                        Action
                                    </span>
                                </div>
                            </div>
                            {/* Rows */}
                            {rows.length === 0 ? (
                                <div className="border-b border-neutral-90 py-8 text-center text-Regular-Body-Large text-neutral-40">
                                    No bulk labour requests or invoices yet.
                                </div>
                            ) : (
                                rows.map((payment) => (
                                    <div
                                        key={payment.id}
                                        className="flex items-center justify-between border-b border-neutral-90 py-2"
                                    >
                                        <div className="min-w-[106px] px-2.5 py-2.5">
                                            <span className="text-Medium-Body-Large tracking-[0.5px] text-neutral-50">{payment.reference}</span>
                                        </div>
                                        <div className="min-w-[123px] px-2.5 py-2.5">
                                            <span className="text-sm text-Medium-Body-Large text-neutral-40">{payment.date}</span>
                                        </div>
                                        <div className="min-w-[164px] max-w-[260px] px-2.5 py-2.5">
                                            <span
                                              className="text-xs text-Medium-Body-Large text-neutral-40"
                                              title={payment.job}
                                            >
                                              {payment.job?.split(",")[0] || ""}
                                              {payment.job?.includes(",") && (
                                                <>
                                                  ,<br />
                                                  {payment.job.split(",").slice(1).join(",").trim()}
                                                </>
                                              )}
                                            </span>
                                        </div>
                                        <div className="min-w-[118px] px-2.5 py-2.5">
                                            <span className="text-sm text-Medium-Body-Large text-neutral-40">
                                                {payment.amount > 0 ? formatAmount(payment.amount) : "—"}
                                            </span>
                                        </div>
                                        <div className="min-w-[104px] px-2.5 py-2.5 flex justify-center">
                                            <span
                                                className={`text-Regular-Body-Large tracking-[0.5px] text-center ${
                                                    payment.status === "Paid" ? "text-success-40" : "text-accent-60"
                                                }`}
                                            >
                                                {payment.status}
                                            </span>
                                        </div>
                                        <div className="flex min-w-[260px] items-center justify-center gap-1.5 px-2.5 py-2">
                                            <button
                                                type="button"
                                                onClick={() => handleViewReceipt(payment)}
                                            className="rounded-lg border border-neutral-95 bg-white px-3 py-2 text-Regular-Body-Small tracking-[0.5px] text-neutral-20 hover:bg-neutral-98 whitespace-nowrap"
                                            >
                                                View Invoice
                                            </button>
                                            {payment.status === "Pending" && (
                                                <button
                                                    type="button"
                                                    onClick={() => handlePayNow(payment)}
                                              className="rounded-lg border border-neutral-95 bg-primary-40 px-3 py-2 text-Regular-Body-Small tracking-[0.5px] text-white hover:bg-primary-50 whitespace-nowrap"
                                                >
                                                    Pay Now
                                                </button>
                                            )}
                                            {payment.status === "Paid" && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleDownloadReceipt(payment)}
                                                className="rounded-lg border border-neutral-95 bg-white px-3 py-2 text-Regular-Body-Small tracking-[0.5px] text-neutral-20 hover:bg-neutral-98 whitespace-nowrap"
                                                >
                                                    Download Receipt
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {pagination && (pagination.next || pagination.previous) && (
                            <div className="mt-4 flex items-center justify-between">
                                <Button
                                    variant="outline"
                                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                                    disabled={!pagination.previous}
                                >
                                    Previous
                                </Button>
                                <span className="text-Regular-Body-Large text-neutral-40">
                                    Page {page + 1}
                                    {pagination.count != null && ` of ${Math.ceil(pagination.count / 10)}`}
                                </span>
                                <Button
                                    variant="outline"
                                    onClick={() => setPage((p) => p + 1)}
                                    disabled={!pagination.next}
                                >
                                    Next
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Mobile: table per Figma 5008:11349 – Invoice ID, Sent On, Amount, Action */}
            <div className="md:hidden">
                <div className="flex items-center justify-between pb-4 pt-2">
                    <h1 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">Bulk Labor Requests & Invoices</h1>
                    <button
                        type="button"
                        className="flex h-[42px] items-center justify-between rounded-lg border border-neutral-90 bg-white px-2.5 py-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-30"
                    >
                        Export
                    </button>
                </div>

                {isLoading && (
                    <div className="rounded-2xl border border-neutral-90 bg-white py-12 text-center text-Regular-Body-Large text-neutral-40">
                        Loading…
                    </div>
                )}

                {isError && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 py-6 px-4 text-center text-Regular-Body-Large text-red-600">
                        {error?.data?.message || error?.message || "Failed to load bulk labour requests."}
                    </div>
                )}

                {!isLoading && !isError && (
                    <div className="flex flex-col gap-2 rounded-2xl bg-white">
                        <div className="flex items-center justify-between rounded-t-2xl bg-primary-98 py-2">
                            <div className="min-w-[84px] px-2.5 py-2.5">
                                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Invoice ID</span>
                            </div>
                            <div className="min-w-[82px] px-2.5 py-2.5">
                                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Amount</span>
                            </div>
                            <div className="min-w-[91px] px-2.5 py-2.5">
                                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Action</span>
                            </div>
                        </div>
                        {rows.length === 0 ? (
                            <div className="border-b border-neutral-90 py-8 text-center text-Regular-Body-Large text-neutral-40">
                                No bulk labour requests or invoices yet.
                            </div>
                        ) : (
                            rows.map((payment) => (
                                <div
                                    key={payment.id}
                                    className="flex items-center justify-between border-b border-neutral-90 py-2"
                                >
                                    <div className="min-w-[84px] px-2.5 py-2.5">
                                        <span className="text-Medium-Body-Large tracking-[0.5px] text-neutral-50">{payment.reference}</span>
                                    </div>
                                    <div className="min-w-[82px] px-2.5 py-2.5">
                                        <span className="text-sm text-Medium-Body-Large text-neutral-40">
                                            {payment.amount > 0 ? formatAmount(payment.amount) : "—"}
                                        </span>
                                    </div>
                                    <div className="flex min-w-[91px] flex-col items-start gap-2 py-2.5">
                                        <button
                                            type="button"
                                            onClick={() => handleViewReceipt(payment)}
                                            className="w-full rounded-lg border border-neutral-95 bg-white px-2.5 py-2.5 text-center text-Medium-Body-Large tracking-[0.5px] text-neutral-20 hover:bg-neutral-98"
                                        >
                                            View
                                        </button>
                                        {payment.status === "Pending" && (
                                            <button
                                                type="button"
                                                onClick={() => handlePayNow(payment)}
                                                className="w-full rounded-lg border border-neutral-95 bg-primary-40 px-2.5 py-2.5 text-center text-Medium-Body-Large tracking-[0.5px] text-white hover:bg-primary-50"
                                            >
                                                Pay Now
                                            </button>
                                        )}
                                        {payment.status === "Paid" && (
                                            <button
                                                type="button"
                                                onClick={() => handleDownloadReceipt(payment)}
                                                className="w-full rounded-lg border border-neutral-95 bg-white px-2.5 py-2.5 text-center text-Medium-Body-Large tracking-[0.5px] text-neutral-20 hover:bg-neutral-98"
                                            >
                                                Download Receipt
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Modals */}
            <InvoiceModal isOpen={showReceiptModal} onPaymentClick={() => setShowPaymentModal(true)} onClose={() => setShowReceiptModal(false)} payment={selectedPayment} />

            <PaymentModal
                isOpen={showPaymentModal}
                onClose={() => setShowPaymentModal(false)}
                payment={selectedPayment}
                onPaymentSuccess={handlePaymentSuccess}
            />
        </div>
    )
}
