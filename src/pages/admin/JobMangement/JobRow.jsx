/* eslint-disable react/prop-types */
import { ChevronDown, ChevronUp } from "lucide-react";
import Loading from "../../../components/Loading";
import CandidateTable from "./CandidateTable";
import {
  formatAdminJobTableStatusLabel,
  adminJobTableStatusPillClasses,
  formatJobTitleAsTitleCase,
  formatSubmittedIsoDate,
} from "./constants";

const JobRow = ({ job, isOpen, onClick, candidates, isLoadingCandidates }) => {
  const experienceLabel =
    job?.years_of_experience ??
    job?.experience_years ??
    job?.experience ??
    null;
  // ID verification badge — disabled (employer “verified” tick no longer uses id_verification_status)
  // const idVerificationSuccess =
  //   String(job?.user?.id_verification_status ?? "")
  //     .trim()
  //     .toLowerCase() === "success";
  const isPaid = job?.payment_complete === true;
  const isVerified =
    // idVerificationSuccess ||
    Boolean(job?.user?.is_verified) ||
    Boolean(job?.user?.verified) ||
    Boolean(job?.user?.company_verified);

  return (
    <div className="w-full border-b border-neutral-95">
      <table className="h-auto w-full min-w-0 table-fixed sm:min-w-[640px] md:min-w-[834px]">
        <tbody>
          <tr className="h-auto w-full text-Medium-Body-Small text-neutral-40 sm:text-Medium-Body-Medium">
            <td className="w-2/5 p-2.5 py-2 pl-2 text-start align-middle sm:pl-4 md:w-[230px]">
              <div className="flex min-w-0 items-center justify-between gap-2 sm:gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <img
                    src={job?.user?.photo || "/no_photo.jpg"}
                    className="hidden h-[2.75rem] w-[2.75rem] shrink-0 rounded-[2.26381rem] bg-neutral-90 object-cover md:block"
                    alt=""
                  />
                  <div className="flex min-w-0 flex-col gap-1">
                    <div className="flex min-w-0 items-center gap-1">
                      <span className="truncate font-inter text-Medium-Title-Medium not-italic text-primary-10">
                        {job?.user?.company_name || "N/A"}
                      </span>
                      {isVerified ? (
                        <img
                          src="/images/checkBlue.svg"
                          alt="Verified employer"
                          width={16}
                          height={16}
                          className="size-4 shrink-0"
                        />
                      ) : null}
                    </div>
                    <p className="truncate font-inter text-Regular-Body-Medium not-italic text-neutral-40">
                      {job?.user?.email || "N/A"}
                    </p>
                  </div>
                </div>
                {isPaid ? (
                  <img
                    src="/images/Paid_badge.png"
                    alt="Paid"
                    width={88}
                    height={88}
                    className="pointer-events-none h-9 w-auto max-w-[3.25rem] shrink-0 select-none object-contain sm:h-10 sm:max-w-[3.75rem] md:h-12 md:max-w-[4.5rem]"
                  />
                ) : null}
              </div>
            </td>
            <td className="w-1/4 p-2.5 py-2 text-center align-middle md:h-12 md:w-[124px]">
              <span
                className={`${adminJobTableStatusPillClasses(job)} max-md:!h-7 max-md:!min-h-[1.75rem] max-md:!w-[6.5rem] max-md:!max-w-[6.5rem] max-md:!gap-0 max-md:!p-2 max-md:!text-xs max-md:!leading-snug`}
              >
                {formatAdminJobTableStatusLabel(job)}
              </span>
            </td>
            <td className="hidden p-2.5 py-2 text-center align-middle md:table-cell md:h-12 md:w-[116px]">
              <div className="flex flex-col items-center gap-1">
                <span className="font-inter text-Medium-Body-Medium not-italic text-primary-10">
                  {formatJobTitleAsTitleCase(job.title) || "N/A"}
                </span>
                {experienceLabel != null && experienceLabel !== "" ? (
                  <span className="text-Regular-Body-Medium text-neutral-40">
                    {typeof experienceLabel === "number"
                      ? `${experienceLabel} years`
                      : String(experienceLabel)}
                  </span>
                ) : null}
              </div>
            </td>
            <td className="hidden p-2.5 py-2 text-center align-middle text-Medium-Title-Medium text-primary-10 md:table-cell md:w-[131px]">
              {job.applicants_count ?? 0}
            </td>
            <td className="hidden p-2.5 py-2 text-center align-middle font-inter text-Regular-Title-Medium not-italic text-primary-10 md:table-cell md:w-[123px]">
              {formatSubmittedIsoDate(job.created_at)}
            </td>
            <td className="w-1/4 p-2.5 py-2 text-center align-middle md:w-[110px]">
              <span
                role="button"
                tabIndex={0}
                onClick={onClick}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") onClick();
                }}
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-primary-10 hover:bg-primary-98"
                aria-expanded={isOpen}
                aria-label={isOpen ? "Collapse row" : "Expand row"}
              >
                {isOpen ? (
                  <ChevronUp className="size-5" aria-hidden />
                ) : (
                  <ChevronDown className="size-5" aria-hidden />
                )}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      {isOpen && isLoadingCandidates ? (
        <div className="flex justify-center py-8">
          <Loading />
        </div>
      ) : null}
      {isOpen && !isLoadingCandidates ? (
        <CandidateTable candidates={candidates} job={job} />
      ) : null}
    </div>
  );
};

export default JobRow;
