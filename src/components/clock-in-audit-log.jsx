import { useEffect, useState } from "react";
import { StatusBadge } from "./status-badge";
import { Check, Clock3, X } from "lucide-react";
import EmptyClockInAuditLog from "./clock-in-audit-log-empty";
import {
  useActOnPresenceMutation,
  useGetJobPresenceMutation,
} from "../redux/employerSlice";
import { formatNigeriaTime } from "../utils/date-formatter";

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
};

const PAGE_SIZE = 10;

export default function ClockInAuditLog() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters] = useState({
    project: "All Projects",
    status: "All Statuses",
    search: "",
  });
  const [getJobPresence] = useGetJobPresenceMutation();
  const [actOnPresense] = useActOnPresenceMutation();
  const [jobPresenceData, setJobPresenceData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getJobPresence().unwrap();
        const list = Array.isArray(response) ? response : response?.results ?? response?.data ?? [];
        setJobPresenceData(list);
      } catch (error) {
        console.error("Failed to fetch job presence data:", error);
      }
    };

    fetchData();
  }, [getJobPresence]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters.project, filters.status, filters.search]);

  const handleAction = async (id, status) => {
    try {
      await actOnPresense({ attendance_id: id, status: status }).unwrap();
      setJobPresenceData((prev) =>
        prev.map((record) =>
          record.id === id ? { ...record, approval_status: status } : record,
        ),
      );
    } catch (err) {
      console.error(`Failed to update presence status to ${status}:`, err);
    }
  };

  const filteredData = jobPresenceData.filter((record) => {
    const matchesProject =
      filters.project === "All Projects" || record.project === filters.project;
    const matchesStatus =
      filters.status === "All Statuses" ||
      (record.approval_status ?? record.status) === filters.status.toLowerCase();
    const search = (filters.search || "").toLowerCase();
    const matchesSearch =
      !search ||
      (record.user?.name && record.user.name.toLowerCase().includes(search)) ||
      (record.project?.job?.title && record.project.job.title.toLowerCase().includes(search)) ||
      (record.employee && record.employee.toLowerCase().includes(search)) ||
      (record.project && typeof record.project === "string" && record.project.toLowerCase().includes(search));

    return matchesProject && matchesStatus && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredData.length / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedData = filteredData.slice(startIndex, startIndex + PAGE_SIZE);

  const PaginationControls = () => (
    <div className="mt-4 flex items-center justify-between">
      <button
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        disabled={currentPage === 1}
        className={`rounded-lg px-4 py-2 ${
          currentPage === 1
            ? "cursor-not-allowed bg-gray-200 text-gray-500"
            : "hover:bg-primary-700 bg-PrimaryColor text-white"
        }`}
      >
        Previous
      </button>

      <span className="text-Medium-Body-Large text-neutral-50">
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
        disabled={currentPage >= totalPages}
        className={`rounded-lg px-4 py-2 ${
          currentPage >= totalPages
            ? "cursor-not-allowed bg-gray-200 text-gray-500"
            : "hover:bg-primary-700 bg-PrimaryColor text-white"
        }`}
      >
        Next
      </button>
    </div>
  );

  return filteredData.length !== 0 ? (
    <div className="mt-8 min-h-screen rounded-xl bg-secondary-95 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 md:mb-8">
          <div className="mb-2 flex items-center gap-2 md:mb-3 md:gap-3">
            <Clock3 className="h-4 w-4 shrink-0 text-PrimaryColor md:h-5 md:w-5" />
            <h1 className="text-Semi-bold-Title-Medium text-neutral-20 md:text-Semi-bold-Headline-Medium">
              Clock-In Audit Log
            </h1>
          </div>
          <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
            All employee arrival times are captured and logged, regardless of
            approval status, for comprehensive audit trails.
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 md:px-6 md:py-4">
            <h2 className="text-base font-semibold text-gray-900 md:text-lg">
              Clock-In History
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-Medium-Body-Medium text-neutral-50 md:text-Medium-Body-Large">
                {filteredData.length} records
              </span>
            </div>
          </div>

          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full">
              <thead className="bg-primary-98">
                <tr>
                  <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium uppercase tracking-wider text-neutral-40">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium uppercase tracking-wider text-neutral-40">
                    Project
                  </th>
                  <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium uppercase tracking-wider text-neutral-40">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium uppercase tracking-wider text-neutral-40">
                    Request Time
                  </th>
                  <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium uppercase tracking-wider text-neutral-40">
                    Clock-out time
                  </th>
                  <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium uppercase tracking-wider text-neutral-40">
                    Approval Time
                  </th>
                  <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium uppercase tracking-wider text-neutral-40">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {paginatedData.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap px-6 py-4 text-Medium-Body-Large text-neutral-50">
                      {record?.user?.name}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                      {record?.project?.job?.title
                        .split(" ")
                        .slice(0, 3)
                        .join(" ")}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                      {formatDate(record.created_at)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                      {formatNigeriaTime(record.clock_in)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                      {record.status === "offsite"
                        ? formatNigeriaTime(record.clock_out)
                        : "--"}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                      {formatNigeriaTime(record.approval_time)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                      {record.approval_status !== "pending" ? (
                        <StatusBadge status={record.approval_status} />
                      ) : (
                        <div className="flex flex-row items-center justify-start gap-[0.2rem]">
                          <button
                            onClick={() => handleAction(record.id, "approved")}
                            className="flex h-[2.5rem] w-[3rem] items-center justify-center rounded-md bg-success-40 text-white"
                          >
                            <Check />
                          </button>
                          <button
                            onClick={() => handleAction(record.id, "rejected")}
                            className="flex h-[2.5rem] w-[3rem] items-center justify-center rounded-md bg-error-40 text-white"
                          >
                            <X />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 px-4 py-3 md:px-6 md:py-4">
            <PaginationControls />
          </div>
        </div>
      </div>
    </div>
  ) : (
    <EmptyClockInAuditLog />
  );
}
