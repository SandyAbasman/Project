import { useState } from "react";
import { formatAmount, formatDate } from "../utils/date-formatter";
import { Button } from "./employer/payment-history/button";
import { ReviewPaymentModal } from "./admin-review-payment-modal"; 
import { useActOnRequestPaymentMutation } from "../redux/employerSlice";


const AdminPendingPayoutsTable = ({ data }) => {
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [requestPayment] = useActOnRequestPaymentMutation();

  const handleReviewClick = (payment) => {
    setSelectedPayment(payment);
    setIsModalOpen(true);
  };


  const handleApprovePaymentRequest = async (paymentId) => {

    try {
      const response = await requestPayment({
        payment_request_id: paymentId,
        status: "approved",
      }).unwrap();
      console.log("Payment request response:", response);
      if (response) {
        toast.success("Payment request  accpeted successfully!");
      } else {
        toast.error("Failed to approve payment. Please try again.");
      }
    } catch (error) {
      console.error("Error requesting payment:", error);
      toast.error(
        error.detail || "Failed to approve payment. Please try again.",
      );
    } finally {
      handleCloseModal();
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPayment(null);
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
            {data.map((payment) => (
              <tr key={payment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-neutral-50">
                  {payment.user.name} {payment.user.last_name}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-neutral-40">
                  {payment.job.title}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-neutral-40">
                  {payment.user.company_name || "N/A"}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-neutral-40">
                  {formatAmount(payment.job.salary)}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-neutral-40">
                  {formatDate(payment.created_at)}
                </td>
                <td className="hidden md:table-cell px-6 py-4 text-sm text-accent-60">
                  {payment.payment_complete === true ? "Paid" : "Pending"}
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
            onConfirm={() => handleApprovePaymentRequest(selectedPayment.id)}
            talent={{
              name: selectedPayment.user.name,
              role: selectedPayment.job.title,
              bank: "Access Bank",
              accountNumber: "1234567890",
            }}
            job={{
              title: selectedPayment.job.title,
              employer: selectedPayment.user.company_name,
              salary: formatAmount(selectedPayment.job.salary),
              completionDate: formatDate(selectedPayment.created_at),
              description:
                "This is a placeholder job description for " +
                selectedPayment.job.title +
                ".",
            }}
          />
        )}
      </div>
    </div>
  );
};

export default AdminPendingPayoutsTable;
