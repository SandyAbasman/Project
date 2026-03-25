import { useEffect, useMemo, useState } from "react";
import { StatusBadge } from "./status-badge";
import { Check, ChevronDown, Clock3, Search, X } from "lucide-react";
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

const STATUS_FILTER_OPTIONS = [
  { value: "All Statuses", label: "All Statuses" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export default function ClockInAuditLog() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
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

  const projectOptions = useMemo(() => {
    const titles = new Set();
    jobPresenceData.forEach((r) => {
      const t = r?.project?.job?.title;
      if (t) titles.add(t);
      if (typeof r.project === "string" && r.project) titles.add(r.project);
    });
    return ["All Projects", ...Array.from(titles).sort()];
  }, [jobPresenceData]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters.project, filters.status, filters.search]);

  const handleViewAllMobile = () => {
    setFilters({
      project: "All Projects",
      status: "All Statuses",
      search: "",
    });
    setCurrentPage(1);
  };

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
    const jobTitle = record?.project?.job?.title;
    const projectLabel =
      typeof record.project === "string" ? record.project : jobTitle ?? "";
    const matchesProject =
      filters.project === "All Projects" ||
      jobTitle === filters.project ||
      projectLabel === filters.project;
    const recordStatus = String(
      record.approval_status ?? record.status ?? "",
    ).toLowerCase();
    const matchesStatus =
      filters.status === "All Statuses" ||
      recordStatus === filters.status.toLowerCase();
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

  const selectShellClass =
    "relative flex h-[62px] w-full items-center rounded-lg border border-neutral-60 bg-white";

  return filteredData.length !== 0 ? (
    <div className="mt-8 min-h-screen rounded-2xl bg-secondary-95 p-4 md:rounded-xl md:p-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="md:mb-2">
          <div className="mb-3 flex items-center gap-[9px] md:mb-3 md:gap-3">
            <Clock3 className="h-6 w-6 shrink-0 text-PrimaryColor md:h-5 md:w-5" />
            <h1 className="text-[22px] font-semibold leading-7 text-neutral-20 md:text-Semi-bold-Headline-Medium">
              Clock-In Audit Log
            </h1>
          </div>
          <p className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:text-Regular-Body-Large md:tracking-normal">
            All employee arrival times are captured and logged, regardless of
            approval status, for comprehensive audit trails.
          </p>
        </div>

        {/* Figma 4858-17022: mobile filters (All Projects, All Statuses, Search) */}
        <div className="flex w-full flex-col gap-4 lg:hidden">
          <div className={selectShellClass}>
            <select
              aria-label="Filter by project"
              value={filters.project}
              onChange={(e) =>
                setFilters((f) => ({ ...f, project: e.target.value }))
              }
              className="h-full w-full cursor-pointer appearance-none rounded-lg border-0 bg-transparent py-2.5 pl-2.5 pr-10 text-Regular-Body-Large tracking-[0.5px] text-neutral-60 focus:outline-none focus:ring-0"
            >
              {projectOptions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-60"
              aria-hidden
            />
          </div>
          <div className={selectShellClass}>
            <select
              aria-label="Filter by status"
              value={filters.status}
              onChange={(e) =>
                setFilters((f) => ({ ...f, status: e.target.value }))
              }
              className="h-full w-full cursor-pointer appearance-none rounded-lg border-0 bg-transparent py-2.5 pl-2.5 pr-10 text-Regular-Body-Large tracking-[0.5px] text-neutral-60 focus:outline-none focus:ring-0"
            >
              {STATUS_FILTER_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-60"
              aria-hidden
            />
          </div>
          <div className={`${selectShellClass} gap-2 px-2.5`}>
            <Search className="h-5 w-5 shrink-0 text-neutral-60" aria-hidden />
            <input
              type="search"
              placeholder="Search"
              value={filters.search}
              onChange={(e) =>
                setFilters((f) => ({ ...f, search: e.target.value }))
              }
              className="min-w-0 flex-1 border-0 bg-transparent text-Regular-Body-Large tracking-[0.5px] text-neutral-20 placeholder:text-neutral-60 focus:outline-none focus:ring-0"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-90 bg-primary-100 shadow-sm lg:rounded-lg lg:border-gray-200">
          <div className="flex items-center justify-between border-b border-neutral-90 px-4 py-4 md:border-gray-200 md:px-6 md:py-4">
            <h2 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20 md:text-lg md:font-semibold md:tracking-normal md:text-gray-900">
              Clock-In History
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleViewAllMobile}
                className="text-Regular-Body-Large tracking-[0.5px] text-primary-40 hover:underline lg:hidden"
              >
                View All
              </button>
              <span className="hidden text-Medium-Body-Medium text-neutral-50 lg:inline md:text-Medium-Body-Large">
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
                        ? record.project.job.title
                            .split(" ")
                            .slice(0, 3)
                            .join(" ")
                        : "—"}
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

          {/* Figma 4858-17022: mobile 3-column table (Employee | Project | Actions) */}
          <div className="flex flex-col gap-2 px-4 pb-4 pt-0 lg:hidden">
            <div className="flex w-full items-center justify-between bg-primary-98 py-2">
              <div className="flex min-w-0 max-w-[28%] flex-1 items-start p-2.5">
                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                  Employee
                </span>
              </div>
              <div className="flex min-w-0 flex-1 items-start justify-center p-2.5">
                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                  Project
                </span>
              </div>
              <div className="flex w-[118px] shrink-0 items-start justify-end p-2.5">
                <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">
                  Actions
                </span>
              </div>
            </div>
            {paginatedData.map((record) => {
              const projectTitle = record?.project?.job?.title
                ? record.project.job.title
                : typeof record.project === "string"
                  ? record.project
                  : "—";
              const approval = String(
                record.approval_status ?? record.status ?? "",
              ).toLowerCase();
              return (
                <div
                  key={record.id}
                  className="flex w-full items-center justify-between border-b border-neutral-90 py-2 last:border-b-0"
                >
                  <div className="flex min-w-0 max-w-[28%] flex-1 items-center p-2.5">
                    <p className="truncate text-Medium-Body-Large tracking-[0.5px] text-neutral-50">
                      {record?.user?.name ?? "—"}
                    </p>
                  </div>
                  <div className="flex min-w-0 flex-1 items-center justify-center p-2.5">
                    <p className="max-w-[6.5rem] text-center text-[14px] font-medium leading-snug text-neutral-40">
                      {projectTitle}
                    </p>
                  </div>
                  <div className="flex h-[52px] w-[118px] shrink-0 items-center justify-center gap-2 px-2 py-4">
                    {approval === "pending" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleAction(record.id, "approved")}
                          className="flex items-center justify-center rounded-lg bg-success-40 px-3 py-2 text-white"
                          aria-label="Approve"
                        >
                          <Check
                            className="h-[1.3rem] w-[1.3rem] shrink-0"
                            strokeWidth={2.5}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAction(record.id, "rejected")}
                          className="flex items-center justify-center rounded-lg bg-error-40 px-3 py-2 text-white"
                          aria-label="Reject"
                        >
                          <X
                            className="h-[1.3rem] w-[1.3rem] shrink-0"
                            strokeWidth={2.5}
                          />
                        </button>
                      </>
                    ) : approval === "approved" ? (
                      <p className="whitespace-nowrap text-Regular-Body-Large tracking-[0.5px] text-success-40">
                        Approved
                      </p>
                    ) : approval === "rejected" ? (
                      <p className="whitespace-nowrap text-Regular-Body-Large tracking-[0.5px] text-error-40">
                        Rejected
                      </p>
                    ) : (
                      <StatusBadge status={approval} />
                    )}
                  </div>
                </div>
              );
            })}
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
