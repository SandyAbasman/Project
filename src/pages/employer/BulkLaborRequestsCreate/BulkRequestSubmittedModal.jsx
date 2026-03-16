import { X, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { Modal } from "../../../components/employer/payment-history/modal";
import Button from "../../../components/Button";

const TIMELINE_STEPS = [
  { id: "pending_review", title: "Pending Review", subtitle: "Request submitted, awaiting review" },
  { id: "under_review", title: "Under Review", subtitle: "Admin is currently reviewing your request" },
  { id: "awaiting_payment", title: "Awaiting Payment", subtitle: "Payment required to proceed" },
  { id: "paid", title: "Approved", subtitle: "Request is confirmed and sourcing is in progress" },
  { id: "completed", title: "Completed", subtitle: "Laborers have been fully assigned" },
];

const STATUS_TO_LABEL = {
  pending_review: "Pending Review",
  under_review: "Under Review",
  awaiting_payment: "Awaiting Payment",
  paid: "Paid",
  completed: "Completed",
};

const BulkRequestSubmittedModal = ({ isOpen, onClose, requestId = "", status: apiStatus = "pending_review" }) => {
  const navigate = useNavigate();

  const handleViewRequests = () => {
    onClose();
    navigate("/employer/bulk-labor-requests");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="3xl" panelClassName="w-full bg-white">
      <div className="flex w-full max-w-none min-h-0 flex-col items-center justify-center gap-4 rounded-2xl bg-white px-2 md:gap-6 md:py-4 sm:px-6 md:px-8 md:max-w-[753px]">
        {/* Header: close X only, top-right per Figma 5278-22707 */}
        <div className="flex justify-end items-center self-stretch pb-4 border-b-[0.5px] border-neutral-80">
          <button
            type="button"
            onClick={handleViewRequests}
            className="rounded-md p-1 text-neutral-60 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Main content – per Figma 5278-22709: icon, title, subtitle, Request ID pill centered */}
        <div className="flex flex-col gap-4 md:gap-6">
          <div className="flex flex-col items-center gap-2 md:gap-4 text-center">
            {/* Icon per Figma 5278-22710: Success-95 background, 100px radius, 10px padding */}
            <div className="flex shrink-0 items-center justify-center gap-2.5 rounded-[100px] bg-[#E5F7E9] p-2.5">
              <img src="/images/CheckCircle.svg" alt="" className="h-8 w-8 shrink-0 object-contain" aria-hidden />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-center font-inter md:text-Medium-Headline-Medium text-Medium-Headline-Small font-semibold leading-6 tracking-[0.00938rem] text-neutral-20">
                Bulk Labor Request Submitted!
              </h2>
              <p className="text-center font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                Your request has been successfully submitted to our team
              </p>
            </div>
          </div>

          {/* Request ID pill per Figma 5278-22715 */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex w-[269px] flex-row items-center justify-center gap-2 rounded-[100px] border border-[#3B6768] bg-[#E8F1F1] md:px-2 md:py-3 px-1 py-2 font-inter">
              <span className="text-Regular-Body-Small text-neutral-40">Request ID: </span>
              <span className="font-inter text-Medium-Title-Large text-secondary-30">{requestId}</span>
            </div>
            <p className="text-center font-inter text-Medium-Body-Small">
              <span className="text-neutral-40">Status: </span>
              <span className="text-accent-50">{STATUS_TO_LABEL[apiStatus] ?? apiStatus}</span>
            </p>
          </div>

          <p className="mx-auto w-full max-w-[594px] text-center font-inter text-Regular-Body-Small md:text-Regular-Body-Medium tracking-[0.25px] text-neutral-40">
            Your bulk labor request has been submitted successfully. We will notify you as soon as
            our team starts processing your request. You can track its progress from your bulk
            labor request dashboard.
          </p>

          {/* Request Process Timeline and CTA in same section */}
          <div className="flex self-stretch flex-col items-center justify-center gap-[22px] rounded-2xl bg-[#E8F1F1] md:p-6 p-3">
            {/* Title row per Figma 5278-22726 */}
            <div className="flex w-full items-center gap-2.5 self-stretch border-b border-neutral-90 pb-2">
              <h3 className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-20">
                Request Process Timeline
              </h3>
            </div>
            <ul className="flex w-full flex-col gap-3" role="list">
              {TIMELINE_STEPS.map((step, index) => {
                const isActive = step.id === apiStatus;
                const activeIndex = TIMELINE_STEPS.findIndex((s) => s.id === apiStatus);
                const isPast = activeIndex >= 0 && index < activeIndex;
                const showCheck = isActive || isPast;
                return (
                  <li
                    key={step.id}
                    className={`flex items-start gap-4 rounded-xl p-4 shadow-sm ${
                      isActive ? "bg-secondary-40" : "border border-neutral-90 bg-white"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 shadow ${
                        isActive ? "border-neutral-80 bg-white" : "border-neutral-90 bg-[#F3F3F3]"
                      }`}
                      aria-hidden
                    >
                      {showCheck ? (
                        <img src="/images/CheckCircle.svg" alt="" className="h-4 w-4 shrink-0 object-contain" aria-hidden />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-neutral-20" strokeWidth={2} />
                      )}
                    </span>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span
                        className={
                          isActive
                            ? "text-Semi-bold-Body-Medium text-white"
                            : "text-Semi-bold-Body-Medium text-neutral-20"
                        }
                      >
                        {step.title}
                      </span>
                      <span
                        className={
                          isActive
                            ? "text-Regular-Body-Small text-secondary-98"
                            : "text-Regular-Body-Small text-neutral-40"
                        }
                      >
                        {step.subtitle}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* CTA button – same div as Request Process Timeline */}
            <div className="md:mt-6 w-full md:border-t border-neutral-90 md:pt-6">
              <Button
                type="button"
                onClick={handleViewRequests}
                className="w-full justify-center rounded-[100px] bg-primary-40 py-3 text-Medium-Body-Small font-medium text-white hover:bg-primary-50 sm:text-Medium-Body-Large"
              >
                View My Bulk Requests
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default BulkRequestSubmittedModal;
