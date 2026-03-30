import { employeeNameFromPayment } from "../../utils/employee-display-name";
import { formatDate } from "../../utils/date-formatter";

export function normalizePaymentRequestsList(raw) {
  if (raw == null) return [];
  if (Array.isArray(raw)) return raw;
  if (Array.isArray(raw.results)) return raw.results;
  if (Array.isArray(raw.data)) return raw.data;
  return [];
}

function talentDisplayName(p) {
  const pr = p?.payment_request;
  const u = pr?.user;
  if (u) {
    const parts = [u.name, u.last_name].filter((x) => x && String(x).trim());
    if (parts.length) return parts.join(" ");
  }
  return employeeNameFromPayment(p);
}

function adminReviewLabel(p) {
  if (p?.payment_complete === true) return "Paid";
  const ar = p?.payment_request?.admin_review;
  if (ar == null || ar === "") return "—";
  return String(ar).replace(/_/g, " ");
}

function completionDateLabel(p) {
  const pr = p?.payment_request;
  return formatDate(
    p?.job_completion_date ?? pr?.updated_at ?? p?.updated_at,
  );
}

function datePaidLabel(p) {
  return formatDate(
    p?.payment_date ?? p?.payment_request?.updated_at ?? p?.updated_at,
  );
}

/** Rows for Pending + Completed tables (shared display fields). */
export function mapToAdminPayoutRow(p, index = 0) {
  const salaryNum = Number(p?.salary);
  const amount = Number.isFinite(salaryNum) ? salaryNum : 0;
  return {
    id: p?.id ?? p?.reference ?? `payment-row-${index}`,
    raw: p,
    Talent: talentDisplayName(p) || "—",
    job: p?.title?.trim() || "—",
    employerName: p?.user?.company_name?.trim() || "—",
    amount,
    date: completionDateLabel(p),
    status: adminReviewLabel(p),
    datePaid: datePaidLabel(p),
  };
}

export function filterPendingPayouts(list) {
  return list.filter((p) => {
    if (String(p?.status ?? "").toLowerCase() !== "completed") return false;
    if (!p?.payment_request) return false;
    if (p.payment_complete === true) return false;
    const ar = p.payment_request?.admin_review;
    return ar !== "approved";
  });
}

export function filterCompletedPayouts(list) {
  return list.filter((p) => {
    if (p?.payment_complete === true) return true;
    if (p?.payment_request?.admin_review === "approved") return true;
    return false;
  });
}

/** Transaction log row (search + full history). */
export function mapToTransactionRow(p, index = 0) {
  const base = mapToAdminPayoutRow(p, index);
  const paid = p?.payment_complete === true;
  return {
    id: String(p?.reference ?? p?.id ?? `tx-${index}`),
    job: base.job,
    talent: base.Talent,
    employer: base.employerName,
    amount: base.amount,
    status: paid ? "Paid" : "Pending",
    date: base.datePaid,
  };
}
