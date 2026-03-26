import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useLocation } from "react-router";
import { ArrowLeft, FileText, Upload, X } from "lucide-react";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Button from "../../components/Button";
import {
  useCreateAdminBulkLabourInvoicesMutation,
  useRespondToAdminBulkLabourRequestMutation,
  useGetAdminBulkLabourTalentRequestsQuery,
} from "../../redux/adminSlice";
import { InvoiceSentSuccessModal } from "./InvoiceSentSuccessModal";
import { formatRoleLabel } from "../employer/BulkLaborRequestsCreate/formatters";

/**
 * Send Response to Employer page. Design: Figma 5356:52681
 */
export function AdminBulkRequestSendResponse() {
  const { requestId } = useParams();
  const { state } = useLocation();
  const request = state?.request ?? null;

  const [message, setMessage] = useState("");
  const [budgetByRole, setBudgetByRole] = useState([]);
  const [files, setFiles] = useState([]);
  const [showInvoiceSuccessModal, setShowInvoiceSuccessModal] = useState(false);

  const id = requestId ?? request?.id ?? "B-0016";
  const requestIdDisplay = request?.reference ?? request?.id ?? requestId ?? "—";
  const employer = request?.employer ?? "ABC Ltd";
  const rolesLabel =
    formatRoleLabel(request?.rolesRequested?.split(/[(\n]/)[0]?.trim() ?? "") || "Plumber";

  const { data: talentData } = useGetAdminBulkLabourTalentRequestsQuery(id, {
    skip: !id,
  });

  const talentRows = useMemo(() => {
    if (!talentData) return [];
    if (Array.isArray(talentData)) return talentData;
    if (Array.isArray(talentData.talent_requests)) return talentData.talent_requests;
    const firstArray = Object.values(talentData).find((v) => Array.isArray(v));
    return firstArray || [];
  }, [talentData]);

  const specialRequirements =
    (talentRows[0]?.notes && String(talentRows[0].notes).trim()) ||
    (request?.notes && String(request.notes).trim()) ||
    "";

  const [respondToRequest, { isLoading: isSendingResponse }] =
    useRespondToAdminBulkLabourRequestMutation();
  const [createInvoices, { isLoading: isCreatingInvoices }] =
    useCreateAdminBulkLabourInvoicesMutation();

  useEffect(() => {
    if (!talentRows.length) return;
    setBudgetByRole((prev) => {
      // If user already started editing, don't overwrite
      if (prev.length) return prev;
      return talentRows.map((tr) => ({
        role: formatRoleLabel(tr.job_role || tr.job_title || "Role") || "Role",
        workers: tr.number_of_workers ?? 0,
        amount: "",
      }));
    });
  }, [talentRows]);

  const handleBudgetChange = (index, value) => {
    setBudgetByRole((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], amount: value };
      return next;
    });
  };

  const handleBrowseFiles = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.onchange = (e) => {
      const chosen = e.target.files ? Array.from(e.target.files) : [];
      setFiles((prev) => [...prev, ...chosen.map((f) => ({ file: f, progress: 100 }))]);
    };
    input.click();
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSendResponse = async () => {
    try {
      // 1) respond-to-request (multipart/form-data)
      const formData = new FormData();
      formData.append("response", message || "");
      files.forEach((entry) => {
        const file = entry?.file ?? entry;
        if (file) formData.append("files", file);
      });
      await respondToRequest({ bulk_labour_request_id: id, formData }).unwrap();

      // 2) create-invoices (JSON)
      const sourceTalent = talentRows.length ? talentRows : request?.talent_requests || [];
      const invoices = sourceTalent
        .map((tr, index) => {
          const amount = Number(budgetByRole[index]?.amount ?? 0);
          if (!tr?.id || !amount) return null;
          return {
            talent_request_id: tr.id,
            amount,
          };
        })
        .filter(Boolean);

      if (invoices.length > 0) {
        await createInvoices({ bulk_labour_request_id: id, items: invoices }).unwrap();
      }
      setShowInvoiceSuccessModal(true);
    } catch (e) {
      // Optionally add toast/error handling
    }
  };

  return (
    <div className="mb-4 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:p-6">
      <InvoiceSentSuccessModal
        isOpen={showInvoiceSuccessModal}
        onClose={() => setShowInvoiceSuccessModal(false)}
      />
      <AdminUpperLayout />

      <div className="w-full rounded-2xl border border-neutral-90 bg-white p-4 md:p-8">
        {/* Header */}
        <div className="flex w-full flex-col gap-1">
          <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-Semi-bold-Headline-Small leading-tight text-primary-10 md:text-Semi-bold-Headline-Medium md:leading-9">
              Send Response to Employer
            </h1>
            <Link
              to="/admin/bulk-labor-requests"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-[100px] border border-primary-40 bg-white px-6 py-3 text-Medium-Body-Small font-medium tracking-[0.5px] text-primary-40 transition-all duration-700 hover:bg-primary-40 hover:text-white sm:w-auto sm:min-w-[200px] md:text-Medium-Body-Large"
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
              {requestIdDisplay}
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
            <div className="flex flex-col gap-6 bg-white p-4 md:gap-[24px] md:p-4 md:px-6">
              <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Job Role</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{rolesLabel}</span>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Employer</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{employer}</span>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Total Roles</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">1</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Date Submitted</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">2025-07-02</span>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Location</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">Lekki, Lagos</span>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Start Date</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">June 26th, 2025</span>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Total Requested</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-secondary-40">5 Plumbers</span>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Available:</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-success-40">5 Plumbers</span>
                </div>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Shortfall:</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-error-50">0</span>
                </div>
              </div>
              <div className="rounded-lg border border-secondary-40 bg-white p-4 md:rounded-[8px] md:border-[0.5px] md:p-6">
                <h3 className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-20">
                  Special Requirements
                </h3>
                {specialRequirements ? (
                  <p className="mt-1 font-inter whitespace-pre-line text-Regular-Body-Large tracking-[0.5px] text-neutral-30">
                    {specialRequirements}
                  </p>
                ) : (
                  <p className="mt-1 font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-50">
                    —
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Send Response to Employer section */}
          <div className="flex flex-col gap-6 rounded-2xl bg-secondary-95 p-4">
            <div className="bg-secondary-40 px-4 py-4">
              <h2 className="text-Semi-bold-Title-Medium text-white">
                Send Response to Employer
              </h2>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-Medium-Body-Large text-neutral-20">
                  Message to Employer
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Explain the talent availability and next steps here..."
                  rows={5}
                  className="w-full resize-y rounded-lg border border-neutral-80 bg-white px-4 py-3 text-Regular-Body-Large tracking-[0.5px] text-neutral-30 placeholder:text-neutral-60 outline-none focus:border-primary-40"
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-Medium-Body-Large text-neutral-20">
                  Upload Supporting Documents
                </span>
                <div
                  className="flex flex-col items-center justify-center gap-4 rounded border-2 border-dashed border-neutral-80 bg-white p-6"
                  role="button"
                  tabIndex={0}
                  onClick={handleBrowseFiles}
                  onKeyDown={(e) => e.key === "Enter" && handleBrowseFiles()}
                >
                  <Upload size={32} className="text-neutral-60" />
                  <p className="text-center text-Regular-Body-Medium text-neutral-20">
                    Upload invoice, or any supporting documents
                  </p>
                  <p className="text-center text-Regular-Body-Small text-neutral-40">
                    Accepted formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB each)
                  </p>
                  <Button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBrowseFiles();
                    }}
                    className="rounded-[100px] border border-neutral-80 bg-white px-6 py-1.5 text-Medium-Body-Small text-neutral-20 hover:bg-neutral-98"
                  >
                    Browse Files
                  </Button>
                </div>
                {files.length > 0 && (
                  <ul className="flex flex-col gap-2">
                    {files.map((entry, index) => (
                      <li
                        key={`${entry.file.name}-${index}`}
                        className="flex items-center justify-between gap-4 rounded-lg bg-neutral-98 py-3 px-4"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText size={24} className="shrink-0 text-neutral-60" />
                          <span className="truncate text-Regular-Body-Large text-neutral-20">
                            {entry.file.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-Regular-Body-Small text-secondary-40">
                            {entry.progress}%
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="rounded p-1 text-neutral-60 hover:bg-neutral-90 hover:text-neutral-20"
                            aria-label={`Remove ${entry.file.name}`}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-col gap-4 rounded-lg border border-neutral-90 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-90 pb-4">
                  <h3 className="text-Semi-bold-Title-Medium text-neutral-20">
                    Set Budget for Each Role
                  </h3>
                </div>
                <div className="flex flex-col gap-2">
                  {budgetByRole.map((row, index) => (
                    <div
                      key={`${row.role}-${index}`}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-neutral-95 p-3"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-Medium-Title-Medium text-neutral-20">
                          {row.role}
                        </span>
                        <span className="text-Regular-Body-Large text-neutral-40">
                          {row.workers} workers needed
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-Regular-Body-Large text-neutral-40">₦</span>
                        <input
                          type="number"
                          min={0}
                          value={row.amount}
                          onChange={(e) => handleBudgetChange(index, e.target.value)}
                          placeholder="0"
                          className="w-[140px] rounded-lg border border-neutral-90 bg-white px-3 py-2.5 text-Regular-Body-Large text-neutral-40 outline-none focus:border-primary-40"
                        />
                        <span className="text-Regular-Body-Small text-neutral-40">total</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border-l-4 border-secondary-40 bg-secondary-95 px-4 py-3">
                  <p className="text-Medium-Label-Large text-secondary-30">
                    Note: Set the total budget for each role. This will be used to generate the
                    invoice for the employer.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={`/admin/bulk-labor-requests/${id}`}
                  className="inline-flex items-center justify-center rounded-[100px] border border-neutral-70 bg-white px-6 py-2.5 text-Medium-Body-Large font-medium text-neutral-40 hover:bg-neutral-98"
                >
                  Cancel
                </Link>
                <Button
                  type="button"
                  onClick={handleSendResponse}
                  disabled={isSendingResponse || isCreatingInvoices}
                  className="rounded-[100px] bg-primary-40 px-8 py-2.5 text-Medium-Body-Large font-medium text-white hover:bg-primary-50 disabled:opacity-60"
                >
                  {isSendingResponse || isCreatingInvoices
                    ? "Sending Response..."
                    : "Send Response & Create Invoice"}
                </Button>
              </div>
            </div>
          </div>

          {/* Talent Availability Breakdown (read-only) */}
          <div className="overflow-hidden rounded-2xl bg-secondary-95">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-secondary-40 px-4 py-4">
              <h2 className="text-Semi-bold-Title-Medium text-white">
                Talent Availability Breakdown
              </h2>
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
                    {talentRows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="p-4 text-center text-Regular-Body-Large text-neutral-40"
                        >
                          No talent availability data yet.
                        </td>
                      </tr>
                    ) : (
                      talentRows.map((tr) => {
                        const requested = tr.number_of_workers ?? 0;
                        const available = tr.availability?.available_workers ?? 0;
                        let statusLabel = "Not Available";
                        if (available >= requested && requested > 0) {
                          statusLabel = "Fully Available";
                        } else if (available > 0 && available < requested) {
                          statusLabel = "Partially Available";
                        }

                        return (
                          <tr key={tr.id} className="border-b border-neutral-90">
                            <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:p-4">
                              {formatRoleLabel(tr.job_role || tr.job_title || "") || "—"}
                            </td>
                            <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:p-4">
                              {requested}
                            </td>
                            <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-neutral-40 md:p-4">
                              {available}
                            </td>
                            <td className="p-2.5 text-Regular-Body-Large tracking-[0.5px] text-success-60 md:p-4">
                              {statusLabel}
                            </td>
                          </tr>
                        );
                      })
                    )}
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

export default AdminBulkRequestSendResponse;
