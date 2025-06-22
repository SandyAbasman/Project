import { useState, useEffect } from "react";
import { projectOptions, statusOptions } from "../data/sample-data";
import { StatusBadge } from "./status-badge";
// import { ActionButtons } from "./actions-buttons";
import { Check, Clock3, X } from "lucide-react";
import EmptyClockInAuditLog from "./clock-in-audit-log-empty";
import { useGetEmployeePresenceMutation } from "../redux/employeeSlice";

// Helper functions for date/time formatting

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
};

const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function ClockInAuditLogEmployee() {
  const [getJobPresence] = useGetEmployeePresenceMutation();
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    project: "All Projects",
    status: "All Statuses",
    search: "",
  });

  // Fetch data function
  const fetchData = async (page) => {
    try {
      setIsLoading(true);
      const response = await getJobPresence({
        page,
        body: {
          project_id: "",
          status:
            filters.status === "All Statuses"
              ? ""
              : filters.status.toLowerCase(),
          text_search: filters.search,
        },
      }).unwrap();

      if (response && response.data) {
        const transformed = response.data.map((record) => ({
          id: record.id,
          employee: record.reference,
          project: "Project Placeholder", // Placeholder since API doesn't provide
          location: "Location Placeholder", // Placeholder since API doesn't provide
          date: formatDate(record.log_time),
          requestTime: formatTime(record.log_time),
          approvalTime: record.review_time
            ? formatTime(record.review_time)
            : "Pending",
          status: record.approval_status.toLowerCase(),
        }));

        setData(transformed);
        setTotalPages(response.total_pages || 0);
      }
    } catch (err) {
      setError("Failed to load clock-in data. Please try again.");
      console.error("Error fetching job presence:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data on component mount and filter changes
  useEffect(() => {
    fetchData(currentPage);
  }, [filters, currentPage]);

  // Handle filter changes
  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({ ...prev, [filterName]: value }));
    setCurrentPage(0); // Reset to first page when filters change
  };

  // Handle search input
  const handleSearch = (value) => {
    setFilters((prev) => ({ ...prev, search: value }));
    setCurrentPage(0); // Reset to first page when search changes
  };

  const filteredData = data.filter((record) => {
    const matchesProject =
      filters.project === "All Projects" || record.project === filters.project;
    const matchesStatus =
      filters.status === "All Statuses" ||
      record.status === filters.status.toLowerCase();
    const matchesSearch =
      filters.search === "" ||
      record.employee.toLowerCase().includes(filters.search.toLowerCase()) ||
      record.project.toLowerCase().includes(filters.search.toLowerCase());

    return matchesProject && matchesStatus && matchesSearch;
  });

  //   const placeholderData = [
  //     {
  //       id: 1,
  //       employee: "John Doe",
  //       project: "Project Alpha",
  //       location: "New York",
  //       date: formatDate(new Date()),
  //       requestTime: formatTime(new Date()),
  //       approvalTime: formatTime(new Date()),
  //       status: "rejected",
  //     },
  //     {
  //       id: 2,
  //       employee: "Jane Smith",
  //       project: "Project Beta",
  //       location: "London",
  //       date: formatDate(new Date()),
  //       requestTime: formatTime(new Date()),
  //       approvalTime: "Pending",
  //       status: "approved",
  //     },
  //     {
  //       id: 2,
  //       employee: "Jane Smith",
  //       project: "Project Beta",
  //       location: "London",
  //       date: formatDate(new Date()),
  //       requestTime: formatTime(new Date()),
  //       approvalTime: "Pending",
  //       status: "pending",
  //     },
  //   ];

  // Pagination controls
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
        disabled={currentPage === totalPages}
        className={`rounded-lg px-4 py-2 ${
          currentPage === totalPages
            ? "cursor-not-allowed bg-gray-200 text-gray-500"
            : "hover:bg-primary-700 bg-PrimaryColor text-white"
        }`}
      >
        Next
      </button>
    </div>
  );

  return filteredData.length !== 0 ? (
    <div className="mt-8 min-h-screen rounded-xl bg-secondary-95 p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <Clock3 className="h-5 w-5 text-PrimaryColor" />
            <h1 className="text-Semi-bold-Headline-Medium text-neutral-20">
              Clock-In Audit Log
            </h1>
          </div>
          <p className="text-Regular-Body-Large text-neutral-40">
            All employee arrival times are captured and logged, regardless of
            approval status, for comprehensive audit trails.
          </p>
        </div>

        {/* Filters Section */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Project Filter */}
          <div className="relative">
            <select
              value={filters.project}
              onChange={(e) => handleFilterChange("project", e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-green-500 focus:ring-2 focus:ring-green-500"
            >
              {projectOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <polyline points="6,9 12,15 18,9" />
            </svg>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange("status", e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-green-500 focus:ring-2 focus:ring-green-500"
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <polyline points="6,9 12,15 18,9" />
            </svg>
          </div>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              value={filters.search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 pl-10 focus:border-green-500 focus:ring-2 focus:ring-green-500"
            />
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>
        </div>

        {/* Loading and Error States */}
        {isLoading && (
          <div className="rounded-lg border border-gray-200 bg-white p-12 text-center">
            <p className="text-Medium-Body-Large text-neutral-50">
              Loading clock-in data...
            </p>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-gray-200 bg-white p-12 text-center">
            <p className="text-Medium-Body-Large text-red-500">{error}</p>
            <button
              onClick={() => fetchData(currentPage)}
              className="hover:bg-primary-700 mt-4 rounded-lg bg-PrimaryColor px-4 py-2 text-white"
            >
              Retry
            </button>
          </div>
        )}

        {/* Table Section */}
        {!isLoading && !error && (
          <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Clock-In History
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-Medium-Body-Large text-neutral-50">
                  {data.length} records
                </span>
              </div>
            </div>

            {/* Desktop Table */}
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
                      Approval Time
                    </th>
                    <th className="px-6 py-3 text-left text-Semi-bold-Title-Medium uppercase tracking-wider text-neutral-40">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {filteredData.map((record) => (
                    <tr key={record.id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-6 py-4 text-Medium-Body-Large text-neutral-50">
                        {record.employee}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                        {record.project}
                      </td>

                      <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                        {record.date}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                        {record.requestTime}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                        {record.approvalTime}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-neutral-50">
                        {record.status !== "pending" ? (
                          <StatusBadge status={record.status} />
                        ) : (
                          <div className="flex flex-row items-center justify-start gap-[0.2rem]">
                            <button className="flex h-[2.5rem] w-[3rem] items-center justify-center rounded-md bg-success-40 text-white">
                              <Check />
                            </button>
                            <button className="flex h-[2.5rem] w-[3rem] items-center justify-center rounded-md bg-error-40 text-white">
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

            {/* Mobile Cards */}
            <div className="lg:hidden">
              {filteredData.map((record) => (
                <div
                  key={record.id}
                  className="border-b border-gray-200 p-6 last:border-b-0"
                >
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {record.employee}
                      </h3>
                      <p className="text-sm text-gray-600">{record.project}</p>
                    </div>
                    <StatusBadge status={record.status} />
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Location:</span>{" "}
                      {record.location}
                    </div>
                    <div>
                      <span className="font-medium">Date:</span> {record.date}
                    </div>
                    <div className="mt-4 flex flex-col justify-between gap-2 lg:mt-0 lg:flex-row lg:gap-0">
                      <span>
                        <span className="font-medium">Request:</span>{" "}
                        {record.requestTime}
                      </span>
                      <span>
                        <span className="font-medium">Approval:</span>{" "}
                        {record.approvalTime}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}

            {filteredData.length !== 0 && (
              <div className="border-t border-gray-200 px-6 py-4">
                <PaginationControls />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  ) : (
    <EmptyClockInAuditLog />
  );
}
