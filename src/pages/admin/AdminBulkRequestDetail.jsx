import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useLocation } from "react-router";
import { ArrowLeft, FileText, Pencil, Upload, X } from "lucide-react";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Button from "../../components/Button";
import {
  useGetAdminBulkLabourTalentRequestsQuery,
  useGetAdminBulkLabourRequestDetailsQuery,
  useSetAdminTalentAvailabilityMutation,
  useRespondToAdminBulkLabourRequestMutation,
  useCreateAdminBulkLabourInvoicesMutation,
} from "../../redux/adminSlice";
import { formatLocation, formatRoleLabel } from "../employer/BulkLaborRequestsCreate/formatters";
import { InvoiceSentSuccessModal } from "./InvoiceSentSuccessModal";

/**
 * Full-page view for admin "Bulk Labor Request Details" (e.g. when status is Pending).
 * Design: Figma node 5356:52476
 */


export function AdminBulkRequestDetail() {
  const { requestId } = useParams();
  const { state } = useLocation();
  const request = state?.request ?? null;

  const [isEditingAvailability, setIsEditingAvailability] = useState(false);
  const [availableValues, setAvailableValues] = useState([]);
  const [showSendResponseForm, setShowSendResponseForm] = useState(false);
  const [message, setMessage] = useState("");
  const [budgetByRole, setBudgetByRole] = useState([]);
  const [files, setFiles] = useState([]);
  const [showInvoiceSuccessModal, setShowInvoiceSuccessModal] = useState(false);

  const navigate = useNavigate();
  const id = requestId ?? request?.id ?? "B-0016";
  const requestIdDisplay = request?.reference ?? request?.id ?? requestId ?? "—";
  const employer = request?.employer ?? "ABC Ltd";

  // Request-level details (status, created_at, etc.)
  const { data: requestDetails } = useGetAdminBulkLabourRequestDetailsQuery(id, {
    skip: !id,
  });

  const { data: talentData } = useGetAdminBulkLabourTalentRequestsQuery(id, { skip: !id });

  const firstTalent = useMemo(() => {
    if (!talentData) return null;
    if (Array.isArray(talentData)) return talentData[0] ?? null;
    if (Array.isArray(talentData.talent_requests)) return talentData.talent_requests[0] ?? null;
    const firstArray = Object.values(talentData).find((v) => Array.isArray(v));
    return firstArray?.[0] ?? null;
  }, [talentData]);

  const rolesLabel =
    request?.rolesRequested?.split(/[(\n]/)[0]?.trim() ??
    requestDetails?.talent_requests?.[0]?.job_role ??
    requestDetails?.talent_requests?.[0]?.job_title ??
    firstTalent?.job_role ??
    firstTalent?.job_title ??
    "Plumber";

  const dateSubmitted =
    (requestDetails?.created_at ??
      firstTalent?.created_at ??
      firstTalent?.preferred_start_date)?.slice(0, 10) ?? "—";

  const locationLabel =
    formatLocation(firstTalent?.location || "") || "Lekki, Lagos";

  const totalRequested =
    (Array.isArray(talentData)
      ? talentData
      : Array.isArray(talentData?.talent_requests)
        ? talentData.talent_requests
        : null)?.reduce((sum, tr) => sum + (tr.number_of_workers || 0), 0) ??
    firstTalent?.number_of_workers ??
    5;

  const totalAvailable =
    (Array.isArray(talentData)
      ? talentData
      : Array.isArray(talentData?.talent_requests)
        ? talentData.talent_requests
        : null)?.reduce(
      (sum, tr) => sum + (tr.availability?.available_workers || 0),
      0
    ) ?? 0;

  const shortfall =
    totalRequested && totalRequested > 0
      ? Math.max(0, totalRequested - totalAvailable)
      : 0;

  const talentRows = useMemo(() => {
    if (Array.isArray(talentData)) return talentData;
    if (Array.isArray(talentData?.talent_requests)) return talentData.talent_requests;
    const firstArray = talentData && typeof talentData === "object"
      ? Object.values(talentData).find((v) => Array.isArray(v))
      : null;
    return firstArray || [];
  }, [talentData]);

  const [setTalentAvailability, { isLoading: isSavingAvailability }] =
    useSetAdminTalentAvailabilityMutation();
  const [respondToRequest, { isLoading: isSendingResponse }] =
    useRespondToAdminBulkLabourRequestMutation();
  const [createInvoices, { isLoading: isCreatingInvoices }] =
    useCreateAdminBulkLabourInvoicesMutation();

  useEffect(() => {
    if (showSendResponseForm && talentRows.length > 0 && budgetByRole.length === 0) {
      setBudgetByRole(
        talentRows.map((tr) => ({
          role: formatRoleLabel(tr.job_role || tr.job_title || "Role") || "Role",
          workers: tr.number_of_workers ?? 0,
          amount: "",
        }))
      );
    }
  }, [showSendResponseForm, talentRows, budgetByRole.length]);

  useEffect(() => {
    if (!talentRows.length) return;
    setAvailableValues((prev) => {
      const next = talentRows.map(
        (tr) => tr.availability?.available_workers ?? tr.number_of_workers ?? 0
      );
      if (prev.length === next.length && prev.length > 0) return prev;
      return next;
    });
  }, [talentRows]);

  const handleAvailabilityChange = (rowIndex, value) => {
    const trimmed = String(value).trim();
    if (trimmed === "") {
      setAvailableValues((prev) => {
        const next = [...prev];
        next[rowIndex] = 0;
        return next;
      });
      return;
    }
    const num = parseInt(trimmed, 10);
    if (Number.isNaN(num)) return;
    setAvailableValues((prev) => {
      const next = [...prev];
      next[rowIndex] = Math.max(0, num);
      return next;
    });
  };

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
      const formData = new FormData();
      formData.append("response", message || "");
      files.forEach((entry) => {
        const file = entry?.file ?? entry;
        if (file) formData.append("files", file);
      });
      await respondToRequest({ bulk_labour_request_id: id, formData }).unwrap();
      const invoices = talentRows
        .map((tr, index) => {
          const amount = Number(budgetByRole[index]?.amount ?? 0);
          if (!tr?.id || !amount) return null;
          return { talent_request_id: tr.id, amount };
        })
        .filter(Boolean);
      if (invoices.length > 0) {
        await createInvoices({ bulk_labour_request_id: id, items: invoices }).unwrap();
      }
      setShowInvoiceSuccessModal(true);
    } catch (e) {
      // Optional: toast/error handling
    }
  };

  return (
    <div className="mb-4 flex h-auto w-full flex-col items-stretch gap-4 bg-inherit  md:gap-6 md:py-6">
      <InvoiceSentSuccessModal
        isOpen={showInvoiceSuccessModal}
        onClose={() => setShowInvoiceSuccessModal(false)}
      />
      <AdminUpperLayout />

      <div className="w-full rounded-2xl border border-neutral-90 bg-white px-2 py-4 sm:p-4 md:p-8 lg:p-[32px]">
        {/* Header – Figma 5356:52476: desktop = title left, Back right; mobile = stacked */}
        <div className="flex w-full flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-6">
          <div className="flex flex-col gap-1">
            <h1 className="font-inter text-Semi-bold-Headline-Medium leading-9 text-primary-10 md:text-[28px] md:leading-[36px]">
              Bulk Labor Request Details
            </h1>
            <div className="flex flex-col gap-0.5 md:flex-row md:items-center md:gap-2">
              <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Request ID</span>
              <span className="text-Medium-Title-Medium tracking-[0.15px] text-secondary-50">
                {requestIdDisplay}
              </span>
            </div>
          </div>
          <Link
            to="/admin/bulk-labor-requests"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-[100px] border border-primary-40 bg-white px-6 py-3 text-Medium-Body-Large font-medium tracking-[0.5px] text-primary-40 transition-all duration-700 hover:bg-primary-40 hover:text-white md:w-auto md:min-w-[240px]"
          >
            <ArrowLeft size={20} className="shrink-0" aria-hidden />
            Back to Dashboard
          </Link>
        </div>

        {/* Request Overview & Talent Summary – Figma 5356:52476 / 5402:70040: desktop 3-col grid rows, mobile stacked */}
        <div className="mt-6 flex flex-col gap-6 md:mt-12">
          <div className="overflow-hidden rounded-2xl bg-secondary-98">
            <div className="flex h-[76px] items-center bg-secondary-40 px-4 py-4 md:px-6">
              <h2 className="font-inter text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-white">
                Request Overview & Talent Summary
              </h2>
            </div>
            {/* Content block – 3-column grid so columns align across rows (avoids scattered flex justify-between) */}
            <div className="flex flex-col gap-6 bg-white p-4 md:gap-[24px] md:p-4 md:px-6">
              {/* Row 1: Job Role | Employer | Total Roles */}
              <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Job Role</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{rolesLabel}</span>
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Employer</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{employer}</span>
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Total Roles</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{talentRows.length || 1}</span>
                </div>
              </div>
              {/* Row 2: Date Submitted | Location | Start Date */}
              <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Date Submitted</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{dateSubmitted}</span>
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Location</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">{locationLabel}</span>
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Start Date</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-neutral-20">
                    {(firstTalent?.preferred_start_date || "").slice(0, 10) || "—"}
                  </span>
                </div>
              </div>
              {/* Row 3: Total Requested | Available | Shortfall – Figma: secondary-40, success-40, error-50 */}
              <div className="grid grid-cols-1 gap-3 md:min-h-[71px] md:grid-cols-3 md:items-center md:gap-6">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Total Requested</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-secondary-40">
                    {totalRequested ? `${totalRequested} ${rolesLabel}${totalRequested !== 1 ? "s" : ""}` : "—"}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Available:</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-success-40">
                    {totalAvailable > 0 ? totalAvailable : "—"}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-inter text-Regular-Body-Large tracking-[0.5px] text-neutral-40">Shortfall:</span>
                  <span className="font-inter text-Medium-Title-Medium tracking-[0.15px] text-error-50">
                    {shortfall > 0 ? shortfall : "—"}
                  </span>
                </div>
              </div>
              {/* Special Requirements – Figma 5402:70087: border 0.5px secondary-40, rounded-8, p-16, body neutral-30 */}
              <div className="rounded-lg border border-secondary-40 bg-white p-4 md:rounded-[8px] md:border-[0.5px] md:p-6">
                <h3 className="font-inter text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-20">
                  Special Requirements
                </h3>
                <p className="mt-1 font-inter whitespace-pre-line text-Regular-Body-Large tracking-[0.5px] text-neutral-30">
                  {firstTalent?.notes?.trim() || "—"}
                </p>
              </div>
            </div>
          </div>

          {/* Send Response to Employer – full-width mobile CTA per Figma */}
          {!showSendResponseForm && (
            <div className="px-0 sm:px-4">
              <Button
                type="button"
                onClick={() => setShowSendResponseForm(true)}
                className="flex h-11 w-full items-center justify-center gap-2.5 rounded-[100px] bg-primary-40 px-6 py-2 text-Medium-Body-Large font-medium tracking-[0.5px] text-white hover:bg-primary-50"
              >
                Send Response to Employer
              </Button>
            </div>
          )}

          {/* Talent Availability Breakdown – Figma 5356:52540: header with Edit Availability right; table Role | Requested | Available | Status */}
          {!showSendResponseForm && (
            <div className="overflow-hidden rounded-2xl bg-secondary-95 md:rounded-[16px]">
              <div className="flex flex-col gap-4 bg-secondary-40 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6">
                <h2 className="font-inter text-Semi-bold-Title-Medium leading-6 tracking-[0.15px] text-white">
                  Talent Availability Breakdown
                </h2>
                <button
                  type="button"
                  onClick={async () => {
                    if (!isEditingAvailability) {
                      setIsEditingAvailability(true);
                      return;
                    }
                    try {
                      const rowsToUpdate = talentRows.length ? talentRows : [];
                      for (let i = 0; i < rowsToUpdate.length; i += 1) {
                        const tr = rowsToUpdate[i];
                        if (!tr?.id) continue;
                        const available_workers = Number(availableValues[i] ?? 0);
                        await setTalentAvailability({
                          talent_request_id: tr.id,
                          available_workers,
                          comment: tr.availability?.comment ?? "",
                        }).unwrap();
                      }
                      setIsEditingAvailability(false);
                      setShowSendResponseForm(true);
                    } catch (e) {
                      // Optional: add toast/error handling if desired
                    }
                  }}
                  disabled={isSavingAvailability}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[100px] border border-secondary-40 bg-white px-6 py-2.5 text-Medium-Body-Large font-medium tracking-[0.5px] text-secondary-40 hover:bg-secondary-98 disabled:opacity-60 md:h-11 md:w-auto md:min-w-[200px]"
                >
                  <Pencil size={20} className="shrink-0" />
                  {isEditingAvailability ? "Save Changes" : "Edit Availability"}
                </button>
              </div>
              <div className="rounded-b-2xl bg-secondary-95 p-4 md:rounded-b-[16px] md:p-6">
                <div className="overflow-hidden rounded-2xl bg-white md:rounded-[16px]">
                  {/* Table header – desktop 4 cols, mobile stacked/cards */}
                  <div className="hidden border-b border-neutral-90 bg-secondary-98 md:grid md:grid-cols-4 md:gap-4 md:py-3 md:px-4">
                    <div className="py-2 px-3 md:p-2.5">
                      <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Role</span>
                    </div>
                    <div className="py-2 px-3 md:p-2.5">
                      <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Requested</span>
                    </div>
                    <div className="py-2 px-3 md:p-2.5">
                      <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Available</span>
                    </div>
                    <div className="py-2 px-3 md:p-2.5">
                      <span className="text-Semi-bold-Title-Medium tracking-[0.15px] text-neutral-40">Status</span>
                    </div>
                  </div>
                  {(talentRows.length ? talentRows : [{ id: "fallback", job_role: rolesLabel, number_of_workers: totalRequested || 0 }]).map((row, index) => {
                    const requested = row.number_of_workers ?? 0;
                    const available = Number(availableValues[index] ?? row.availability?.available_workers ?? 0);
                    const statusLabel = available >= requested && requested > 0 ? "Fully Available" : requested > 0 ? "Shortfall" : "—";
                    const statusClass = statusLabel === "Fully Available" ? "text-success-60" : statusLabel === "Shortfall" ? "text-error-50" : "text-neutral-40";
                    return (
                      <div
                        key={row.id ?? row.job_role ?? row.job_title ?? index}
                        className="flex flex-col gap-2 border-b border-neutral-90 py-3 last:border-b-0 md:grid md:grid-cols-4 md:items-center md:gap-4 md:py-3 md:px-4"
                      >
                        <div className="flex items-center justify-between px-3 md:justify-start md:px-0">
                          <span className="text-Semi-bold-Title-Medium text-neutral-40 md:hidden">Role</span>
                          <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                            {formatRoleLabel(row.job_role || row.job_title || "") || "—"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between px-3 md:justify-start md:px-0">
                          <span className="text-Semi-bold-Title-Medium text-neutral-40 md:hidden">Requested</span>
                          <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                            {requested}
                          </span>
                        </div>
                        <div className="flex items-center justify-between px-3 md:justify-start md:px-0">
                          <span className="text-Semi-bold-Title-Medium text-neutral-40 md:hidden">Available</span>
                          {isEditingAvailability ? (
                            <input
                              type="number"
                              min={0}
                              value={availableValues[index] ?? ""}
                              onChange={(e) =>
                                handleAvailabilityChange(index, e.target.value)
                              }
                              className="w-20 rounded-lg border border-neutral-90 bg-white px-2 py-1.5 text-Regular-Body-Large text-neutral-40 outline-none focus:border-primary-40"
                            />
                          ) : (
                            <span className="text-Regular-Body-Large tracking-[0.5px] text-neutral-40">
                              {availableValues[index] ?? "—"}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between px-3 md:justify-start md:px-0">
                          <span className="text-Semi-bold-Title-Medium text-neutral-40 md:hidden">Status</span>
                          <span className={`text-Regular-Body-Large tracking-[0.5px] ${statusClass}`}>
                            {statusLabel}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Send Response to Employer form – mobile-first */}
          {showSendResponseForm && (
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

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-6">
                  <button
                    type="button"
                    onClick={() => setShowSendResponseForm(false)}
                    className="flex h-11 w-full items-center justify-center rounded-[100px] border border-neutral-90 bg-white py-2 px-6 text-Medium-Body-Large font-medium text-neutral-40 hover:bg-neutral-98 sm:w-auto"
                  >
                    Cancel
                  </button>
                  <Button
                    type="button"
                    onClick={handleSendResponse}
                    disabled={isSendingResponse || isCreatingInvoices}
                    className="h-11 w-full rounded-[100px] bg-primary-40 px-8 py-2.5 text-Medium-Body-Large font-medium text-white hover:bg-primary-50 disabled:opacity-60 sm:w-auto"
                  >
                    {isSendingResponse || isCreatingInvoices
                      ? "Sending Response..."
                      : "Send Response & Create Invoice"}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminBulkRequestDetail;
