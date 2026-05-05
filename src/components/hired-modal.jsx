import { Bell, PartyPopper, X } from "lucide-react";
import { MobileModalStackedCloseHeader } from "./MobileModalStackedCloseHeader";
import { useActOnJobOfferMutation } from "../redux/employeeSlice";
import { useGetProfileQuery } from "../redux/profileSlice";
import { toast } from "react-toastify";
import { formatJobStartDate } from "../utils/date-formatter";

export const HiredModal = ({ closeModal, setShowModal, application }) => {
  const [actOnJob, { isLoading }] = useActOnJobOfferMutation();
  const { data: profileData } = useGetProfileQuery();

  if (!application?.job) {
    return null;
  }

  const firstName = profileData?.name?.trim();
  const congratsName = firstName ? `${firstName}!` : "there!";
  const companyName = application.job.user?.company_name?.trim();
  const jobTitle = application.job.title?.trim() ?? "";

  const handleAction = async (status) => {
    try {
      await actOnJob({
        application_id: application.id,
        status: status,
      }).unwrap();
      // toast.error(`${res}`);
      toast.success(`Job ${status} successfully`);
      setShowModal(false);
      closeModal(true);
    } catch (error) {
      console.error("Failed to update job status:", error);
      // Identity (ID) verification hint removed from error copy
      toast.error(
        typeof error?.detail === "string" && error.detail.trim()
          ? error.detail
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <div
      role="presentation"
      onClick={() => setShowModal(false)}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-neutral-60/40 px-4 py-6 sm:px-6 sm:py-8"
    >
      <div
        role="dialog"
        aria-labelledby="hired-modal-title"
        className="mx-auto flex max-h-[calc(100dvh-3rem)] min-h-[min(26rem,72dvh)] w-full max-w-md flex-col gap-6 overflow-y-auto overflow-x-hidden rounded-2xl bg-white pb-6 shadow-lg sm:min-h-[28rem]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 rounded-t-2xl bg-primary-20 px-5 py-2.5 sm:px-6 sm:py-3">
          <MobileModalStackedCloseHeader
            variant="inverse"
            title={
              <div className="flex items-center gap-2">
                <Bell
                  className="size-8 shrink-0 text-neutral-100"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <p
                  id="hired-modal-title"
                  className="whitespace-nowrap text-[2rem] font-normal leading-[2.5rem] text-neutral-100"
                >
                  You&apos;ve been hired
                </p>
              </div>
            }
            onClose={() => {
              closeModal(true);
              setShowModal(false);
            }}
            closeIconClassName="size-6"
            closeButtonClassName="flex size-6 shrink-0 items-center justify-center text-neutral-100"
            className="!px-0 !pt-0"
          />
          <div className="hidden items-center justify-between md:flex">
            <div className="flex items-center gap-2">
              <Bell
                className="size-8 shrink-0 text-neutral-100"
                strokeWidth={1.5}
                aria-hidden
              />
              <p
                className="whitespace-nowrap text-[1.375rem] font-normal leading-7 text-neutral-100"
              >
                You&apos;ve been hired
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                closeModal(true);
                setShowModal(false);
              }}
              className="flex size-6 shrink-0 items-center justify-center text-neutral-100"
              aria-label="Close"
            >
              <X className="size-6" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-start justify-center gap-5 px-5 py-2 sm:px-6 sm:py-4">
          <div className="flex w-full items-center gap-2">
            <PartyPopper
              className="size-8 shrink-0 text-primary-40"
              strokeWidth={1.5}
              aria-hidden
            />
            <p className="min-w-0 text-[1.375rem] font-normal leading-7 text-neutral-40 sm:whitespace-nowrap">
              <span>Congratulations, </span>
              <span className="font-semibold text-neutral-20">
                {congratsName}
              </span>
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-1.5 text-Regular-Body-Large tracking-[0.03125rem] text-neutral-40">
            <p className="w-full leading-6">
              <span>You&apos;ve been selected for the job &quot;</span>
              <span className="font-medium text-neutral-20">{jobTitle}</span>
              <span>&quot;</span>
              {companyName ? (
                <span>{` by ${companyName}.`}</span>
              ) : (
                <span>.</span>
              )}
            </p>
            <p className="w-full leading-6">
              Please review the job details and confirm your availability.
            </p>
          </div>

          <div className="flex flex-col gap-1.5 text-Regular-Body-Large tracking-[0.03125rem]">
            <p className="leading-6">
              <span className="text-neutral-40">Start Date: </span>
              <span className="font-medium text-neutral-20">
                {formatJobStartDate(application.job)}
              </span>
            </p>
            <p className="leading-6">
              <span className="text-neutral-40">Location: </span>
              <span className="font-medium text-neutral-20">
                {application.job.location?.trim() || "—"}
              </span>
            </p>
          </div>

          <p className="w-full text-Regular-Body-Large leading-6 tracking-[0.03125rem] text-neutral-40">
            Tap Accept to confirm or Reject if you&apos;re unavailable.
          </p>
        </div>

        <div className="flex shrink-0 gap-3 px-5 sm:px-6">
          <button
            type="button"
            onClick={() => handleAction("rejected")}
            disabled={isLoading}
            className="flex flex-1 items-center justify-center rounded-full border border-error-90 bg-error-100 px-5 py-2.5 text-Medium-Body-Large font-medium text-error-40 transition-colors duration-200 ease-out hover:border-error-40 hover:bg-error-40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error-40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-error-90 disabled:hover:bg-error-100 disabled:hover:text-error-40"
          >
            {isLoading ? "Loading..." : "Reject"}
          </button>
          <button
            type="button"
            onClick={() => handleAction("accepted")}
            disabled={isLoading}
            className="flex flex-1 items-center justify-center rounded-full bg-primary-40 px-5 py-2.5 text-Medium-Body-Large font-medium text-neutral-100 transition-colors duration-200 ease-out hover:bg-primary-50 active:bg-primary-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-primary-40"
          >
            {isLoading ? "Loading..." : "Accept"}
          </button>
        </div>
      </div>
    </div>
  );
};
