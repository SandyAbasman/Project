import { useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router";
import { ArrowLeft, Pencil } from "lucide-react";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Button from "../../components/Button";

const TALENT_ROWS = [
  { role: "Plumber", requested: 5, status: "Fully Available" },
];

/**
 * Full-page view for admin "Bulk Labor Request Details" (e.g. when status is Pending).
 * Design: Figma node 5356:52476
 */


export function AdminBulkRequestDetail() {
  const { requestId } = useParams();
  const { state } = useLocation();
  const request = state?.request ?? null;

  const [isEditingAvailability, setIsEditingAvailability] = useState(false);
  const [availableValues, setAvailableValues] = useState(
    TALENT_ROWS.map(() => 5)
  );

  const navigate = useNavigate();
  const id = requestId ?? request?.id ?? "B-0016";
  const employer = request?.employer ?? "ABC Ltd";
  const rolesLabel = request?.rolesRequested?.split(/[(\n]/)[0]?.trim() ?? "Plumber";

  const handleAvailabilityChange = (rowIndex, value) => {
    const num = parseInt(value, 10);
    setAvailableValues((prev) => {
      const next = [...prev];
      next[rowIndex] = Number.isNaN(num) ? 0 : Math.max(0, num);
      return next;
    });
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:p-6">
      <AdminUpperLayout />

      <div className="w-full rounded-2xl border border-neutral-90 bg-white p-6 md:p-8">
        {/* Header – Figma 5356:52478 */}
        <div className="flex w-full flex-col gap-1">
          <div className="flex w-full items-center justify-between gap-4">
            <h1 className="text-Semi-bold-Headline-Medium leading-9 text-primary-10">
              Bulk Labor Request Details
            </h1>
            <Link
              to="/admin/bulk-labor-requests"
              className="inline-flex min-w-[240px] shrink-0 items-center justify-center gap-2.5 rounded-[100px] border border-primary-40 bg-white px-6 py-3 text-Medium-Body-Large font-medium tracking-[0.5px] text-primary-40 hover:bg-primary-100"
            >
              <ArrowLeft size={20} className="shrink-0" aria-hidden />
              Back to Dashboard
            </Link>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
              Request ID
            </span>
            <span className="text-Medium-Title-Medium tracking-[0.15px] text-secondary-50">
              {id}
            </span>
          </div>
        </div>

        {/* Request Overview & Talent Summary */}
        <div className="mt-10 flex flex-col gap-6">
          <div className="overflow-hidden rounded-2xl border border-neutral-90">
            <div className="bg-secondary-40 px-4 py-4">
              <h2 className="text-Semi-bold-Title-Medium text-white">
                Request Overview & Talent Summary
              </h2>
            </div>
            <div className="flex flex-col gap-6 bg-secondary-98 p-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="flex flex-col gap-1">
                  <span className="text-Regular-Body-Large text-neutral-40">Job Role</span>
                  <span className="text-Medium-Title-Medium text-neutral-20">{rolesLabel}</span>
                </div>
                <div className="flex flex-col gap-1 text-right md:text-left">
                  <span className="text-Regular-Body-Large text-neutral-40">Employer</span>
                  <span className="text-Medium-Title-Medium text-neutral-20">{employer}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-Regular-Body-Large text-neutral-40">Total Roles</span>
                  <span className="text-Medium-Title-Medium text-neutral-20">1</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="flex flex-col gap-1">
                  <span className="text-Regular-Body-Large text-neutral-40">Date Submitted</span>
                  <span className="text-Medium-Title-Medium text-neutral-20">2025-07-02</span>
                </div>
                <div className="flex flex-col gap-1 text-right md:text-left">
                  <span className="text-Regular-Body-Large text-neutral-40">Location</span>
                  <span className="text-Medium-Title-Medium text-neutral-20">Lekki, Lagos</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-Regular-Body-Large text-neutral-40">Start Date</span>
                  <span className="text-Medium-Title-Medium text-neutral-20">June 26th, 2025</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="flex flex-col gap-1">
                  <span className="text-Regular-Body-Large text-neutral-40">Total Requested</span>
                  <span className="text-Medium-Title-Medium text-secondary-40">5 Plumbers</span>
                </div>
                <div className="flex flex-col gap-1 text-right md:text-left">
                  <span className="text-Regular-Body-Large text-neutral-40">Available:</span>
                  <span className="text-Medium-Title-Medium text-success-40">-</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-Regular-Body-Large text-neutral-40">Shortfall:</span>
                  <span className="text-Medium-Title-Medium text-error-50">-</span>
                </div>
              </div>
              <div className="rounded-lg border bg-white border-secondary-40 p-4 ">
                <label htmlFor="special-requirements" className="text-Semi-bold-Title-Medium text-neutral-20">
                  Special Requirements
                </label>
                <textarea
                  id="special-requirements"
                  rows={5}
                  defaultValue="All workers must have prior experience working on high-rise construction sites and must possess valid safety certification. Workers are required to bring their own personal protective equipment (PPE), including helmets, safety boots, and reflective vests. Preference will be given to candidates who can start within 48 hours and are familiar with using scaffolding equipment."
                  className="mt-1 w-full resize-y rounded bg-white  text-Regular-Body-Large tracking-[0.5px] text-neutral-30 outline-none focus:border-primary-40"
                />
              </div>
              <Button
                type="button"
                onClick={() =>
                  navigate(`/admin/bulk-labor-requests/${id}/send-response`, {
                    state: { request: request ?? { id, employer, rolesRequested: rolesLabel } },
                  })
                }
                className="w-full rounded-[100px] bg-primary-40 py-3 text-Medium-Body-Large font-medium text-white hover:bg-primary-50"
              >
                Send Response to Employer
              </Button>
            </div>
          </div>

          {/* Talent Availability Breakdown */}
          <div className="overflow-hidden rounded-2xl bg-secondary-95">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-secondary-40 px-4 py-4">
              <h2 className="text-Semi-bold-Title-Medium text-white">
                Talent Availability Breakdown
              </h2>
              <button
                type="button"
                onClick={() => setIsEditingAvailability((prev) => !prev)}
                className="flex items-center gap-2 rounded-[100px] border border-secondary-40 bg-white px-6 py-2 text-Medium-Body-Large font-medium text-secondary-40 hover:bg-secondary-98"
              >
                <Pencil size={20} className="shrink-0" />
                {isEditingAvailability ? "Save Changes" : "Edit Availability"}
              </button>
            </div>
            <div className="p-4">
              <div className="overflow-x-auto rounded-2xl bg-white">
                <table className="w-full min-w-[400px] border-collapse">
                  <thead>
                    <tr className="bg-secondary-98">
                      <th className="p-2.5 text-left text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 md:p-4">
                        Role
                      </th>
                      <th className="p-2.5 text-left text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 md:p-4">
                        Requested
                      </th>
                      <th className="p-2.5 text-left text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 md:p-4">
                        Available
                      </th>
                      <th className="p-2.5 text-left text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40 md:p-4">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {TALENT_ROWS.map((row, index) => (
                      <tr key={row.role} className="border-b border-neutral-90">
                        <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:p-4">
                          {row.role}
                        </td>
                        <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:p-4">
                          {row.requested}
                        </td>
                        <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:p-4">
                          {isEditingAvailability ? (
                            <input
                              type="number"
                              min={0}
                              value={availableValues[index]}
                              onChange={(e) =>
                                handleAvailabilityChange(index, e.target.value)
                              }
                              className="min-w-[100px] w-full max-w-[140px] rounded-lg border border-neutral-20 bg-white px-3 py-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 outline-none focus:border-primary-40"
                            />
                          ) : (
                            availableValues[index]
                          )}
                        </td>
                        <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-success-60 md:p-4">
                          {row.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminBulkRequestDetail;
