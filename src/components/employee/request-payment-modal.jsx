// import { useState } from "react";
import { X } from "lucide-react";
import { useRequestPaymentMutation } from "../../redux/employeeSlice";
import { toast } from "react-toastify";
import { formatToNaira } from "../../utils/date-formatter";

const EmployeePaymentModal = ({ payment, onClose }) => {
  const [requestPayment] = useRequestPaymentMutation();
  // const [proof, setProof] = useState("");

  const handlePaymentRequest = async (jobId) => {
    try {
      const response = await requestPayment({
        job_id: jobId,
        status: "approved",
      }).unwrap();
      console.log("Payment request response:", response);
      if (response) {
        toast.success("Payment request submitted successfully!");
      } else {
        toast.error("Failed to submit payment request. Please try again.");
      }
    } catch (error) {
      console.error("Error requesting payment:", error);
      toast.error(
        error.detail || "Failed to submit payment request. Please try again.",
      );
    } finally {
      onClose();
    }
  };

  if (!payment) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>

      <div className="fixed left-1/2 top-1/2 z-50 mx-auto w-11/12 max-w-lg -translate-x-1/2 -translate-y-1/2 lg:max-w-[800px] lg:pl-[12rem]">
        <div className="rounded-xl bg-primary-20 p-4 md:p-6">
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
                {payment?.status === "active" ? "Ongoing" : payment?.status}
              </span>
            </p>
            <p className="text-Regular-Body-Small text-neutral-90 md:text-Regular-Body-Large">
              <span className="text-neutral-98">Payment:</span>{" "}
              {formatToNaira(payment.salary)}
            </p>
          </div>

          {/* <div className="mb-6">
                        <h3 className="text-Medium-Body-Small md:text-Medium-Body-Large mb-1 text-primary-100">Proof of Work (URL or Description)</h3>
                        <textarea
                            name="proof"
                            id="proof"
                            rows={4}
                            value={proof}
                            onChange={(e) => setProof(e.target.value)}
                            className="w-full rounded-lg bg-transparent border border-primary-70 text-primary-100 p-2 focus:outline-none focus:border-primary-40 focus:ring-1 focus:ring-primary-40"
                        ></textarea>
                    </div> */}

          <div className="flex justify-center md:justify-end">
            <button
              className="rounded-full bg-primary-40 px-6 py-2 text-Medium-Body-Small text-primary-100"
              onClick={() => handlePaymentRequest(payment?.id)}
            >
              Submit Payment Request
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeePaymentModal;
