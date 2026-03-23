import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import { useActOnRequestPaymentMutation } from "../../redux/employerSlice";
import { formatToNaira } from "../../utils/date-formatter";
import { employeeNameFromPayment } from "../../utils/employee-display-name";
import SuccessModal from "./SuccessModal";

const SUCCESS_COPY = {
  approved: "Payment Approved Successfully!",
  rejected: "Payment Request Rejected Successfully!",
};

const TOAST_COPY = {
  approved: "Payment approved successfully!",
  rejected: "Payment request rejected successfully!",
};

const PaymentModal = ({ payment, onClose }) => {
  const [requestPayment, { isLoading }] = useActOnRequestPaymentMutation();
  const [outcome, setOutcome] = useState(null);

  const paymentRequestId = payment?.payment_request?.id;

  const runAct = async (status) => {
    if (paymentRequestId == null) {
      toast.error("Missing payment request. Cannot update.");
      return;
    }
    try {
      await requestPayment({
        payment_request_id: paymentRequestId,
        status,
      }).unwrap();
      toast.success(TOAST_COPY[status]);
      setOutcome(status);
    } catch (error) {
      console.error("Error updating payment request:", error);
      const detail =
        error?.data?.detail ??
        error?.data?.message ??
        (typeof error?.data === "string" ? error.data : null);
      toast.error(
        detail ||
          (status === "approved"
            ? "Failed to approve payment. Please try again."
            : "Failed to reject payment request. Please try again."),
      );
    }
  };

  const handleApprovePaymentRequest = () => runAct("approved");
  const handleRejectPaymentRequest = () => runAct("rejected");

  if (outcome) {
    return (
      <SuccessModal
        onClose={onClose}
        description={SUCCESS_COPY[outcome]}
      />
    );
  }

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>

      <div className="fixed left-1/2 top-1/2 z-50 w-[98%] -translate-x-1/2 -translate-y-1/2 md:w-auto lg:pl-[12rem]">
        <div className="w-full rounded-xl bg-primary-20 p-6 lg:w-[600px]">
          <div className="mb-6 flex w-full items-start justify-between border-b border-b-[#B3B3B3]">
            <h1 className="mb-4 text-Semi-bold-Title-Medium text-primary-100 md:text-Semi-bold-Headline-Small">
              Review Payment Request
            </h1>
            <button type="button" onClick={onClose}>
              <X className="text-primary-100" />
            </button>
          </div>

          <div className="mb-6">
            <p className="mb-1 text-Regular-Body-Small text-neutral-90 md:text-Regular-Body-Large">
              <span className="text-neutral-98">Employee:</span>
              {employeeNameFromPayment(payment)}
            </p>
            <p className="mb-1 text-Regular-Body-Small text-neutral-90 md:text-Regular-Body-Large">
              <span className="text-neutral-98">Job Title:</span>{" "}
              {payment?.title}
            </p>
            <p className="mb-1 text-Regular-Body-Small text-neutral-90 md:text-Regular-Body-Large">
              <span className="text-neutral-98">Status:</span>{" "}
              <span
                className={
                  payment?.status === "active"
                    ? "text-accent-70"
                    : "text-success-50"
                }
              >
                {payment?.status === "active" ? "Ongoing" : "Completed"}
              </span>
            </p>
            <p className="text-Regular-Body-Small text-neutral-90 md:text-Regular-Body-Large">
              <span className="text-neutral-98">Payment:</span>{" "}
              {formatToNaira(payment?.salary)}
            </p>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:justify-between">
            <button
              type="button"
              disabled={isLoading}
              className="order-2 flex-1 rounded-full border border-primary-40 bg-primary-100 px-6 py-2 text-Medium-Body-Small text-primary-40 disabled:opacity-60 md:order-none"
              onClick={handleRejectPaymentRequest}
            >
              Reject Request
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={handleApprovePaymentRequest}
              className="flex-1 rounded-full bg-primary-40 px-6 py-2 text-Medium-Body-Small text-primary-100 disabled:opacity-60"
            >
              Approve & Release Payment
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentModal;
