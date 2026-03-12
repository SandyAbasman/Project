import { useState, useMemo } from "react";
import { toast } from "react-toastify";
import Button from "../../components/Button";
import Loading from "../../components/Loading";
import { BulkRequestDetailModal } from "./BulkRequestDetailModal";
import { ViewInvoiceModal } from "../../components/employer/ViewInvoiceModal";
import { PaymentSuccessModal } from "../../components/employer/PaymentSuccessModal";
import { MakePartialPaymentModal } from "../../components/employer/MakePartialPaymentModal";
import {
  useExportBulkLabourRequestsMutation,
  useGetBulkLabourRequestsQuery,
} from "../../redux/employerSlice";

const STATUS_STYLES = {
  "Pending Review": "text-[#990009]",
  "Under Review": "text-accent-60",
  "Awaiting Payment": "text-accent-60",
  Paid: "text-success-40",
  Completed: "text-neutral-10",
};

const API_STATUS_TO_DISPLAY = {
  pending_review: "Pending Review",
  under_review: "Under Review",
  awaiting_payment: "Awaiting Payment",
  paid: "Paid",
  completed: "Completed",
};

function formatStatus(apiStatus) {
  if (!apiStatus) return "";
  return API_STATUS_TO_DISPLAY[apiStatus] ?? apiStatus;
}

function formatRoles(jobRoles) {
  if (!Array.isArray(jobRoles)) return "";
  return jobRoles
    .map((r) => (typeof r === "string" ? r : r?.name ?? r?.role ?? ""))
    .filter(Boolean)
    .join(", ") || "—";
}

function formatDate(isoString) {
  if (!isoString) return "—";
  try {
    return new Date(isoString).toLocaleDateString(undefined, {
      year: "numeric",
      month: "numeric",
      day: "numeric",
    });
  } catch {
    return isoString;
  }
}

function mapApiItemToRow(item) {
  return {
    id: item.reference ?? item.id ?? "—",
    rolesRequested: formatRoles(item.job_roles),
    dateCompleted: formatDate(item.created_at),
    status: formatStatus(item.status),
    _raw: item,
  };
}

export function BulkRequestHistoryTable({ statusFilter, invoice: invoiceProp }) {
  const [page, setPage] = useState(0);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showPaymentSuccessModal, setShowPaymentSuccessModal] = useState(false);
  const [showPartialPaymentModal, setShowPartialPaymentModal] = useState(false);
  const [exportBulkLabourRequests, { isLoading: isExporting }] = useExportBulkLabourRequestsMutation();
  const { data: apiList, isLoading: isLoadingList } = useGetBulkLabourRequestsQuery({
    page,
    ...(statusFilter && { status: statusFilter }),
  });

  const requests = useMemo(() => {
    const list = Array.isArray(apiList) ? apiList : apiList?.results ?? apiList?.data ?? [];
    return list.map(mapApiItemToRow);
  }, [apiList]);

  const handleExport = async () => {
    try {
      const response = await exportBulkLabourRequests({}).unwrap();
      const filename = "bulk-labour-requests.csv";
      if (response instanceof Blob) {
        const url = window.URL.createObjectURL(response);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        toast.success("Export downloaded.");
      } else {
        const downloadUrl = response?.url ?? response?.file_url ?? response?.download_url;
        if (downloadUrl) {
          const a = document.createElement("a");
          a.href = downloadUrl;
          a.download = filename;
          a.rel = "noopener noreferrer";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          toast.success("Export downloaded.");
        } else {
          toast.success("Export started successfully.");
        }
      }
    } catch (error) {
      const message =
        error?.data instanceof Blob
          ? "Export failed."
          : error?.data?.message || error?.message || "Failed to export.";
      toast.error(message);
    }
  };

  const handleView = (row) => {
    setSelectedRequest(row);
    setIsDetailModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsDetailModalOpen(false);
    setSelectedRequest(null);
  };

  const handleViewInvoice = () => {
    setShowInvoiceModal(true);
  };

  const handlePayFullAmount = () => {
    setShowInvoiceModal(false);
    setShowPaymentSuccessModal(true);
  };

  const handleOpenPartialPayment = () => {
    setShowInvoiceModal(false);
    setShowPartialPaymentModal(true);
  };

  const handlePartialPaymentConfirm = (amount) => {
    setShowPartialPaymentModal(false);
    setShowPaymentSuccessModal(true);
  };

  const invoiceForRequest = selectedRequest
    ? (invoiceProp ?? {
        requestId: selectedRequest.id,
        submittedDate: selectedRequest.dateCompleted,
      })
    : undefined;

  return (
    <>
    <div className="w-full md:bg-neutral-95 rounded-2xl  md:p-[24px] p-2">
          <div className="w-full rounded-2xl bg-white p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-90 pb-4 pt-2">
        <h2 className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-20">
          Bulk Request History
        </h2>
        <Button
          type="button"
          onClick={handleExport}
          disabled={isExporting}
          className="rounded-[100px] border border-primary-40 bg-primary-40 px-8 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-50 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isExporting ? "Exporting…" : "Export"}
        </Button>
      </div>

      <div className="overflow-x-auto pt-2">
        {isLoadingList ? (
          <div className="flex min-h-[200px] items-center justify-center py-12">
            <Loading />
          </div>
        ) : (
          <>
            <table className="w-full min-w-0 border-collapse sm:min-w-[600px]">
              <thead>
                <tr className="bg-primary-98 ">
                  <th className="px-1.5 py-2 text-left font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Semi-bold-Title-Medium">
                    Request ID
                  </th>
                  <th className="hidden px-4 py-4 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 sm:table-cell">
                    Roles Requested
                  </th>
                  <th className="hidden px-4 py-4 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 sm:table-cell">
                    Date Completed
                  </th>
                  <th className="px-1.5 py-2 text-left font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Semi-bold-Title-Medium">
                    Status
                  </th>
                  <th className="px-1.5 py-2 text-left font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Semi-bold-Title-Medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {requests.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center font-inter text-Regular-Body-Medium text-neutral-40">
                      No bulk labour requests yet.
                    </td>
                  </tr>
                ) : (
                  requests.map((row, index) => (
                    <tr
                      key={row._raw?.id ?? `${row.id}-${index}`}
                      className="border-b border-neutral-90"
                    >
                      <td className="px-1.5 py-2 font-inter text-Regular-Body-Medium tracking-[0.5px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Regular-Body-Large">
                        {row.id}
                      </td>
                      <td className="hidden px-4 py-4 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 sm:table-cell">
                        {row.rolesRequested}
                      </td>
                      <td className="hidden px-4 py-4 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 sm:table-cell">
                        {row.dateCompleted}
                      </td>
                      <td className="px-1.5 py-2 font-inter text-Regular-Body-Medium tracking-[0.5px] sm:px-4 sm:py-4 sm:text-Regular-Body-Large">
                        <span className={STATUS_STYLES[row.status] ?? "text-neutral-40"}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-1.5 py-2 sm:px-4 sm:py-4">
                        <Button
                          type="button"
                          onClick={() => handleView(row)}
                          className="flex w-[4.75rem] items-center justify-center gap-2.5 rounded-lg border border-neutral-95 bg-primary-40 px-2 py-1.5 text-Medium-Body-Small font-medium text-white hover:bg-primary-50 sm:w-[8.875rem] sm:p-2.5 sm:text-Medium-Body-Large"
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {!isLoadingList && (
              <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                <Button
                  type="button"
                  disabled={page === 0}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
                >
                  Previous
                </Button>
                <span className="font-inter text-Regular-Body-Small text-neutral-40">
                  Page {page + 1}
                </span>
                <Button
                  type="button"
                  disabled={requests.length === 0}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
    </div>

      <BulkRequestDetailModal
        isOpen={isDetailModalOpen}
        onClose={handleCloseModal}
        request={selectedRequest}
        onViewInvoice={handleViewInvoice}
      />

      <ViewInvoiceModal
        isOpen={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
        invoice={invoiceForRequest}
        onPayFull={handlePayFullAmount}
        onPartialPayment={handleOpenPartialPayment}
      />

      <MakePartialPaymentModal
        isOpen={showPartialPaymentModal}
        onClose={() => setShowPartialPaymentModal(false)}
        totalInvoice={invoiceForRequest?.total}
        remainingBalance={invoiceForRequest?.total}
        onConfirm={handlePartialPaymentConfirm}
      />

      <PaymentSuccessModal
        isOpen={showPaymentSuccessModal}
        onClose={() => setShowPaymentSuccessModal(false)}
      />
    </>
  );
}

export default BulkRequestHistoryTable;
