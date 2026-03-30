import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronDown, Users, TriangleAlert } from "lucide-react";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Button from "../../components/Button";
import Loading from "../../components/Loading";
import PageTitle from "../../components/PageTitle";
import { formatRoleLabel } from "../employer/BulkLaborRequestsCreate/formatters";
import { DashboardCard } from "../employer/DashboardCard";
import {
  useGetAdminBulkLabourDashboardQuery,
  useGetAdminBulkLabourListQuery,
  useGetAdminBulkLabourPaymentSummaryQuery,
} from "../../redux/adminSlice";
import { AdminEmptyState } from "../../components/admin-empty-state";

const ADMIN_STATUS_STYLES = {
  pending_review: "text-error-30",
  under_review: "text-accent-60",
  awaiting_payment: "text-accent-30",
  paid: "text-success-40",
  completed: "text-neutral-10",
  offer_accepted: "text-success-40",
  offer_rejected: "text-error-50",
  part_payment: "text-accent-60",
  offer_accepted_awaiting_payment: "text-accent-60",
};

const API_STATUS_TO_LABEL = {
  pending_review: "Pending Review",
  under_review: "Under Review",
  awaiting_payment: "Awaiting Payment",
  paid: "Paid",
  completed: "Completed",
};

const STATUS_FILTER_OPTIONS = [
  { value: "", label: "All Statuses" },
  { value: "pending_review", label: "Pending Review" },
  { value: "under_review", label: "Under Review" },
  { value: "awaiting_payment", label: "Awaiting Payment" },
  { value: "paid", label: "Paid" },
  { value: "completed", label: "Completed" },
];

function formatRoles(jobRoles) {
  if (!Array.isArray(jobRoles)) return "—";
  const parts = jobRoles
    .map((r) => {
      const raw = typeof r === "string" ? r : r?.name ?? r?.role ?? "";
      return formatRoleLabel(raw);
    })
    .filter(Boolean);
  return parts.length ? parts.join(", ") : "—";
}

function formatEmployer(user) {
  if (!user) return "—";
  if (user.company_name) return user.company_name;
  const name = [user.name, user.last_name].filter(Boolean).join(" ").trim();
  return name || user.email || "—";
}

/** Single-line employer cell: cap length so the column stays compact (full value in `title`). */
function formatEmployerForTableCell(employer, maxLen = 22) {
  const s = String(employer ?? "").trim();
  if (!s || s === "—") return s || "—";
  if (s.length <= maxLen) return s;
  return `${s.slice(0, Math.max(1, maxLen - 1))}…`;
}

function formatPercent(percentageChange) {
  if (percentageChange == null || percentageChange === 0) return "0%";
  const n = Number(percentageChange);
  return n > 0 ? `+${n}%` : `${n}%`;
}

/** Request ID column: show at most 6 characters (full value in `title` for hover). */
function formatBulkRequestIdForDisplay(reference) {
  const s = String(reference ?? "").trim();
  if (!s) return "—";
  return s.length <= 6 ? s : s.slice(0, 6);
}

/** Renders one table row; fetches payment summary for Offer Accepted and shows status from get-payment-summary:
 *  - outstanding_amount === total_amount (and > 0) → "Offer Accepted / Awaiting Payment"
 *  - outstanding_amount > 0 but !== total_amount → "Part Payment"
 *  - else → row.statusLabel (e.g. Offer Accepted, Paid)
 */
function AdminBulkLabourRequestRow({ row, onView }) {
  const needSummary = row.statusStyleKey === "offer_accepted";
  const { data: paymentSummary } = useGetAdminBulkLabourPaymentSummaryQuery(row.id, {
    skip: !row.id || !needSummary,
  });
  const totalAmount = Number(paymentSummary?.total_amount) || 0;
  const outstanding = Number(paymentSummary?.outstanding_amount) || 0;
  let displayStatus = row.statusLabel;
  let displayStyleKey = row.statusStyleKey;
  if (needSummary && outstanding > 0) {
    if (totalAmount > 0 && outstanding === totalAmount) {
      displayStatus = "Offer Accepted / Awaiting Payment";
      displayStyleKey = "offer_accepted_awaiting_payment";
    } else {
      displayStatus = "Part Payment";
      displayStyleKey = "part_payment";
    }
  }

  return (
    <tr className="border-b border-neutral-90">
      <td
        className="px-0 py-2 font-inter text-Regular-Body-Medium tracking-[0.5px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Regular-Body-Large"
        title={String(row.reference ?? "").trim() || undefined}
      >
        {formatBulkRequestIdForDisplay(row.reference)}
      </td>
      <td
        className="hidden max-w-[min(100%,12rem)] min-w-0 whitespace-nowrap px-4 py-4 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 sm:table-cell"
        title={row.employer && row.employer !== "—" ? row.employer : undefined}
      >
        {formatEmployerForTableCell(row.employer)}
      </td>
      <td className="hidden whitespace-pre-line break-words px-4 py-4 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40 sm:table-cell">
        {row.rolesRequested}
      </td>
      <td className="px-0 py-2 text-center font-inter text-Regular-Body-Medium tracking-[0.5px] sm:px-8 sm:py-4 sm:text-left sm:text-Regular-Body-Large md:px-10">
        <span className={ADMIN_STATUS_STYLES[displayStyleKey] ?? "text-neutral-40"}>
          {displayStatus}
        </span>
      </td>
      <td className="px-0 py-2 sm:px-4 sm:py-4">
        <button
          type="button"
          onClick={() => onView(row)}
          className="flex w-[4.75rem] items-center justify-center gap-2.5 rounded-lg border border-neutral-95 bg-primary-40 px-2 py-1.5 text-Medium-Body-Small font-medium text-white hover:bg-primary-50 sm:w-[8.875rem] sm:p-2.5 sm:text-Medium-Body-Large"
        >
          View
        </button>
      </td>
    </tr>
  );
}

const AdminBulkLaborRequests = () => {
  const [page, setPage] = useState(0);
  const [statusFilter, setStatusFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [offerRejectedRow, setOfferRejectedRow] = useState(null);

  const navigate = useNavigate();
  const { data: dashboardData } = useGetAdminBulkLabourDashboardQuery();
  const {
    data: listData,
    isLoading: isLoadingList,
    isError: isListError,
    error: listError,
  } = useGetAdminBulkLabourListQuery({
    page,
    status: statusFilter || undefined,
    search: searchQuery || undefined,
  });
  const total = dashboardData?.total_requests ?? { value: 0, percentage_change: 0 };
  const pending = dashboardData?.pending_requests ?? { value: 0, percentage_change: 0 };
  const underReview = dashboardData?.under_review ?? { value: 0, percentage_change: 0 };
  const completed = dashboardData?.completed ?? { value: 0, percentage_change: 0 };

  const rawList = (() => {
    if (Array.isArray(listData)) return listData;
    if (listData && typeof listData === "object") {
      const known =
        listData.results ??
        listData.data ??
        listData.items ??
        listData.bulk_labour_requests ??
        listData.list;
      if (Array.isArray(known)) return known;
      const firstArray = Object.values(listData).find((v) => Array.isArray(v));
      return firstArray ?? [];
    }
    return [];
  })();

  const rows = rawList.map((item) => {
    const baseLabel = API_STATUS_TO_LABEL[item.status] ?? item.status;
    const termsAccepted = item.terms_accepted === true;
    const termsRejected = item.terms_rejected === true;
    const paymentComplete = item.payment_complete === true;
    let statusLabel = baseLabel;
    let statusStyleKey = item.status;
    if (paymentComplete) {
      statusLabel = "Paid";
      statusStyleKey = "paid";
    } else if (termsAccepted) {
      statusLabel = "Offer Accepted";
      statusStyleKey = "offer_accepted";
    } else if (termsRejected) {
      statusLabel = "Offer Rejected";
      statusStyleKey = "offer_rejected";
    }
    return {
      id: item.id,
      reference: item.reference ?? item.id,
      employer: formatEmployer(item.user),
      rolesRequested: formatRoles(item.job_roles),
      status: item.status,
      statusLabel,
      statusStyleKey,
      _raw: item,
    };
  });

  const handleExport = () => {
    const headers = ["Request ID", "Employer", "Roles Requested", "Status"];
    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        [
          row.reference,
          row.employer,
          row.rolesRequested,
          row.statusLabel,
        ].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "admin-bulk-labour-requests.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleView = (row) => {
    // Payment Management (full overview + invoice) for awaiting payment, paid, and offer rejected
    if (
      row.status === "awaiting_payment" ||
      row.statusStyleKey === "paid" ||
      row.statusStyleKey === "offer_rejected"
    ) {
      navigate(`/admin/bulk-labor-requests/${row.id}/awaiting-payment`, {
        state: { request: row._raw },
      });
    } else {
      navigate(`/admin/bulk-labor-requests/${row.id}`, { state: { request: row._raw } });
    }
  };

  return (
    <div className="mb-4 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:p-6">
      <AdminUpperLayout />

      <div className="flex w-full flex-col gap-4">
        {/* Summary cards row – data from GET /admin/bulk-labour/dashboard/ */}
        <section className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            bg="bg-[#DDE7C7]"
            title="All Requests"
            number={total.value}
            percent={formatPercent(total.percentage_change)}
            icon={<Users />}
            numberColor="text-[#466804]"
            iconColor="bg-primary-40"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#D7E6E6]"
            title="Pending Reviews"
            number={pending.value}
            percent={formatPercent(pending.percentage_change)}
            icon={<TriangleAlert />}
            numberColor="text-[#3B6768]"
            iconColor="bg-secondary-50"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#FFD8B9]"
            title="Under Review"
            titleColor="text-[#351300]"
            number={underReview.value}
            percent={formatPercent(underReview.percentage_change)}
            icon="/images/WarningCircle.svg"
            numberColor="text-[#842900]"
            iconColor="bg-accent-30"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#C6ECCF]"
            title="Completed Requests"
            number={completed.value}
            percent={formatPercent(completed.percentage_change)}
            icon="/images/check.svg"
            numberColor="text-[#008C3C]"
            iconColor="bg-success-30"
            percentColor="text-[#007128]"
          />
        </section>

        <PageTitle
          className="w-full"
          tittle="Manage Bulk Labor Request"
          subTitle="Track, review, and manage all bulk labor requests. Approve requests, send invoices, and update payment status directly from this dashboard."
        />

        {/* Search & filter card */}
        <section className="flex w-full flex-col gap-4 rounded-2xl bg-white px-4 py-4 md:px-4">
          <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-[730px]">
              <input
                type="text"
                placeholder="Search by employer name or request ID"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(0);
                }}
                className="h-[62px] w-full rounded-[4px] border border-neutral-90 bg-primary-100 px-4 pr-10 text-[14px] text-neutral-60 outline-none"
              />
              <button
                type="button"
                onClick={() => setPage(0)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
                aria-label="Search"
              >
                <img src="/images/search.svg" alt="" className="h-5 w-5 opacity-60" />
              </button>
            </div>
            <div className="relative w-full md:w-[257px]">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-[62px] w-full appearance-none rounded-[8px] border border-neutral-90 bg-white pl-[10px] pr-10 text-Regular-Body-Large text-neutral-60 tracking-[0.5px] outline-none"
              >
                {STATUS_FILTER_OPTIONS.map((opt) => (
                  <option key={opt.value || "all"} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-60"
                aria-hidden
              />
            </div>
          </div>
        </section>

        {/* Bulk Labor Requests table – same layout and style as employer BulkRequestHistoryTable */}
        {isListError ? (
          <section className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-neutral-90 bg-white px-4 py-16 md:py-20">
            <p className="text-center text-Regular-Body-Large text-accent-60">
              Failed to load bulk labour requests.
            </p>
            <p className="text-center text-Regular-Body-Small text-neutral-40">
              {listError?.data?.message || listError?.message || "Please try again later."}
            </p>
          </section>
        ) : (
          <div className="w-full rounded-2xl p-2 md:bg-neutral-95 md:p-[24px]">
            <div className="w-full rounded-2xl bg-white px-0 py-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-90 pb-4 pt-2">
                <h2 className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-20">
                  Bulk Labor Requests
                </h2>
                <Button
                  type="button"
                  onClick={handleExport}
                  className="rounded-[100px] border border-primary-40 bg-primary-40 px-8 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-50"
                >
                  Export
                </Button>
              </div>
              <div className="overflow-x-auto pt-2">
                {isLoadingList ? (
                  <div className="flex min-h-[200px] items-center justify-center py-12">
                    <Loading />
                  </div>
                ) : (
                  <>
                    {rows.length === 0 ? (
                      <div className="px-2 py-6 sm:px-4">
                        <AdminEmptyState
                          hideTitle
                          img="/images/UsersThree.svg"
                          description={
                            searchQuery.trim() || statusFilter
                              ? "No bulk labour requests match your search or status filter. Try adjusting filters."
                              : "No bulk labour requests yet. New employer submissions will show up here."
                          }
                        />
                      </div>
                    ) : (
                      <table className="w-full min-w-0 border-collapse sm:min-w-[640px]">
                        <thead>
                          <tr className="bg-primary-98 ">
                            <th className="whitespace-nowrap px-0 py-2 text-left font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Semi-bold-Title-Medium">
                              Request ID
                            </th>
                            <th className="hidden whitespace-nowrap px-4 py-4 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 sm:table-cell">
                              Employer
                            </th>
                            <th className="hidden px-4 py-4 text-left font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 sm:table-cell">
                              Roles Requested
                            </th>
                            <th className="px-0 py-2 text-center font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:px-8 sm:py-4 sm:text-left sm:text-Semi-bold-Title-Medium md:px-10">
                              Status
                            </th>
                            <th className="px-0 py-2 text-left font-inter text-Semi-bold-Title-Small tracking-[0.15px] text-neutral-40 sm:px-4 sm:py-4 sm:text-Semi-bold-Title-Medium">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map((row) => (
                            <AdminBulkLabourRequestRow
                              key={row.id}
                              row={row}
                              onView={handleView}
                            />
                          ))}
                        </tbody>
                      </table>
                    )}
                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                      <Button
                        type="button"
                        disabled={page === 0}
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        variant="outline"
                      >
                        Previous
                      </Button>
                      <span className="font-inter text-Regular-Body-Small text-neutral-40">
                        Page {page + 1}
                      </span>
                      <Button
                        type="button"
                        disabled={rows.length === 0}
                        onClick={() => setPage((p) => p + 1)}
                        variant="outline"
                      >
                        Next
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBulkLaborRequests;

