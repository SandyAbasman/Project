/**
 * Person name for a hired employee on job/payment payloads.
 * Prefer candidate_name, then user.name + user.last_name — not company_name.
 */
export function employeeNameFromPayment(payment) {
  const fromCandidate = payment?.candidate_name?.trim();
  if (fromCandidate) return fromCandidate;
  const u = payment?.user;
  if (u) {
    const parts = [u.name, u.last_name].filter((x) => x && String(x).trim());
    if (parts.length) return parts.join(" ");
  }
  return "—";
}
