import { useState } from "react";
import { toast } from "react-toastify";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { formatToNaira } from "../../../utils/date-formatter";
import Button from "../../../components/Button";
import { EmptyState } from "../EmptyState";
import PageTitle from "../../../components/PageTitle";
import { SECTION_TITLES } from "./constants";
import { employeeNameFromPayment } from "../../../utils/employee-display-name";
import { useLazyMakePaymentForJobQuery } from "../../../redux/employerSlice";

function capitalizeWord(s) {
  const t = String(s).trim();
  if (!t) return "";
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
}

function hasRequiredSkills(payment) {
  const raw = payment?.skills;
  if (Array.isArray(raw) && raw.length) return true;
  return typeof raw === "string" && raw.trim().length > 0;
}

/** Comma-separated skills for the detail row (when required skills exist). */
function formatRequiredSkillsLine(payment) {
  const raw = payment?.skills;
  if (Array.isArray(raw) && raw.length) {
    return raw.map((s) => capitalizeWord(s)).filter(Boolean).join(", ") || "—";
  }
  if (typeof raw === "string" && raw.trim()) {
    return raw
      .split(",")
      .map((s) => capitalizeWord(s))
      .filter(Boolean)
      .join(", ");
  }
  return "—";
}

/**
 * CTA frame + Medium/Body/Small on on-primary (0.75rem / 500 / 1rem lh / 0.025rem).
 * Pill radius, py 0.375rem px 1.5rem, gap 0.625rem, stretch; ! beats Button primary md/lg.
 */
const PAYMENT_CTA_FRAME =
  "!box-border !flex w-full self-stretch !items-center !justify-center !gap-[0.625rem] !rounded-[6.25rem] !border-transparent !px-[1.5rem] !py-[0.375rem] !text-Medium-Body-Small !leading-4 !tracking-[0.025rem] text-OnPrimaryColor md:!px-[1.5rem] md:!py-[0.375rem] md:!text-Medium-Body-Small md:!leading-4 md:!tracking-[0.025rem] lg:!px-[1.5rem] lg:!py-[0.375rem] lg:!text-Medium-Body-Small lg:!leading-4 lg:!tracking-[0.025rem]";

/** Pay Now — primary-40 fill */
const PAY_NOW_CLASS = `${PAYMENT_CTA_FRAME} !bg-primary-40 hover:!bg-primary-50`;

/** Processing / muted — primary-70 (Figma 4929-3705) */
const PROCESSING_CLASS = `${PAYMENT_CTA_FRAME} !cursor-not-allowed !bg-primary-70 hover:!bg-primary-70 disabled:!opacity-100`;

/** Figma 4929-18758 — success pill: success-98 bg, success-90 border, success-40 label */
const PAYMENT_COMPLETED_BADGE_CLASS =
  "flex items-center gap-1 rounded-[100px] border border-success-90 bg-[#F5FCF7] px-2 py-1";

/** Title Case — status chip */
const CHIP_AWAITING_PAYMENT = "Awaiting Payment";
const CHIP_PAYMENT_COMPLETED = "Payment Completed";

/** Title Case — payment CTA */
const LABEL_BTN_PAY_NOW = "Pay Now";
const LABEL_BTN_PROCESSING = "Processing…";
const LABEL_BTN_PAYMENT_COMPLETE = "Payment Complete";

const JobPaymentRequestsTab = ({ paymentRequests, pagination }) => {
  const list = Array.isArray(paymentRequests) ? paymentRequests : [];
  const [payingJobId, setPayingJobId] = useState(null);
  const [triggerJobPayment] = useLazyMakePaymentForJobQuery();

  const startJobPayment = async (jobId) => {
    if (!jobId) {
      toast.error("Missing job for payment.");
      return;
    }
    setPayingJobId(jobId);
    try {
      const paystackUrl = await triggerJobPayment({ job_id: jobId }).unwrap();
      if (paystackUrl) {
        window.open(paystackUrl, "_blank");
      } else {
        toast.error("No payment link found.");
      }
    } catch {
      toast.error("Payment could not be started. Please try again.");
    } finally {
      setPayingJobId(null);
    }
  };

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
        <div className="grid items-start gap-6 md:grid-cols-2">
        {list.map((payment) => {
          const jobId = payment?.id;
          const isPaying = payingJobId != null && payingJobId === jobId;
          /** Success banner when employer payment is marked complete. */
          const showJobActiveSuccessBanner =
            payment.payment_complete === true;
          /** No Pay Now when payment flagged complete or employer already approved request. */
          const payInactiveByRule =
            payment.payment_complete === true ||
            payment?.payment_request?.employer_review === "approved";
          const isPayNowActive = !payInactiveByRule && !isPaying;
          /** Status chip: payment_complete true → completed; otherwise awaiting. */
          const showPaymentCompletedChip = payment.payment_complete === true;
          const buttonLabel = isPaying
            ? LABEL_BTN_PROCESSING
            : payment.payment_complete === true
              ? LABEL_BTN_PAYMENT_COMPLETE
              : LABEL_BTN_PAY_NOW;

          return (
            <div
              key={payment.id}
              className="flex h-fit w-full min-w-0 flex-col gap-6 rounded-lg bg-white p-6 text-left shadow-sm"
            >
              {/* Figma 4929:3613 — inner stack gap 4px; card padding & CTA gap 24px */}
              <div className="flex flex-col gap-1">
                <div className="relative w-full">
                  <div
                    className={`absolute right-0 top-0 z-10 hidden md:flex ${
                      showPaymentCompletedChip
                        ? PAYMENT_COMPLETED_BADGE_CLASS
                        : "items-center gap-1 rounded-[100px] bg-accent-95 px-2 py-1 text-accent-20"
                    }`}
                  >
                    {showPaymentCompletedChip ? (
                      <>
                        <CheckCircle2
                          className="size-5 shrink-0 text-success-40"
                          aria-hidden
                        />
                        <span className="whitespace-nowrap text-Regular-Body-Small leading-4 tracking-[0.4px] text-success-40">
                          {CHIP_PAYMENT_COMPLETED}
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="size-5 shrink-0" aria-hidden />
                        <span className="whitespace-nowrap text-Regular-Body-Small leading-4 tracking-[0.4px]">
                          {CHIP_AWAITING_PAYMENT}
                        </span>
                      </>
                    )}
                  </div>
                  {/* pr clears absolute chip (chip hidden below md) */}
                  <h3 className="w-full pr-0 text-left text-Medium-Title-Large text-primary-10 md:pr-[6.5rem] lg:pr-[10.5rem]">
                    {payment?.title || "Job"}
                  </h3>
                </div>
                <p className="text-Regular-Body-Large font-normal text-neutral-20">
                  <span>Employee:</span>
                  <span className="text-Medium-Body-Large text-neutral-20">
                    {" "}
                    {employeeNameFromPayment(payment)}
                  </span>
                </p>
                {hasRequiredSkills(payment) && (
                  <p className="text-Regular-Body-Large font-normal text-neutral-40">
                    <span>Required skill:</span>
                    <span> {formatRequiredSkillsLine(payment)}</span>
                  </p>
                )}
                <p className="text-Regular-Body-Large font-normal text-neutral-20">
                  <span>Payment: </span>
                  <span className="text-Medium-Body-Large text-primary-40">
                    {formatToNaira(payment?.salary)}
                  </span>
                </p>
              </div>
              <Button
                type="button"
                disabled={payInactiveByRule || isPaying}
                className={isPayNowActive ? PAY_NOW_CLASS : PROCESSING_CLASS}
                onClick={() => {
                  if (isPayNowActive && jobId) startJobPayment(jobId);
                }}
              >
                {buttonLabel}
              </Button>
              {showJobActiveSuccessBanner && (
                <div className="flex gap-2 rounded-lg border border-success-90 bg-[#F5FCF7] p-4 text-Regular-Body-Small text-success-40">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
                  <p>
                    The job is active. The selected candidate will be notified to begin work.
                  </p>
                </div>
              )}
            </div>
          );
        })}
        </div>
      )}
      {list.length > 0 && pagination && (
        <div className="mt-6 flex w-full items-center justify-end gap-2">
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
