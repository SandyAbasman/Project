import { toast } from "react-toastify";

/** Starts Paystack checkout for a job — same flow as notification "Make Payment". */
export async function startJobPayment(triggerJobPayment, jobId) {
  if (!jobId) {
    toast.error("No job is linked to this payment.");
    return;
  }
  try {
    const paystackUrl = await triggerJobPayment({ job_id: jobId }).unwrap();
    if (paystackUrl) {
      window.open(paystackUrl, "_blank");
    } else {
      toast.error("No payment link found.");
    }
  } catch {
    toast.error("Payment could not be started. Please try again.");
  }
}
