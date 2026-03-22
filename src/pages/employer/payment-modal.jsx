import { X } from "lucide-react";
import { toast } from "react-toastify";
import { useActOnRequestPaymentMutation } from "../../redux/employerSlice";
import { formatToNaira } from "../../utils/date-formatter";
import { employeeNameFromPayment } from "../../utils/employee-display-name";

const PaymentModal = ({ payment, onClose }) => {
  const [requestPayment] = useActOnRequestPaymentMutation();

  // const [proof, setProof] = useState("");

  console.log(payment);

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
      onClose();
    }
  };

  const handleRejectPaymentRequest = async (paymentId) => {
    try {
      const response = await requestPayment({
        payment_request_id: paymentId,
        status: "rejected",
      }).unwrap();
      console.log("Payment request response:", response);
      if (response) {
        toast.success("Payment request rejected successfully!");
      } else {
        toast.error("Failed to reject payment request. Please try again.");
      }
    } catch (error) {
      console.error("Error requesting payment:", error);
      toast.error(
        error.detail || "Failed to reject payment . Please try again.",
      );
    } finally {
      onClose();
    }
  };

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
            <button onClick={onClose}>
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
          {/* <div className="mb-6">
                        <h3 className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100">Approval Notes</h3>
                        <textarea name="approval-notes" id="approval-notes" rows={4} className="w-full rounded-lg bg-transparent border border-primary-70"></textarea>
                    </div> */}

          <div className="flex flex-col gap-4 md:flex-row md:justify-between">
            <button
              className="order-2 flex-1 rounded-full border border-primary-40 bg-primary-100 px-6 py-2 text-Medium-Body-Small text-primary-40 md:order-none"
              onClick={() =>
                handleRejectPaymentRequest(payment.payment_request?.id)
              }
            >
              Reject Request
            </button>
            <button
              onClick={() =>
                handleApprovePaymentRequest(payment.payment_request?.id)
              }
              className="flex-1 rounded-full bg-primary-40 px-6 py-2 text-Medium-Body-Small text-primary-100"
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
