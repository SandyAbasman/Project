import { useState, useMemo } from "react"
import Loading from "../../Loading"
import { toast } from "react-toastify"
import { Button } from "../payment-history/button"
import { InvoiceModal } from "./bulk-request-invoice-modal"
import { downloadBulkReceiptPdf } from "./bulk-payment-pdf"
import { useGetBulkLabourRequestsQuery, useMakeBulkLabourPaymentMutation } from "../../../redux/employerSlice"
import { formatDate } from "../../../utils/date-formatter"
import { formatAmount } from "../../../utils/date-formatter"
import { formatRoleLabel } from "../../../pages/employer/BulkLaborRequestsCreate/formatters"

/** Map API bulk labour request item to table/modal row shape */
function mapRequestToPayment(item) {
  const created = item.created_at ? new Date(item.created_at) : null
  const sentOn =
    created && !Number.isNaN(created.getTime()) ? formatDate(item.created_at) : "—"
  const sentOnCompact =
    created && !Number.isNaN(created.getTime())
      ? created.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      : "—"
  const description = Array.isArray(item.job_roles) && item.job_roles.length > 0
    ? item.job_roles
        .map((r) => formatRoleLabel(typeof r === "string" ? r : r?.name ?? r?.role ?? ""))
        .filter(Boolean)
        .join(", ")
    : formatRoleLabel(
        (item.talent_requests?.[0]?.job_role || item.talent_requests?.[0]?.job_title) ?? ""
      ) || "Bulk labor request"
  const totalAmount = Array.isArray(item.invoices) && item.invoices.length > 0
    ? item.invoices.reduce((sum, inv) => sum + (Number(inv.amount) || 0), 0)
    : 0
  const status = item.payment_complete === true ? "Paid" : "Pending"
  const invoiceId = item.reference || item.id || "—"

  return {
    id: item.id,
    reference: invoiceId,
    date: sentOn,
    dateCompact: sentOnCompact,
    job: description,
    amount: totalAmount,
    status,
    transactionId: invoiceId,
    description,
    raw: item,
  }
}

function invoiceIdPreview(value) {
  const v = String(value ?? "")
  return v.slice(0, 6)
}

export default function BulkRequestInvoiceTable() {
  const [page, setPage] = useState(0)
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [showReceiptModal, setShowReceiptModal] = useState(false)
  const [payingBulkId, setPayingBulkId] = useState(null)
  const [makeBulkLabourPayment] = useMakeBulkLabourPaymentMutation()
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

  const startBulkPaystackPayment = async (payment) => {
    const bulk_labour_request_id = payment?.id ?? payment?.raw?.id
    if (bulk_labour_request_id == null) {
      toast.error("Missing request id for payment.")
      return false
    }
    setPayingBulkId(bulk_labour_request_id)
    try {
      const data = await makeBulkLabourPayment({ bulk_labour_request_id }).unwrap()
      const paymentUrl = data?.payment_url
      if (paymentUrl) {
        window.open(paymentUrl, "_blank")
        return true
      }
      toast.error("No payment link found.")
      return false
    } catch (err) {
      toast.error(
        err?.data?.message ?? err?.message ?? "Payment could not be started. Please try again.",
      )
      return false
    } finally {
      setPayingBulkId(null)
    }
  }

  const handlePayNow = (payment) => {
    startBulkPaystackPayment(payment)
  }

  const handleDownloadReceipt = (payment) => {
    downloadBulkReceiptPdf(payment)
  }

  const viewInvoiceClass =
    "box-border flex h-fit w-[7.5625rem] shrink-0 items-center justify-center gap-2.5 border border-neutral-95 bg-white p-2.5 font-inter text-[1rem] font-medium leading-6 tracking-[0.03125rem] text-neutral-20 whitespace-nowrap transition-colors hover:border-primary-40 hover:bg-primary-40 hover:text-white"

  const payNowClass =
    "box-border flex h-fit w-[5.6875rem] shrink-0 items-center justify-center gap-2.5 rounded-[0.5rem] border border-neutral-95 bg-primary-40 p-2.5 font-inter text-[1rem] font-medium leading-6 tracking-[0.03125rem] text-accent-100 whitespace-nowrap transition-colors hover:bg-primary-50"

  const downloadReceiptClass =
    "box-border flex h-fit w-[10.5rem] shrink-0 items-center justify-center gap-2.5 border border-neutral-95 bg-white p-2.5 font-inter text-[1rem] font-medium leading-6 tracking-[0.03125rem] text-neutral-20 whitespace-nowrap transition-colors hover:border-primary-40 hover:bg-primary-40 hover:text-white"

  const mobileExportClass =
    "box-border flex h-[42px] w-[80px] shrink-0 items-center justify-center rounded-lg border border-neutral-90 bg-white p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-30 transition-colors duration-200 ease-out hover:border-primary-40 hover:bg-primary-40 hover:text-white"

  const mobileViewClass =
    "box-border flex w-[91px] shrink-0 items-center justify-center border border-neutral-95 bg-white p-2.5 text-Medium-Body-Large tracking-[0.5px] text-neutral-20 whitespace-nowrap transition-colors hover:border-primary-40 hover:bg-primary-40 hover:text-white"

  const mobilePayNowClass =
    "box-border flex w-[91px] shrink-0 items-center justify-center rounded-lg border border-neutral-95 bg-primary-40 p-2.5 text-Medium-Body-Large tracking-[0.5px] text-white whitespace-nowrap transition-colors hover:bg-primary-50"

  /** Full-width of action column — column has no horizontal padding so 91px buttons fit. */
  const mobileDownloadReceiptClass =
    "box-border flex w-full max-w-[91px] shrink-0 items-center justify-center border border-neutral-95 bg-white p-2 text-center text-Medium-Body-Small leading-tight tracking-[0.5px] text-neutral-20 transition-colors hover:border-primary-40 hover:bg-primary-40 hover:text-white"

    return (
        <div className="mx-auto mt-6 w-full">
            {/* Desktop only: header + table per Figma 4950:21768 */}
            <div className="hidden md:block">
                {isLoading && (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-90 bg-white py-12">
                        <Loading />
                    </div>
                )}

                {isError && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 py-6 px-4 text-center text-Regular-Body-Large text-red-600">
                        {error?.data?.message || error?.message || "Failed to load bulk labour requests."}
                    </div>
                )}

                {!isLoading && !isError && (
                    <>
                        <div className="rounded-[16px] bg-white px-4 py-6">
                            {/* Figma 4950:21769 */}
                            <div className="flex items-center justify-between pb-4 pt-2">
                                <h2 className="w-[290px] font-inter text-[1rem] font-medium leading-6 tracking-[0.00938rem] text-neutral-20">
                                    Bulk Labor Requests & Invoices
                                </h2>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[912px] table-fixed border-collapse">
                                    <colgroup>
                                        <col className="w-[106px]" />
                                        <col className="w-[123px]" />
                                        <col className="w-[164px]" />
                                        <col className="w-[118px]" />
                                        <col className="w-[104px]" />
                                        <col className="w-[297px]" />
                                    </colgroup>
                                    <thead>
                                        {/* Figma 4950:21784 */}
                                        <tr className="bg-primary-98">
                                            <th className="box-border w-[106px] py-4 pl-2.5 pr-1 text-left text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">Invoice ID</th>
                                            <th className="box-border w-[123px] py-4 pl-1 pr-2.5 text-left text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">Sent On</th>
                                            <th className="box-border w-[164px] px-2.5 py-4 text-left text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">Description</th>
                                            <th className="box-border w-[118px] px-2.5 py-4 text-left text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">Amount (N)</th>
                                            <th className="box-border w-[104px] px-2.5 py-4 text-left text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">Status</th>
                                            <th className="box-border w-[297px] px-2.5 py-4 text-left text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-neutral-40">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rows.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="border-b border-neutral-90 py-8 text-center text-Regular-Body-Large text-neutral-40">
                                                    No bulk labour requests or invoices yet.
                                                </td>
                                            </tr>
                                        ) : (
                                            rows.map((payment) => (
                                                <tr key={payment.id} className="border-b border-neutral-90">
                                                    <td className="box-border w-[106px] py-2.5 pl-2.5 pr-1 align-middle font-inter text-[1rem] font-medium leading-6 tracking-[0.03125rem] text-neutral-50 break-all whitespace-normal" title={payment.reference}>
                                                        {invoiceIdPreview(payment.reference)}
                                                    </td>
                                                    <td className="box-border w-[123px] py-2.5 pl-1 pr-2.5 align-middle font-inter text-[0.875rem] font-medium leading-normal text-neutral-40">{payment.date}</td>
                                                    <td className="box-border w-[164px] p-2.5 align-middle">
                                                        <span
                                                            className="font-inter text-[0.875rem] font-medium leading-normal text-neutral-40"
                                                            title={payment.job}
                                                        >
                                                            {payment.job}
                                                        </span>
                                                    </td>
                                                    <td className="box-border w-[118px] p-2.5 align-middle font-inter text-[0.875rem] font-medium leading-normal text-neutral-40">
                                                        {payment.amount > 0 ? formatAmount(payment.amount) : "—"}
                                                    </td>
                                                    <td className="box-border w-[104px] p-2.5 align-middle">
                                                        <span className={payment.status === "Paid"
                                                            ? "font-inter text-[1rem] font-normal leading-6 tracking-[0.03125rem] text-success-40"
                                                            : "font-inter text-[1rem] font-normal leading-6 tracking-[0.03125rem] text-accent-60"}>
                                                            {payment.status}
                                                        </span>
                                                    </td>
                                                    <td className="box-border w-[297px] p-2.5 align-middle">
                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleViewReceipt(payment)}
                                                                className={viewInvoiceClass}
                                                            >
                                                                View Invoice
                                                            </button>
                                                            {payment.status === "Pending" && (
                                                                <button
                                                                    type="button"
                                                                    disabled={payingBulkId === payment.id}
                                                                    onClick={() => handlePayNow(payment)}
                                                                    className={payNowClass}
                                                                >
                                                                    {payingBulkId === payment.id ? "Processing…" : "Pay Now"}
                                                                </button>
                                                            )}
                                                            {payment.status === "Paid" && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleDownloadReceipt(payment)}
                                                                    className={downloadReceiptClass}
                                                                >
                                                                    Download Receipt
                                                                </button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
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

            {/* Mobile: table per Figma 5008:11349/11357/11364/11372 */}
            <div className="md:hidden">
                <div className="flex items-center justify-between pb-4 pt-2">
                    <h1 className="w-[179px] text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">Bulk Labor Requests & Invoices</h1>
                    <button
                        type="button"
                        className={mobileExportClass}
                    >
                        Export
                    </button>
                </div>

                {isLoading && (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-90 bg-white py-12">
                        <Loading />
                    </div>
                )}

                {isError && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 py-6 px-4 text-center text-Regular-Body-Large text-red-600">
                        {error?.data?.message || error?.message || "Failed to load bulk labour requests."}
                    </div>
                )}

                {!isLoading && !isError && (
                    <div className="max-w-full overflow-x-auto rounded-2xl bg-white">
                        <div className="flex flex-col gap-2">
                        <div className="flex w-full min-w-[333px] items-center justify-between rounded-t-2xl bg-primary-98 py-2">
                            <div className="w-[90px] shrink-0 px-2 py-2.5">
                                <span className="whitespace-nowrap font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40">
                                    Invoice ID
                                </span>
                            </div>
                            <div className="w-[84px] shrink-0 px-2 py-2.5">
                                <span className="whitespace-nowrap font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40">
                                    Sent On
                                </span>
                            </div>
                            <div className="w-[78px] shrink-0 px-2 py-2.5">
                                <span className="whitespace-nowrap font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40">
                                    Amount
                                </span>
                            </div>
                            <div className="w-[91px] shrink-0 px-2 py-2.5">
                                <span className="whitespace-nowrap font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40">
                                    Action
                                </span>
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
                                    className="flex w-full min-w-[333px] items-center justify-between border-b border-neutral-90 py-2"
                                >
                                    <div className="min-w-0 w-[90px] shrink-0 px-2 py-2.5">
                                        <span
                                            className="block truncate whitespace-nowrap text-Medium-Body-Large tracking-[0.5px] text-neutral-50"
                                            title={payment.reference}
                                        >
                                            {invoiceIdPreview(payment.reference)}
                                        </span>
                                    </div>
                                    <div className="min-w-0 w-[84px] shrink-0 px-2 py-2.5">
                                        <span
                                            className="block truncate whitespace-nowrap text-[14px] font-medium leading-normal text-neutral-40"
                                            title={payment.date}
                                        >
                                            {payment.dateCompact}
                                        </span>
                                    </div>
                                    <div className="w-[78px] shrink-0 px-2 py-2.5">
                                        <span className="text-[14px] font-medium leading-normal text-neutral-40">
                                            {payment.amount > 0 ? formatAmount(payment.amount) : "—"}
                                        </span>
                                    </div>
                                    <div className="flex w-[91px] shrink-0 flex-col items-stretch justify-center gap-2 py-2.5">
                                        <button
                                            type="button"
                                            onClick={() => handleViewReceipt(payment)}
                                            className={mobileViewClass}
                                        >
                                            View
                                        </button>
                                        {payment.status === "Pending" && (
                                            <button
                                                type="button"
                                                disabled={payingBulkId === payment.id}
                                                onClick={() => handlePayNow(payment)}
                                                className={mobilePayNowClass}
                                            >
                                                {payingBulkId === payment.id ? "Processing…" : "Pay Now"}
                                            </button>
                                        )}
                                        {payment.status === "Paid" && (
                                            <button
                                                type="button"
                                                onClick={() => handleDownloadReceipt(payment)}
                                                className={mobileDownloadReceiptClass}
                                            >
                                                Download Receipt
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                        </div>
                    </div>
                )}
            </div>

            {/* Modals */}
            <InvoiceModal
                isOpen={showReceiptModal}
                onClose={() => setShowReceiptModal(false)}
                payment={selectedPayment}
                onPayNow={startBulkPaystackPayment}
                isPaying={selectedPayment != null && payingBulkId === selectedPayment.id}
            />
        </div>
    )
}
