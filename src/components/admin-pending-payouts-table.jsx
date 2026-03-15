import { useState } from "react";
import { formatAmount } from "../utils/date-formatter";
import { Button } from "./employer/payment-history/button";
import { ReviewPaymentModal } from "./admin-review-payment-modal"; 

const initialPayments = [
  {
    id: "1",
    date: "May 21, 2025",
    job: "Residential Housing Development",
    amount: "100,000",
    status: "Payment Requested",
    employerName: "Ayoola Ltd",
    Talent: "Jude Okoye",
  },
  {
    id: "2",
    date: "May 21, 2025",
    job: "Site Supervisor",
    amount: "150,000",
    status: "Payment Requested",
    employerName: "Ayoola Ltd",
    Talent: "Jude Okoye",
  },
  // ...more payments
];

const AdminPendingPayoutsTable = () => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleReviewClick = (payment) => {
    setSelectedPayment(payment);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPayment(null);
  };

  const handleConfirmPayment = () => {
    console.log("Marked as Paid:", selectedPayment);
    handleCloseModal();
  };

  const exportBtnClass =
    "flex items-center justify-center rounded-[100px] bg-primary-40 px-6 py-3 text-Medium-Body-Large tracking-[0.5px] text-white hover:bg-primary-50";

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
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Talent</span>
            </div>
            <div className="min-w-[142px] shrink-0 px-2.5 py-2.5 text-right">
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Action</span>
            </div>
          </div>
          {initialPayments.map((payment) => (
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
          <div className="flex items-center justify-between rounded-t-2xl bg-primary-98 py-2">
            <div className="min-w-[150px] px-2.5 py-2.5">
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Talent</span>
            </div>
            <div className="min-w-[143px] px-2.5 py-2.5">
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Job Title</span>
            </div>
            <div className="min-w-[137px] px-2.5 py-2.5">
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Employer</span>
            </div>
            <div className="min-w-[118px] px-2.5 py-2.5">
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Amount (N)</span>
            </div>
            <div className="min-w-[125px] px-2.5 py-2.5">
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Date Completed</span>
            </div>
            <div className="min-w-[118px] px-2.5 py-2.5">
              <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Status</span>
            </div>
<div className="min-w-[142px] shrink-0 px-2.5 py-2.5">
                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Action</span>
            </div>
          </div>
          {initialPayments.map((payment) => (
            <div
              key={payment.id}
              className="flex items-center justify-between border-b border-neutral-90 py-2"
            >
              <div className="min-w-[150px] px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{payment.Talent}</span>
              </div>
              <div className="min-w-[143px] px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{payment.job}</span>
              </div>
              <div className="min-w-[137px] px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{payment.employerName}</span>
              </div>
              <div className="min-w-[118px] px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{formatAmount(payment.amount)}</span>
              </div>
              <div className="min-w-[125px] px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">{payment.date}</span>
              </div>
              <div className="min-w-[118px] px-2.5 py-2.5">
                <span className="text-Regular-Body-Large tracking-[0.5px] text-accent-60">{payment.status}</span>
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

        {/* Modal Mount */}
        {selectedPayment && (
          <ReviewPaymentModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onConfirm={handleConfirmPayment}
            talent={{
              name: selectedPayment.Talent,
              role: selectedPayment.job,
              bank: "Access Bank",
              accountNumber: "1234567890",
            }}
            job={{
              title: selectedPayment.job,
              employer: selectedPayment.employerName,
              salary: formatAmount(selectedPayment.amount),
              completionDate: selectedPayment.date,
              description:
                "This is a placeholder job description for " +
                selectedPayment.job +
                ".",
            }}
          />
        )}
    </div>
  );
};

export default AdminPendingPayoutsTable;
