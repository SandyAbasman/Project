import { AlertCircle, CheckCircle2 } from "lucide-react";
import { formatToNaira } from "../../../utils/date-formatter";
import Button from "../../../components/Button";
import { EmptyState } from "../EmptyState";
import PageTitle from "../../../components/PageTitle";
import { SECTION_TITLES } from "./constants";

/** Figma job payment card: headline is trade/skill when present, else job title. */
function paymentCardHeadline(payment) {
  const raw = payment?.skills;
  let first = "";
  if (Array.isArray(raw) && raw.length) {
    first = String(raw[0]).trim();
  } else if (typeof raw === "string" && raw.trim()) {
    first = raw.split(",")[0]?.trim() ?? "";
  }
  if (first) {
    return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
  }
  return payment?.title || "Job";
}

const JobPaymentRequestsTab = ({ paymentRequests, onReviewPayment, pagination }) => {
  const list = Array.isArray(paymentRequests) ? paymentRequests : [];

  return (
    <div className="mb-6 text-left">
      <PageTitle
        className="mb-6 md:!px-0"
        tittle={SECTION_TITLES.JOB_PAYMENT}
        subTitle={SECTION_TITLES.JOB_PAYMENT_DESC}
      />
      {!list.length ? (
        <div className="h-auto w-full">
          <EmptyState img="/images/emptyJob.svg" description="No payment available" />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
        {list.map((payment) => {
          const payCtaDisabled =
            payment.payment_request === null ||
            payment.status === "active" ||
            payment?.payment_request?.employer_review === "approved";
          const payCtaMuted =
            payment?.payment_complete === true ||
            payment?.payment_request?.employer_review === "approved" ||
            payment.payment_request === null;

          return (
            <div
              key={payment.id}
              className="flex flex-col gap-6 rounded-lg bg-white p-6 text-left shadow-sm"
            >
              {/* Figma 4929:3613 — inner stack gap 4px; card padding & CTA gap 24px */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="min-w-0 flex-1 text-Medium-Title-Large leading-7 text-primary-10">
                    {paymentCardHeadline(payment)}
                  </h3>
                  <div
                    className={`flex shrink-0 items-center gap-1 rounded-[100px] px-2 py-1 ${payment.payment_complete === false ? "bg-accent-95 text-accent-20" : "border border-success-90 bg-[#F5FCF7] text-success-40"}`}
                  >
                    {payment.payment_complete === false ? (
                      <>
                        <AlertCircle className="size-5 shrink-0" aria-hidden />
                        <span className="whitespace-nowrap text-Regular-Body-Small leading-4 tracking-[0.4px]">
                          Awaiting Payment
                        </span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="size-5 shrink-0" aria-hidden />
                        <span className="whitespace-nowrap text-Regular-Body-Small leading-4 tracking-[0.4px]">
                          Payment Completed
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <p className="text-Regular-Body-Large leading-6 tracking-[0.5px] text-neutral-20">
                  <span>Employee:</span>
                  <span className="font-medium">
                    {" "}
                    {payment?.candidate_name || payment?.user?.company_name || "—"}
                  </span>
                </p>
                <p className="text-Regular-Body-Large leading-6 tracking-[0.5px] text-neutral-40">
                  <span className="text-neutral-10">Job Title:</span>
                  <span className="font-normal"> {payment?.title || "—"}</span>
                </p>
                <p className="text-Regular-Body-Large leading-6 tracking-[0.5px] text-neutral-40">
                  <span className="text-neutral-10">Payment: </span>
                  <span className="font-medium text-primary-40">
                    {formatToNaira(payment?.salary)}
                  </span>
                </p>
              </div>
              <Button
                type="button"
                disabled={payCtaDisabled}
                className={`!flex w-full self-stretch items-center justify-center !gap-[0.625rem] !rounded-[6.25rem] !px-[1.5rem] !py-[0.375rem] text-Medium-Body-Small tracking-[0.4px] text-OnPrimaryColor disabled:cursor-not-allowed disabled:opacity-70 md:!py-[0.375rem] md:!text-Medium-Body-Small lg:!py-[0.375rem] ${payCtaMuted ? "!bg-primary-70 hover:!bg-primary-70" : "!bg-primary-40 hover:!bg-primary-50"}`}
                onClick={() =>
                  payment.payment_complete === false ? onReviewPayment(payment) : undefined
                }
              >
                {payment?.payment_complete === false ? "Pay Now" : "Processing..."}
              </Button>
              {payment?.payment_complete === true && (
                <div className="flex gap-2 rounded-lg border border-success-90 bg-[#F5FCF7] p-4 text-Regular-Body-Small text-success-40">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
                  <p>Job is now active. The selected candidate will be notified to begin work.</p>
                </div>
              )}
            </div>
          );
        })}
        </div>
      )}
      {list.length > 0 && pagination && (
        <div className="mt-6 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
          <Button
            type="button"
            variant="outline"
            disabled={!pagination.hasPrev}
            onClick={pagination.onPrev}
          >
            Previous
          </Button>
          <span className="text-Regular-Body-Small text-neutral-40">
            Page {pagination.page + 1} of {pagination.totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            disabled={!pagination.hasNext}
            onClick={pagination.onNext}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

export default JobPaymentRequestsTab;
