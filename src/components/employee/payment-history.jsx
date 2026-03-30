import { ChevronDown } from "lucide-react";
import { useState, useMemo } from "react";
import UpcomingStyleEmptyState from "./UpcomingStyleEmptyState";
import { useGetEmployeeJobsQuery } from "../../redux/employeeSlice";
import { formatToNaira } from "../../utils/date-formatter";
import Loading from "../Loading";

function normalizeEmployeeJobsResponse(data) {
  if (Array.isArray(data)) return data;
  if (data?.results && Array.isArray(data.results)) return data.results;
  if (data?.data && Array.isArray(data.data)) return data.data;
  return [];
}

/** e.g. May 20, 2025 — matches previous mock table style */
function formatPaymentHistoryDate(iso) {
  if (iso == null || iso === "") return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function mapJobToPaymentRow(job, index) {
  const salaryNum = Number(job?.salary);
  const amount = Number.isFinite(salaryNum) ? salaryNum : 0;
  const paid = job?.payment_complete === true;
  return {
    id: job?.id ?? `payment-row-${index}`,
    jobTitle: job?.title?.trim() || "—",
    dateLabel: formatPaymentHistoryDate(job?.payment_date),
    amount,
    status: paid ? "Paid" : "Pending",
  };
}

export default function PaymentHistory() {
  const { data, isLoading, isError, refetch } = useGetEmployeeJobsQuery();

  const rows = useMemo(() => {
    const list = normalizeEmployeeJobsResponse(data);
    return list.map((job, index) => mapJobToPaymentRow(job, index));
  }, [data]);

  const [dateFilter, setDateFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);

  const uniqueDates = useMemo(() => {
    const dates = [...new Set(rows.map((r) => r.dateLabel).filter((d) => d !== "—"))];
    return dates.sort((a, b) => new Date(a) - new Date(b) || a.localeCompare(b));
  }, [rows]);

  const uniqueStatuses = useMemo(() => {
    return [...new Set(rows.map((r) => r.status))];
  }, [rows]);

  const filteredData = useMemo(() => {
    return rows.filter((record) => {
      const dateMatch = dateFilter === "all" || record.dateLabel === dateFilter;
      const statusMatch = statusFilter === "all" || record.status === statusFilter;
      return dateMatch && statusMatch;
    });
  }, [rows, dateFilter, statusFilter]);

  const handleExport = () => {
    const headers = ["Job Title", "Date", "Amount (₦)", "Status"];
    const csvContent = [
      headers.join(","),
      ...filteredData.map((record) =>
        [
          `"${String(record.jobTitle).replace(/"/g, '""')}"`,
          record.dateLabel,
          record.amount,
          record.status,
        ].join(","),
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "payment-history.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const getStatusColor = (status) => {
    return status === "Paid" ? "text-success-40" : "text-accent-60";
  };

  if (isLoading) {
    return (
      <div className="grid min-h-[16rem] w-full place-items-center rounded-2xl bg-white p-8 shadow-md">
        <Loading />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto w-full rounded-2xl border border-neutral-90 bg-white p-6 text-center shadow-md md:px-10 md:py-8">
        <p className="text-Regular-Body-Large text-neutral-40">
          Could not load payment history.
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 rounded-lg bg-primary-40 px-4 py-2 text-Medium-Body-Medium text-white hover:bg-primary-30"
        >
          Try again
        </button>
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <UpcomingStyleEmptyState
        boxed
        title="No Payment History Yet"
        description="You have no payment history yet. When you do, it will appear here."
      />
    );
  }

  return (
    <div className="mx-auto h-auto w-full rounded-2xl bg-white p-4 shadow-md md:px-10 md:py-8">
      <div className="min-w-0">
        <div className="mb-6 flex min-w-0 flex-col gap-4 md:mb-8 md:flex-row md:items-center md:justify-between">
          <h1 className="min-w-0 shrink-0 font-inter text-Medium-Title-Large text-neutral-20">
            My payment history
          </h1>

          <div className="grid w-full min-w-0 grid-cols-2 gap-2 md:flex md:w-auto md:flex-nowrap md:items-center md:gap-4">
            <div className="relative min-w-0">
              <button
                type="button"
                onClick={() => {
                  setIsDateDropdownOpen(!isDateDropdownOpen);
                  setIsStatusDropdownOpen(false);
                }}
                className="flex h-[42px] w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-neutral-90 bg-white px-2.5 py-2 text-left text-Regular-Body-Large text-neutral-30 hover:bg-neutral-98 focus:outline-none focus:ring-2 focus:ring-primary-40/30 md:w-auto md:min-w-[7rem]"
              >
                <span className="truncate">
                  {dateFilter === "all" ? "Date" : dateFilter}
                </span>
                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
              </button>

              {isDateDropdownOpen && (
                <div className="absolute left-0 top-full z-10 mt-1 min-w-full rounded-lg border border-neutral-90 bg-white shadow-lg md:left-auto md:right-0">
                  <button
                    type="button"
                    onClick={() => {
                      setDateFilter("all");
                      setIsDateDropdownOpen(false);
                    }}
                    className="block w-full px-4 py-2 text-left text-neutral-30 hover:bg-neutral-98"
                  >
                    All Dates
                  </button>
                  {uniqueDates.map((date) => (
                    <button
                      key={date}
                      type="button"
                      onClick={() => {
                        setDateFilter(date);
                        setIsDateDropdownOpen(false);
                      }}
                      className="block w-full px-4 py-2 text-left text-neutral-30 hover:bg-neutral-98"
                    >
                      {date}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative min-w-0">
              <button
                type="button"
                onClick={() => {
                  setIsStatusDropdownOpen(!isStatusDropdownOpen);
                  setIsDateDropdownOpen(false);
                }}
                className="flex h-[42px] w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-neutral-90 bg-white px-2.5 py-2 text-left text-Regular-Body-Large text-neutral-30 hover:bg-neutral-98 focus:outline-none focus:ring-2 focus:ring-primary-40/30 md:w-auto md:min-w-[7rem]"
              >
                <span className="truncate">
                  {statusFilter === "all" ? "Status" : statusFilter}
                </span>
                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
              </button>

              {isStatusDropdownOpen && (
                <div className="absolute right-0 top-full z-10 mt-1 min-w-full rounded-lg border border-neutral-90 bg-white shadow-lg md:min-w-[120px]">
                  <button
                    type="button"
                    onClick={() => {
                      setStatusFilter("all");
                      setIsStatusDropdownOpen(false);
                    }}
                    className="block w-full px-4 py-2 text-left text-neutral-30 hover:bg-neutral-98"
                  >
                    All Status
                  </button>
                  {uniqueStatuses.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => {
                        setStatusFilter(status);
                        setIsStatusDropdownOpen(false);
                      }}
                      className="block w-full px-4 py-2 text-left text-neutral-30 hover:bg-neutral-98"
                    >
                      {status}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleExport}
              className="col-span-2 flex h-[42px] w-full items-center justify-center rounded-lg border border-neutral-90 bg-white px-2.5 py-2 text-Regular-Body-Large text-neutral-30 hover:bg-neutral-98 focus:outline-none focus:ring-2 focus:ring-primary-40/30 md:col-span-1 md:w-auto md:min-w-[6.75rem]"
            >
              Export
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <div className="-mx-1 overflow-x-auto overscroll-x-contain px-1 md:mx-0 md:px-0">
            <table className="w-full min-w-[36rem] md:min-w-full">
              <thead className="bg-primary-98">
                <tr>
                  <th className="px-3 py-2 text-left text-Semi-bold-Title-Medium text-neutral-40 md:px-6 md:py-4">
                    Job Title
                  </th>
                  <th className="px-3 py-2 text-left text-Semi-bold-Title-Medium text-neutral-40 md:px-6 md:py-4">
                    Date
                  </th>
                  <th className="px-3 py-2 text-left text-Semi-bold-Title-Medium text-neutral-40 md:px-6 md:py-4">
                    Amount (₦)
                  </th>
                  <th className="px-3 py-2 text-left text-Semi-bold-Title-Medium text-neutral-40 md:px-6 md:py-4">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-90">
                {filteredData.length > 0 ? (
                  filteredData.map((record) => (
                    <tr key={record.id} className="hover:bg-neutral-98">
                      <td className="px-3 py-2 text-Medium-Body-Large text-neutral-40 md:px-6 md:py-4">
                        {record.jobTitle}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2 text-Regular-Body-Large text-neutral-40 md:px-6 md:py-4">
                        {record.dateLabel}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2 text-Regular-Body-Large text-neutral-40 md:px-6 md:py-4">
                        {formatToNaira(record.amount)}
                      </td>
                      <td className="px-3 py-2 md:px-6 md:py-4">
                        <span
                          className={`text-Regular-Body-Large ${getStatusColor(record.status)}`}
                        >
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-8 text-center text-neutral-40"
                    >
                      No payment records found for the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-4 text-sm text-neutral-40">
          Showing {filteredData.length} of {rows.length} records
        </div>
      </div>
    </div>
  );
}
