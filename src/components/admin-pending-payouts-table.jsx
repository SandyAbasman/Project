import { useState } from "react";
import { toast } from "react-toastify";
import { formatAmount } from "../utils/date-formatter";
import { useActOnRequestPaymentMutation } from "../redux/employerSlice";
import { Button } from "./employer/payment-history/button";
import PaginationBtn from "./Button";
import { ReviewPaymentModal } from "./admin-review-payment-modal";
import { AdminEmptyState } from "./admin-empty-state";

const PAGE_SIZE = 10;

const AdminPendingPayoutsTable = ({ items = [] }) => {
  const [page, setPage] = useState(0);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actOnPayment, { isLoading: isMarkingPaid }] =
    useActOnRequestPaymentMutation();

  const pendingPayouts = items;
  const totalPages = Math.max(1, Math.ceil(pendingPayouts.length / PAGE_SIZE));
  const paginatedPayments = pendingPayouts.slice(
    page * PAGE_SIZE,
    (page + 1) * PAGE_SIZE,
  );
  const showPagination = pendingPayouts.length > 0;

  const handleReviewClick = (payment) => {
    setSelectedPayment(payment);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPayment(null);
  };

  const handleConfirmPayment = async () => {
    const paymentRequestId = selectedPayment?.raw?.payment_request?.id;
    if (paymentRequestId == null) {
      toast.error("Missing payment request. Cannot mark as paid.");
      throw new Error("Missing payment_request id");
    }
    try {
      await actOnPayment({
        payment_request_id: paymentRequestId,
        payment_complete: true,
      }).unwrap();
    } catch (error) {
      const detail =
        error?.data?.detail ??
        error?.data?.message ??
        (typeof error?.data === "string" ? error.data : null);
      toast.error(
        detail || "Could not mark payment as paid. Please try again.",
      );
      throw error;
    }
  };

  const exportBtnClass =
    "flex items-center justify-center rounded-[100px] bg-primary-40 px-6 py-3 text-Medium-Body-Large tracking-[0.5px] text-white hover:bg-primary-50";
  const desktopGridClass =
    "grid w-full grid-cols-[1.1fr_1fr_0.9fr_0.8fr_0.9fr_0.9fr_0.9fr] items-center";

  if (pendingPayouts.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-4 md:p-6">
        <div className="flex items-center justify-between pb-4 pt-2">
          <h4 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">
            Pending Talent Payouts
          </h4>
          <button type="button" className={exportBtnClass}>
            Export
          </button>
        </div>
        <AdminEmptyState
          hideTitle
          description="No pending talent payouts. Payout requests will appear here when employers approve completed work."
        />
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-4 md:p-6">
      <div className="flex items-center justify-between pb-4 pt-2">
        <h4 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">
          Pending Talent Payouts
        </h4>
        <button type="button" className={exportBtnClass}>
          Export
        </button>
      </div>

      {/* Mobile: Talent + Action only per Figma 4982:11356 */}
      <div className="md:hidden">
        <div className="flex flex-col gap-2 rounded-2xl bg-white">
          <div className="flex items-center justify-between rounded-t-2xl bg-primary-98 py-2">
            <div className="min-w-[150px] px-2.5 py-2.5">
              <span className="whitespace-nowrap text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Talent</span>
            </div>
            <div className="min-w-[142px] shrink-0 px-2.5 py-2.5 text-right">
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Action</span>
            </div>
          </div>
          {paginatedPayments.map((payment) => (
            <div
              key={payment.id}
              className="flex items-center justify-between border-b border-neutral-90 py-2"
            >
              <div className="min-w-[150px] shrink-0 px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{payment.Talent}</span>
              </div>
              <div className="min-w-[142px] shrink-0 px-2.5 py-2.5">
                <button
                  type="button"
                  onClick={() => handleReviewClick(payment)}
                  className="w-full shrink-0 whitespace-nowrap rounded-lg border border-neutral-95 bg-primary-40 px-2.5 py-2.5 text-center text-Medium-Body-Large tracking-[0.5px] text-white hover:bg-primary-50"
                >
                  Review & Pay
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: full table per Figma 4963:31046 */}
      <div className="hidden md:block">
        <div className="flex flex-col gap-2 rounded-2xl bg-white">
          <div className={`${desktopGridClass} rounded-t-2xl bg-primary-98 px-2 py-2`}>
            <div className="px-2.5 py-2.5">
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Talent</span>
            </div>
            <div className="px-2.5 py-2.5">
              <span className="whitespace-nowrap text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Job Title</span>
            </div>
            <div className="px-2.5 py-2.5">
              <span className="whitespace-nowrap text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Employer</span>
            </div>
            <div className="px-2.5 py-2.5">
              <span className="whitespace-nowrap text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Amount (N)</span>
            </div>
            <div className="px-2.5 py-2.5">
              <span className="whitespace-nowrap text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Date Completed</span>
            </div>
            <div className="px-2.5 py-2.5">
              <span className="whitespace-nowrap text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Status</span>
            </div>
            <div className="px-2.5 py-2.5 text-right">
                <span className="whitespace-nowrap text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Action</span>
            </div>
          </div>
          {paginatedPayments.map((payment) => (
            <div
              key={payment.id}
              className={`${desktopGridClass} border-b border-neutral-90 px-2 py-2`}
            >
              <div className="px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{payment.Talent}</span>
              </div>
              <div className="px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{payment.job}</span>
              </div>
              <div className="px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{payment.employerName}</span>
              </div>
              <div className="px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{formatAmount(payment.amount)}</span>
              </div>
              <div className="px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{payment.date}</span>
              </div>
              <div className="px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-accent-60">{payment.status}</span>
              </div>
              <div className="px-2.5 py-2.5">
                <button
                  type="button"
                  onClick={() => handleReviewClick(payment)}
                  className="ml-auto block w-fit shrink-0 whitespace-nowrap rounded-lg border border-neutral-95 bg-primary-40 px-2.5 py-2.5 text-center text-Medium-Body-Large tracking-[0.5px] text-white hover:bg-primary-50"
                >
                  Review & Pay
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {showPagination && (
        <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
          <PaginationBtn
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            variant="outline"
          >
            Previous
          </PaginationBtn>
          <span className="font-inter text-Regular-Body-Small text-neutral-40">
            Page {page + 1} of {totalPages}
          </span>
          <PaginationBtn
            type="button"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            variant="outline"
          >
            Next
          </PaginationBtn>
        </div>
      )}

        {/* Modal Mount */}
        {selectedPayment && (
          <ReviewPaymentModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onConfirm={handleConfirmPayment}
            confirmLoading={isMarkingPaid}
            talent={{
              name: selectedPayment.Talent,
              role: selectedPayment.job,
              bank:
                selectedPayment.raw?.payment_request?.user?.bank_name?.trim() ||
                "—",
              accountNumber:
                selectedPayment.raw?.payment_request?.user?.account_number?.trim() ||
                "—",
            }}
            job={{
              title: selectedPayment.job,
              employer: selectedPayment.employerName,
              salary: formatAmount(selectedPayment.amount),
              completionDate: selectedPayment.date,
              description:
                selectedPayment.raw?.description?.trim() ||
                "No description provided.",
            }}
          />
        )}
    </div>
  );
};

export default AdminPendingPayoutsTable;
