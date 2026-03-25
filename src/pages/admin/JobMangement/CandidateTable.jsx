/* eslint-disable react/prop-types */
import { useState } from "react";
import ViewProfileModel from "./ViewProfileModel";
import { formatToNaira } from "../../../utils/date-formatter";
import {
  adminCandidateAppliedPillClassName,
  adminCandidateRejectedJobStatusPillClassName,
  formatAdminJobTableStatusLabel,
  adminJobTableStatusPillClasses,
  formatJobTitleAsTitleCase,
} from "./constants";

function formatJobSalaryForRow(job) {
  if (job == null) return "";
  const raw = job.salary;
  if (raw == null || raw === "") return "";
  const n = Number(raw);
  return Number.isFinite(n) ? formatToNaira(n) : String(raw);
}

/** From `acceptance_status` on application — Yes only when accepted. */
function candidateAcceptanceIsYes(acceptanceStatus) {
  return String(acceptanceStatus ?? "")
    .trim()
    .toLowerCase() === "accepted";
}

function candidateAcceptanceIsNo(acceptanceStatus) {
  const s = String(acceptanceStatus ?? "")
    .trim()
    .toLowerCase();
  return s === "pending" || s === "rejected";
}

const candidateStatusYesClassName =
  "font-inter text-Regular-Body-Large text-success-40";
const candidateStatusNoClassName =
  "font-inter text-Regular-Body-Large text-error-40";

const CandidateTable = ({ candidates, job }) => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  return (
    <div className="relative mt-2 w-full md:mt-6">
      {/* Mobile expanded card — Figma 1442:30428 */}
      <div className="max-md:rounded-2xl max-md:border max-md:border-neutral-95 max-md:bg-[#FDFEFE] max-md:p-4 max-md:shadow-sm">
        <table className="h-auto w-full max-md:table-auto md:table-fixed">
          <tbody>
            <tr className="h-auto w-full bg-white text-Semi-bold-Title-Small max-md:border-b max-md:border-neutral-95 max-md:bg-transparent md:border-b-0 md:text-[#5F5F5F]">
              <th className="w-[55%] py-4 pl-4 text-start align-top font-inter text-Semi-bold-Body-Medium not-italic text-primary-10 max-md:w-auto max-md:min-w-0 max-md:py-2 max-md:pl-0 max-md:pr-2 md:w-1/5 md:text-[#5F5F5F]">
                CANDIDATES
              </th>
              <th className="hidden w-1/6 text-center md:table-cell">
                JOB STATUS
              </th>
              <th className="hidden w-1/6 text-center md:table-cell">
                {"CANDIDATE'S STATUS"}
              </th>
              <th className="w-[45%] py-4 text-center align-top font-inter text-Semi-bold-Body-Medium not-italic text-primary-10 max-md:w-[7.25rem] max-md:shrink-0 max-md:whitespace-nowrap max-md:py-2 max-md:pl-3 max-md:pr-0 max-md:text-end md:w-1/5 md:text-[#5F5F5F]">
                ACTIONS
              </th>
            </tr>
          {candidates.map((candidate) => {
            const emailLine = candidate.user?.email ?? "N/A";
            const statusKey = String(candidate.status ?? "").toLowerCase();
            const jobTitle = formatJobTitleAsTitleCase(job?.title);
            const salaryLine = formatJobSalaryForRow(job);
            const mobileMeta =
              jobTitle || salaryLine ? (
                <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 break-words text-Regular-Body-Medium text-neutral-40">
                  {jobTitle ? <span>{jobTitle}</span> : null}
                  {jobTitle && salaryLine ? (
                    <span className="text-neutral-90" aria-hidden>
                      |
                    </span>
                  ) : null}
                  {salaryLine ? (
                    <span className="text-Regular-Body-Small text-neutral-60">
                      {salaryLine}
                    </span>
                  ) : null}
                </p>
              ) : (
                <p className="text-Regular-Body-Small text-neutral-40">
                  {emailLine}
                </p>
              );
            return (
              <tr
                key={candidate.id}
                className="h-auto w-full border-b border-neutral-95 text-Medium-Body-Small text-[#777] last:border-b-0"
              >
                <td className="w-[55%] py-4 pl-4 text-start align-top max-md:min-w-0 max-md:py-3 max-md:pl-0 max-md:pr-3 md:w-1/5">
                  <div className="flex items-start gap-3 md:items-center">
                    <img
                      src={candidate.user?.photo || "/no_photo.jpg"}
                      className="hidden h-11 w-11 shrink-0 rounded-[6.25rem] md:block"
                      alt="Candidate"
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:gap-1">
                      <h3 className="break-words font-inter text-Semi-bold-Body-Medium not-italic leading-snug text-[#3f3f42] md:truncate md:text-Medium-Title-Small md:text-primary-10">
                        {candidate.user?.name || "N/A"}
                      </h3>
                      <div className="max-md:hidden">
                        <p className="text-Regular-Body-Small text-neutral-40">
                          {emailLine}
                        </p>
                      </div>
                      <div className="md:hidden">{mobileMeta}</div>
                    </div>
                  </div>
                </td>
                <td className="hidden w-1/6 md:table-cell">
                  <div className="flex justify-center">
                    {statusKey === "pending" ? (
                      <span className={adminCandidateAppliedPillClassName}>
                        Applied
                      </span>
                    ) : statusKey === "rejected" ? (
                      <span
                        className={adminCandidateRejectedJobStatusPillClassName}
                      >
                        Rejected
                      </span>
                    ) : (
                      <span className={adminJobTableStatusPillClasses(job)}>
                        {formatAdminJobTableStatusLabel(job)}
                      </span>
                    )}
                  </div>
                </td>
                <td className="hidden w-1/6 md:table-cell">
                  <div className="flex justify-center">
                    {candidateAcceptanceIsYes(candidate.acceptance_status) ? (
                      <span className={candidateStatusYesClassName}>Yes</span>
                    ) : candidateAcceptanceIsNo(candidate.acceptance_status) ? (
                      <span className={candidateStatusNoClassName}>No</span>
                    ) : (
                      <span className="font-inter text-Regular-Body-Large text-neutral-40">
                        —
                      </span>
                    )}
                  </div>
                </td>
                <td className="w-[45%] py-4 text-center align-top max-md:w-[7.25rem] max-md:shrink-0 max-md:py-3 max-md:pl-0 max-md:pr-0 md:w-1/5">
                  <div className="flex justify-center max-md:justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedCandidate(candidate)}
                      className="inline-flex w-[6.5625rem] max-w-full shrink-0 items-center justify-center text-nowrap rounded-full bg-primary-40 px-4 py-1.5 font-inter text-Medium-Body-Small text-white md:w-36 md:px-4 md:text-sm"
                    >
                      <span className="md:hidden">View Profile</span>
                      <span className="hidden md:inline">Take Action</span>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
      {selectedCandidate && (
        <ViewProfileModel
          candidate={selectedCandidate}
          setViewProfile={() => setSelectedCandidate(null)}
        />
      )}
    </div>
  );
};

export default CandidateTable;
