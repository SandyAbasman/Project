/* eslint-disable react/prop-types */
import { useState } from "react";
import ViewProfileModel from "./ViewProfileModel";
import {
  adminJobCompletedStatusPillClassName,
  adminJobSuccessStatusPillClassName,
} from "./constants";

const CandidateTable = ({ candidates }) => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  return (
    <div className="relative mt-6 w-full border-gray-200 px-4">
      <table className="h-auto w-full">
        <tbody>
          <tr className="h-auto w-full bg-white text-Semi-bold-Title-Small text-[#5F5F5F]">
            <th className="w-1/2 py-4 pl-4 text-start sm:md:w-1/3 md:w-1/5">
              CANDIDATES
            </th>
            <th className="hidden text-center sm:table-cell sm:w-1/6">
              STATUS
            </th>
            <th className="hidden text-center sm:table-cell sm:w-1/6">
              DATE APPLIED
            </th>
            <th className="w-1/2 text-center sm:md:w-1/3 md:w-1/5">
              ACTIONS
            </th>
          </tr>
          {candidates.map((candidate) => {
            const shortTitle = candidate.user?.email
              ?.split(" ")
              .slice(0, 3)
              .join(" ") ?? "N/A";
            const statusKey = String(candidate.status ?? "").toLowerCase();
            return (
              <tr
                key={candidate.id}
                className="h-auto w-full border-b text-Medium-Body-Small text-[#777]"
              >
                <td className="w-1/2 py-4 pl-4 text-start sm:md:w-1/3 md:w-1/5">
                  <div className="flex items-center gap-3">
                    <img
                      src={candidate.user?.photo || "/no_photo.jpg"}
                      className="hidden h-11 w-11 rounded-[6.25rem] sm:block"
                      alt="Candidate"
                    />
                    <div className="flex flex-col gap-1">
                      <h3 className="text-Medium-Title-Small text-primary-10">
                        {candidate.user?.name || "N/A"}
                      </h3>
                      <p className="flex flex-row text-Regular-Body-Small text-neutral-40">
                        {shortTitle}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="hidden sm:table-cell sm:w-1/6">
                  <div className="flex justify-center">
                    {statusKey === "hired" ? (
                      <span className={adminJobSuccessStatusPillClassName}>
                        Hired
                      </span>
                    ) : statusKey === "completed" || statusKey === "closed" ? (
                      <span className={adminJobCompletedStatusPillClassName}>
                        Completed
                      </span>
                    ) : (
                      <span className="text-center capitalize text-Medium-Body-Small text-[#777]">
                        {candidate.status || "N/A"}
                      </span>
                    )}
                  </div>
                </td>
                <td className="hidden text-center sm:table-cell sm:w-1/6">
                  <span className="rounded-full px-4 py-2 text-sm font-semibold">
                    {candidate.created_at
                      ? new Date(candidate.created_at).toLocaleDateString()
                      : "N/A"}
                  </span>
                </td>
                <td className="w-1/2  text-center sm:md:w-1/3 md:w-1/5">
                  <button
                    type="button"
                    onClick={() => setSelectedCandidate(candidate)}
                    className="w-24 text-nowrap rounded-full bg-primary-40 py-1.5 text-white sm:w-36"
                  >
                    Take Action
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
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
