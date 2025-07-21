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

  return (
    <div className="rounded-xl bg-white px-6 py-4">
      <div className="">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="text-Medium-Title-Medium text-neutral-20">
            Pending Talent Payouts
          </h4>
          <Button className="!rounded-full">Export</Button>
        </div>
        <div className="w-full overflow-x-auto">
        <table className="min-w-full">
          <thead className="w-full border-b border-gray-200 bg-primary-98">
            <tr className="w-full">
              <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">Talent</th>
              <th className="hidden md:table-cell px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">Job Title</th>
              <th className="hidden md:table-cell px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">Employer</th>
              <th className="hidden md:table-cell px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">Amount (N)</th>
              <th className="hidden md:table-cell px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">Date Completed</th>
              <th className="hidden md:table-cell px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">Status</th>
              <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium text-neutral-40">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {initialPayments.map((payment) => (
              <tr key={payment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-neutral-50">
                  {payment.Talent}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-neutral-40">
                  {payment.job}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-neutral-40">
                  {payment.employerName}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-neutral-40">
                  {formatAmount(payment.amount)}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-neutral-40">
                  {payment.date}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-accent-60">
                  {payment.status}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <Button size="sm" onClick={() => handleReviewClick(payment)}>
                      Review & Pay
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            </tbody>
          </table>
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
    </div>
  );
};

export default AdminPendingPayoutsTable;
