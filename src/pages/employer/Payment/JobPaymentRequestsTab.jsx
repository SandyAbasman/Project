import { Info, CheckCircle2 } from "lucide-react";
import { formatToNaira } from "../../../utils/date-formatter";
import { EmptyState } from "../EmptyState";
import { SECTION_TITLES } from "./constants";

const JobPaymentRequestsTab = ({ paymentRequests, onReviewPayment }) => {
  if (!paymentRequests) {
    return (
      <div className="h-auto w-full">
        <EmptyState img="/images/emptyJob.svg" description="No payment available" />
      </div>
    );
  }

  return (
    <div className="mb-6">
      <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
        {SECTION_TITLES.JOB_PAYMENT}
      </h1>
      <p className="mt-1 text-Regular-Body-Large text-neutral-40">
        {SECTION_TITLES.JOB_PAYMENT_DESC}
      </p>
      <div className="grid gap-[2rem] md:grid-cols-2 mt-4">
        {paymentRequests.map((payment) => (
          <div
            key={payment.id}
            className="rounded-xl bg-white p-6 shadow"
          >
            <div className="flex flex-col items-start md:flex-row-reverse md:justify-between">
              <div
                className={`rounded-full px-3 py-2 ${payment.payment_complete === false ? "bg-accent-95 text-accent-20" : "bg-[#F5FCF7] border-success-90 border text-success-40"} hidden items-center justify-center md:flex`}
              >
                {payment.payment_complete === false ? (
                  <div className="flex items-center justify-center gap-2">
                    <Info className="h-5 w-5" />
                    <p>Awaiting Payment</p>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="h-5 w-5" />
                    <p>Payment Completed</p>
                  </div>
                )}
              </div>
              <div className="text-Regular-Body-Large">
                <p className="mb-1 text-Medium-Body-Large">
                  <span className="text-neutral-20">Employee:</span>{" "}
                  {payment?.candidate_name || payment?.user?.company_name}
                </p>
                <p className="mb-1 text-neutral-40">
                  <span className="text-neutral-10">Job Title:</span>{" "}
                  {payment?.title}
                </p>
                <p className="text-neutral-40">
                  <span className="text-neutral-10">Payment:</span>{" "}
                  {formatToNaira(payment?.salary)}
                </p>
                {payment?.payment_request && (
                  <>
                    <p className="text-neutral-40">
                      <span className="text-neutral-10">
                        {`Employer Status: `}
                      </span>
                      <span
                        className={`${payment?.payment_request?.employer_review === "rejected" ? "text-error-60" : payment?.payment_request?.employer_review === "pending" ? "text-accent-60" : "text-success-40"} capitalize`}
                      >
                        {payment?.payment_request?.employer_review}
                      </span>
                    </p>
                    <p className="text-neutral-40">
                      <span className="text-neutral-10">Admin Status: </span>
                      <span
                        className={`${payment?.payment_request?.admin_review === "rejected" ? "text-error-60" : payment?.payment_request?.admin_review === "pending" ? "text-accent-60" : "text-success-40"} capitalize`}
                      >
                        {payment?.payment_request?.admin_review}
                      </span>
                    </p>
                  </>
                )}
              </div>
            </div>
            <div className="mt-14 flex">
              <button
                disabled={
                  payment.payment_request === null ||
                  payment.status === "active" ||
                  payment?.payment_request?.employer_review === "approved"
                }
                className={`rounded-full !w-full px-4 py-3 text-Medium-Body-Small text-primary-100 ${payment?.payment_complete === true || payment?.payment_request?.employer_review === "approved" || payment.payment_request === null ? "cursor-not-allowed bg-primary-70 text-white" : payment?.payment_complete === false ? "bg-primary-40" : ""}`}
                onClick={() =>
                  payment.payment_complete === false
                    ? onReviewPayment(payment)
                    : null
                }
              >
                {payment?.payment_complete === false ? (
                  <span>Pay Now</span>
                ) : (
                  <span>Processing...</span>
                )}
              </button>
            </div>
            <div className="flex gap-2 p-4 text-success-40 text-Regular-Body-Small bg-[#F5FCF7] mt-4 border border-success-90 rounded-lg">
              <CheckCircle2 className="h-4 w-4" />
              <p>Job is now active. The selected candidate will be notified to begin work.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobPaymentRequestsTab;
