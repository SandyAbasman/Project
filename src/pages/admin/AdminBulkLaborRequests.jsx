import { useNavigate } from "react-router";
import { ChevronDown, Users, TriangleAlert } from "lucide-react";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Button from "../../components/Button";
import { DashboardCard } from "../employer/DashboardCard";

const ADMIN_BULK_DUMMY_REQUESTS = [
  { id: "B-0019", employer: "ABC Ltd", rolesRequested: "Plumber (20), Painter (10),\nEngineers (10)", status: "Pending" },
  { id: "B-0019", employer: "XYZ Co.", rolesRequested: "Plumber (20), Painter (10),\nEngineers (10)", status: "Awaiting Payment" },
  { id: "B-0017", employer: "BuildPro Ltd", rolesRequested: "Painters", status: "Awaiting Payment" },
  { id: "B-0019", employer: "FKC Ltd", rolesRequested: "Plumbers", status: "Paid" },
  { id: "B-0019", employer: "FKC Ltd", rolesRequested: "Plumbers", status: "Completed" },
];

const ADMIN_STATUS_STYLES = {
  Pending: "text-error-30",
  "Awaiting Payment": "text-accent-30",
  Paid: "text-success-40",
  Completed: "text-neutral-10",
};

const AdminBulkLaborRequests = () => {
  const hasRequests = ADMIN_BULK_DUMMY_REQUESTS.length > 0;
  const navigate = useNavigate();

  const handleView = (row) => {
    if (row.status === "Pending") {
      navigate(`/admin/bulk-labor-requests/${row.id}`, { state: { request: row } });
    } else if (row.status === "Awaiting Payment") {
      navigate(`/admin/bulk-labor-requests/${row.id}/awaiting-payment`, {
        state: { request: row },
      });
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:p-6">
      <AdminUpperLayout />

      <div className="flex w-full flex-col gap-4">
        {/* Summary cards row */}
        <section className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            bg="bg-[#DDE7C7]"
            title="All Requests"
            number={40}
            percent="+3%"
            icon={<Users />}
            numberColor="text-[#466804]"
            iconColor="bg-primary-40"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#D7E6E6]"
            title="Pending Reviews"
            number={10}
            percent="+22%"
            icon={<TriangleAlert />}
            numberColor="text-[#3B6768]"
            iconColor="bg-secondary-50"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#FFD8B9]"
            title="Under Review"
            titleColor="text-[#351300]"
            number={5}
            percent="+3%"
            icon="/images/WarningCircle.svg"
            numberColor="text-[#842900]"
            iconColor="bg-accent-30"
            percentColor="text-[#007128]"
          />
          <DashboardCard
            bg="bg-[#C6ECCF]"
            title="Completed Requests"
            number={15}
            percent="0%"
            icon="/images/check.svg"
            numberColor="text-[#008C3C]"
            iconColor="bg-success-30"
            percentColor="text-[#007128]"
          />
        </section>

        {/* Header */}
        <header className="flex w-full flex-col gap-2">
          <h1 className="text-Semi-bold-Headline-Small text-primary-10 md:text-Semi-bold-Headline-Medium">
            Manage Bulk Labor Request
          </h1>
          <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
            Track, review, and manage all bulk labor requests. Approve requests, send invoices, and
            update payment status directly from this dashboard.
          </p>
        </header>

        {/* Search & filter card */}
        <section className="flex w-full flex-col gap-4 rounded-2xl bg-white px-3 py-4 md:px-4 md:py-4">
          <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-[730px]">
              <input
                type="text"
                placeholder="Search by employer name or request ID"
                className="h-[62px] w-full rounded-[4px] border border-neutral-90 bg-primary-100 px-4 pr-10 text-[14px] text-neutral-60 outline-none"
              />
              <img
                src="/images/search.svg"
                alt="Search"
                className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2"
              />
            </div>
            <div className="w-full md:w-[257px]">
              <div className="flex h-[62px] w-full items-center justify-between rounded-[8px] border border-neutral-90 bg-white px-[10px]">
                <span className="text-Regular-Body-Large text-neutral-60 tracking-[0.5px]">
                  All Statuses
                </span>
                <ChevronDown className="h-5 w-5 shrink-0 text-neutral-60" aria-hidden />
              </div>
            </div>
          </div>
        </section>

        {/* Bulk Labor Requests table (Figma 5356:52099) or empty state */}
        {hasRequests ? (
          <section className="w-full rounded-2xl bg-white p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-transparent pb-4 pt-2">
              <h2 className="text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">
                Bulk Labor Requests
              </h2>
              <Button className="rounded-[100px] bg-primary-40 px-6 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-50">
                Export
              </Button>
            </div>
            <div className="overflow-x-auto pt-0">
              <table className="w-full min-w-[600px] border-collapse">
                <thead>
                  <tr className="bg-primary-98">
                    <th className="p-2.5 text-left text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 md:p-4">
                      Request ID
                    </th>
                    <th className="p-2.5 text-left text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 md:p-4">
                      Employer
                    </th>
                    <th className="p-2.5 text-left text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 md:p-4">
                      Roles Requested
                    </th>
                    <th className="p-2.5 text-left text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 md:p-4">
                      Status
                    </th>
                    <th className="p-2.5 text-left text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 md:p-4">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ADMIN_BULK_DUMMY_REQUESTS.map((row, index) => (
                    <tr key={`${row.id}-${row.employer}-${index}`} className="border-b border-neutral-90">
                      <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:p-4">
                        {row.id}
                      </td>
                      <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:p-4">
                        {row.employer}
                      </td>
                      <td className="whitespace-pre-line p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:p-4">
                        {row.rolesRequested}
                      </td>
                      <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] md:p-4">
                        <span className={ADMIN_STATUS_STYLES[row.status] ?? "text-neutral-40"}>
                          {row.status}
                        </span>
                      </td>
                      <td className="p-2.5 md:p-4">
                        <Button
                          type="button"
                          onClick={() => handleView(row)}
                          className="min-w-[8.875rem] rounded-lg border border-neutral-95 bg-primary-40 px-2.5 py-2 text-Medium-Body-Large font-medium text-white hover:bg-primary-50"
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : (
          <section className="flex w-full items-center justify-center rounded-2xl border-2 border-dashed border-neutral-80 bg-primary-100 px-4 py-16 md:py-20">
            <div className="flex max-w-md flex-col items-center justify-center gap-3 text-center">
              <img
                src="/images/folder-open.svg"
                alt="No bulk labor requests"
                className="h-10 w-10 shrink-0 text-neutral-60"
                aria-hidden
              />
              <h2 className="text-Semi-bold-Headline-Small text-primary-10">
                No Bulk Labor Request Order Yet
              </h2>
              <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
                You have not received bulk labor request from an employer yet. When you do, it will
                appear here for easy tracking and management.
              </p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminBulkLaborRequests;

