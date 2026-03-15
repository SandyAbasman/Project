import { AlertCircle, CheckCircle2 } from "lucide-react";
import { formatToNaira } from "../../../utils/date-formatter";
import { EmptyState } from "../EmptyState";
import { SECTION_TITLES } from "./constants";

const JobPaymentRequestsTab = ({ paymentRequests, onReviewPayment, pagination }) => {
  const list = Array.isArray(paymentRequests) ? paymentRequests : [];
  if (!list.length) {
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
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {list.map((payment) => (
          <div
            key={payment.id}
            className="flex flex-col gap-6 rounded-lg bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-Medium-Title-Large text-primary-10">
                  {payment?.title || "Job"}
                </h3>
                <div
                  className={`flex shrink-0 items-center gap-1 rounded-[100px] px-2 py-1 ${payment.payment_complete === false ? "bg-accent-95 text-accent-20" : "border border-success-90 bg-[#F5FCF7] text-success-40"}`}
                >
                  {payment.payment_complete === false ? (
                    <>
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      <span className="text-Regular-Body-Small tracking-[0.4px]">Awaiting Payment</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span className="text-Regular-Body-Small">Payment Completed</span>
                    </>
                  )}
                </div>
              </div>
              <p className="text-Regular-Body-Large tracking-[0.5px] text-neutral-20">
                <span className="leading-6">Employee:</span>
                <span className="font-medium leading-6"> {payment?.candidate_name || payment?.user?.company_name || "—"}</span>
              </p>
              <p className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                <span className="text-[#1c1c1c]">Job Title:</span> {payment?.title || "—"}
              </p>
              <p className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                <span className="text-[#1c1c1c]">Payment: </span>
                <span className="font-medium text-primary-40">{formatToNaira(payment?.salary)}</span>
              </p>
              {payment?.payment_request && (
                <>
                  <p className="text-Regular-Body-Large text-neutral-40">
                    <span className="text-neutral-10">Employer Status: </span>
                    <span
                      className={`capitalize ${payment?.payment_request?.employer_review === "rejected" ? "text-error-60" : payment?.payment_request?.employer_review === "pending" ? "text-accent-60" : "text-success-40"}`}
                    >
                      {payment?.payment_request?.employer_review}
                    </span>
                  </p>
                  <p className="text-Regular-Body-Large text-neutral-40">
                    <span className="text-neutral-10">Admin Status: </span>
                    <span
                      className={`capitalize ${payment?.payment_request?.admin_review === "rejected" ? "text-error-60" : payment?.payment_request?.admin_review === "pending" ? "text-accent-60" : "text-success-40"}`}
                    >
                      {payment?.payment_request?.admin_review}
                    </span>
                  </p>
                </>
              )}
            </div>
            <button
              disabled={
                payment.payment_request === null ||
                payment.status === "active" ||
                payment?.payment_request?.employer_review === "approved"
              }
              className={`w-full rounded-[100px] px-6 py-1.5 text-Medium-Body-Small tracking-[0.4px] text-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-70 ${payment?.payment_complete === true || payment?.payment_request?.employer_review === "approved" || payment.payment_request === null ? "bg-primary-70" : "bg-primary-40 hover:bg-primary-50"}`}
              onClick={() =>
                payment.payment_complete === false ? onReviewPayment(payment) : null
              }
            >
              {payment?.payment_complete === false ? "Pay Now" : "Processing..."}
            </button>
            {payment?.payment_complete === true && (
              <div className="flex gap-2 rounded-lg border border-success-90 bg-[#F5FCF7] p-4 text-Regular-Body-Small text-success-40">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <p>Job is now active. The selected candidate will be notified to begin work.</p>
              </div>
            )}
          </div>
        ))}
      </div>
      {pagination && (
        <div className="mt-6 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
          <button
            type="button"
            disabled={!pagination.hasPrev}
            onClick={pagination.onPrev}
            className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-Regular-Body-Small text-neutral-40">
            Page {pagination.page + 1} of {pagination.totalPages}
          </span>
          <button
            type="button"
            disabled={!pagination.hasNext}
            onClick={pagination.onNext}
            className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default JobPaymentRequestsTab;
