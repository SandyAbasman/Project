/* eslint-disable react/prop-types */
import { ChevronDown, ChevronUp } from "lucide-react";
import { formatDate } from "../../../utils/date-formatter";
import CandidateTable from "./CandidateTable";

const JobRow = ({ job, isOpen, onClick, candidates }) => {
  const shortTitle = job.title?.split(" ").slice(0, 3).join(" ") ?? "N/A";

  return (
    <div className="w-full border-gray-200">
      <table className="h-auto w-full">
        <tbody>
          <tr className="h-auto w-full border-b text-Medium-Body-Small text-[#777] sm:text-Medium-Body-Medium">
            <td className="w-2/5 pl-2 text-start sm:w-1/4 sm:pl-4 md:w-1/5">
              <div className="flex items-center gap-3">
                <img
                  src={job.user?.photo || "/no_photo.jpg"}
                  className="hidden h-[2.75rem] w-[2.75rem] rounded-[6.25rem] sm:block"
                  alt="Company logo"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="text-Medium-Title-Small text-primary-10 sm:text-Medium-Title-Medium">
                    {job.user?.company_name || "N/A"}
                  </h3>
                  <p className="flex flex-col gap-1 text-Regular-Body-Small text-neutral-40 sm:text-Regular-Body-Medium">
                    <span>{job.user?.email || "N/A"}</span>
                    <span className="">
                      {job?.salary
                        ? `₦${job.salary.toLocaleString() || "---"}/Month`
                        : "N/A"}
                    </span>
                  </p>
                </div>
              </div>
            </td>
            <td className="w-1/4 text-center text-Regular-Body-Small capitalize sm:w-1/6 sm:text-Regular-Body-Medium">
              {job.status || "N/A"}
            </td>
            <td className="hidden text-center text-Regular-Body-Small sm:table-cell sm:w-1/6 sm:text-Regular-Body-Medium">
              <span className="rounded-[6.25rem] text-center text-Medium-Body-Small">
                {shortTitle}
              </span>
            </td>
            <td className="hidden text-center sm:table-cell sm:w-1/6">
              {job.applicants_count || 0}
            </td>
            <td className="hidden text-center sm:table-cell sm:w-1/5">
              {job.created_at ? formatDate(job.created_at) : "N/A"}
            </td>
            <td className="w-1/4 text-center sm:w-1/6">
              <span
                role="button"
                tabIndex={0}
                onClick={onClick}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") onClick();
                }}
                className="flex h-auto w-full cursor-pointer justify-center"
              >
                {isOpen ? <ChevronUp /> : <ChevronDown />}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      {isOpen && <CandidateTable candidates={candidates} />}
    </div>
  );
};

export default JobRow;
