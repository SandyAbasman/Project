import { Info, Check } from "lucide-react";
import { formatToNaira } from "../../../utils/date-formatter";
import { EmptyState } from "../EmptyState";
import { SECTION_TITLES } from "./constants";

const TalentPaymentRequestsTab = ({ paymentRequests, onReviewPayment, pagination }) => {
  const list = Array.isArray(paymentRequests) ? paymentRequests : [];
  if (!list.length) {
    return (
      <div className="h-auto w-full">
        <EmptyState img="/images/emptyJob.svg" description="No payment available" />
      </div>
    );
  }

  const sortedPayments = list
    .slice()
    .sort((a, b) => {
      const aCompleted = a.status === "completed";
      const bCompleted = b.status === "completed";
      if (aCompleted && !bCompleted) return -1;
      if (!aCompleted && bCompleted) return 1;
      return 0;
    });

  return (
    <div className="mb-6">
      <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
        {SECTION_TITLES.TALENT_PAYMENT}
      </h1>
      <p className="mt-1 text-Regular-Body-Large text-neutral-40">
        {SECTION_TITLES.TALENT_PAYMENT_DESC}
      </p>
      <div className="grid gap-[2rem] md:grid-cols-2 mt-4">
        {sortedPayments.map((payment) => (
          <div
            key={payment.id}
            className="rounded-xl bg-white p-6 shadow-lg"
          >
            <div className="flex flex-col items-start md:flex-row-reverse md:justify-between">
              <div
                className={`rounded-full p-3 ${payment.status === "active" ? "bg-accent-95" : "bg-success-90"} hidden items-center justify-center md:flex`}
              >
                {payment.status === "active" ? (
                  <Info className="h-5 w-5 text-[#343330]" />
                ) : (
                  <Check className="h-5 w-5 text-[#343330]" />
                )}
              </div>
              <div className="text-Regular-Body-Large">
                <p className="mb-1 text-Medium-Body-Large">
                  <span className="text-neutral-20">Employee:</span>{" "}
                  {payment?.user?.company_name}
                </p>
                <p className="mb-1 text-neutral-40">
                  <span className="text-neutral-10">Job Title:</span>{" "}
                  {payment?.title}
                </p>
                <p className="mb-1">
                  <span className="text-neutral-10"> Job Status:</span>{" "}
                  <span
                    className={`${payment.status === "active" ? "text-accent-70" : "text-success-50"} capitalize`}
                  >
                    {payment.status === "active" ? "Ongoing" : "Completed"}
                  </span>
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
            <div className="mt-4 flex justify-end">
              <button
                disabled={
                  payment.payment_request === null ||
                  payment.status === "active" ||
                  payment?.payment_request?.employer_review === "approved"
                }
                className={`rounded-full px-4 py-2 text-Medium-Body-Small text-primary-100 ${payment?.status === "active" || payment?.payment_request?.employer_review === "approved" || payment.payment_request === null ? "cursor-not-allowed bg-primary-70 text-white" : payment?.status === "completed" ? "bg-primary-40" : ""}`}
                onClick={() =>
                  payment.status === "completed"
                    ? onReviewPayment(payment)
                    : null
                }
              >
                {!payment?.payment_request ? (
                  <span>
                    {payment?.status === "completed"
                      ? "Review Payment"
                      : payment?.status === "active"
                        ? "Review Payment"
                        : ""}
                  </span>
                ) : (
                  <span>
                    {payment?.payment_request?.employer_review === "pending"
                      ? "Review Payment"
                      : "Review Payment"}
                  </span>
                )}
              </button>
            </div>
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

export default TalentPaymentRequestsTab;
