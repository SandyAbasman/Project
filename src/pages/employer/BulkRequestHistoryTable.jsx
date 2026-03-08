import { useState } from "react";
import Button from "../../components/Button";
import { BulkRequestDetailModal } from "./BulkRequestDetailModal";
import { ViewInvoiceModal } from "../../components/employer/ViewInvoiceModal";
import { PaymentSuccessModal } from "../../components/employer/PaymentSuccessModal";
import { MakePartialPaymentModal } from "../../components/employer/MakePartialPaymentModal";

const STATUS_STYLES = {
  "Pending Review": "text-[#990009]",
  "Under Review": "text-accent-60",
  Paid: "text-success-40",
  Completed: "text-neutral-10",
};

/**
 * Table expects `requests` from backend. Each item: { id, rolesRequested, dateCompleted, status }.
 * Use DUMMY_REQUESTS only when no API data yet. Map API response (e.g. snake_case) to this shape.
 */
const DUMMY_REQUESTS = [
  {
    id: "B-0019",
    rolesRequested: "Plumber (20), Painter (10), Engineers (10)",
    dateCompleted: "5/21/2025",
    status: "Pending Review",
  },
  {
    id: "B-0019",
    rolesRequested: "Plumber (20), Painter (10), Engineers (10)",
    dateCompleted: "5/21/2025",
    status: "Under Review",
  },
  {
    id: "B-0017",
    rolesRequested: "Painters",
    dateCompleted: "5/21/2025",
    status: "Paid",
  },
  {
    id: "B-0019",
    rolesRequested: "Plumbers",
    dateCompleted: "5/21/2025",
    status: "Completed",
  },
];

export function BulkRequestHistoryTable({ requests = DUMMY_REQUESTS, invoice: invoiceProp }) {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showPaymentSuccessModal, setShowPaymentSuccessModal] = useState(false);
  const [showPartialPaymentModal, setShowPartialPaymentModal] = useState(false);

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
    ? (invoiceProp ?? { requestId: selectedRequest.id, submittedDate: selectedRequest.dateCompleted })
    : undefined;

  return (
    <>
    <div className="w-full md:bg-neutral-95 rounded-2xl  md:p-[24px] p-2">
          <div className="w-full rounded-2xl bg-white p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-90 pb-4 pt-2">
        <h2 className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-20">
          Bulk Request History
        </h2>
        <Button className="rounded-[100px] border border-primary-40 bg-primary-40 px-8 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-50">
          Export
        </Button>
      </div>

      <div className="overflow-x-auto pt-2">
        <table className="w-full min-w-0 border-collapse sm:min-w-[600px]">
          <thead >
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
            {requests.map((row, index) => (
              <tr
                key={`${row.id}-${index}`}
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
            ))}
          </tbody>
        </table>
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
