import { Info, CheckCircle2 } from "lucide-react";
import { formatToNaira } from "../../../utils/date-formatter";
import Button from "../../../components/Button";
import { EmptyState } from "../EmptyState";
import PageTitle from "../../../components/PageTitle";
import { SECTION_TITLES } from "./constants";
import { employeeNameFromPayment } from "../../../utils/employee-display-name";

/** Figma 4954-26306 — Review Payment (unchanged layout). */
const TALENT_REVIEW_BTN_BASE =
  "!box-border !inline-flex !w-auto !shrink-0 !items-center !justify-center !gap-2.5 !rounded-[6.25rem] !border-transparent !px-6 !py-1.5 !text-Medium-Body-Small !leading-4 !tracking-[0.4px] text-OnPrimaryColor";
const TALENT_REVIEW_BTN_ACTIVE = `${TALENT_REVIEW_BTN_BASE} !bg-primary-40 hover:!bg-primary-50`;
const TALENT_REVIEW_BTN_DISABLED = `${TALENT_REVIEW_BTN_BASE} !cursor-not-allowed !bg-primary-70 hover:!bg-primary-70 disabled:!opacity-100`;

const TalentPaymentRequestsTab = ({ paymentRequests, onReviewPayment, pagination }) => {
  const list = Array.isArray(paymentRequests) ? paymentRequests : [];

  return (
    <div className="mb-6 text-left">
      <PageTitle
        className="mb-6 md:!px-0"
        tittle={SECTION_TITLES.TALENT_PAYMENT}
        subTitle={SECTION_TITLES.TALENT_PAYMENT_DESC}
      />
      {!list.length ? (
        <div className="h-auto w-full">
          <EmptyState img="/images/emptyJob.svg" description="No payment available" />
        </div>
      ) : (
        <div className="grid items-start gap-6 md:grid-cols-2">
          {list.map((payment) => {
            const isActive = payment.status === "active";
            const isCompleted = payment.status === "completed";
            /** Completed job + payout flag: always allow Review (overrides missing request / prior employer approval). */
            const completedAndPaidOut =
              isCompleted && payment.payment_complete === true;
            const reviewDisabled =
              isActive ||
              (!completedAndPaidOut &&
                (payment.payment_request === null ||
                  payment?.payment_request?.employer_review === "approved"));

            return (
              <div
                key={payment.id}
                className="flex h-fit w-full min-w-0 flex-col rounded-lg bg-white p-6 text-left shadow-sm"
              >
                {/* Same stack as JobPaymentRequestsTab; circle chip unchanged (4954-26304). */}
                <div className="flex flex-col gap-1">
                  <div className="relative w-full">
                    <div
                      className={`absolute right-0 top-0 z-10 flex size-[52px] shrink-0 items-center justify-center rounded-full p-2.5 ${
                        isActive ? "bg-accent-95" : "bg-success-90"
                      }`}
                      aria-hidden
                    >
                      {isActive ? (
                        <Info className="size-8 text-primary-10" strokeWidth={2} />
                      ) : (
                        <CheckCircle2 className="size-8 text-primary-10" strokeWidth={2} />
                      )}
                    </div>
                    <h3 className="w-full pr-[3.75rem] text-left text-Medium-Title-Large text-primary-10 sm:pr-16">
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
                  <p className="text-Regular-Body-Large font-normal text-neutral-20">
                    <span>Status:</span>{" "}
                    <span
                      className={`text-Medium-Body-Large capitalize ${isActive ? "text-accent-70" : "text-success-50"}`}
                    >
                      {isActive ? "Ongoing" : "Completed"}
                    </span>
                  </p>
                  <p className="text-Regular-Body-Large font-normal text-neutral-20">
                    <span>Payment: </span>
                    <span className="text-Medium-Body-Large text-primary-40">
                      {formatToNaira(payment?.salary)}
                    </span>
                  </p>
                </div>
                <div className="mt-4 flex w-full justify-end">
                  <Button
                    type="button"
                    disabled={reviewDisabled}
                    className={reviewDisabled ? TALENT_REVIEW_BTN_DISABLED : TALENT_REVIEW_BTN_ACTIVE}
                    onClick={() => {
                      if (!reviewDisabled && isCompleted) onReviewPayment?.(payment);
                    }}
                  >
                    Review Payment
                  </Button>
                </div>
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

export default TalentPaymentRequestsTab;
