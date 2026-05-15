/** Title case for job role labels (underscores → spaces; each word normalized). */
export const formatRoleLabel = (value) => {
  if (value == null || value === "") return "";
  const normalized = String(value).trim().replace(/_/g, " ");
  if (!normalized) return "";
  return normalized
    .split(/\s+/)
    .map((word) => {
      if (!word) return word;
      if (word.includes("-")) {
        return word
          .split("-")
          .map((part) =>
            part ? part.charAt(0).toUpperCase() + part.slice(1).toLowerCase() : part
          )
          .join("-");
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
};

/** Title case each segment in a comma-separated roles string (e.g. table cell / summary). */
export const formatRolesRequestedDisplay = (value) => {
  if (value == null || value === "" || value === "—") return "—";
  const parts = String(value)
    .split(",")
    .map((s) => formatRoleLabel(s.trim()))
    .filter(Boolean);
  return parts.length ? parts.join(", ") : "—";
};

export const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** ISO date-only strings used by `<input type="date">` (YYYY-MM-DD). */
const ISO_DATE_ONLY = /^\d{4}-\d{2}-\d{2}/;

/**
 * Render a day count as years + months for longer spans; short spans stay in days.
 * Uses 365 days/year and distributes leftover days into months (~365/12).
 */
export function formatDaysAsYearsAndMonths(days) {
  const n = Math.round(Math.max(0, Number(days) || 0));
  if (n === 0) return "0 Days";
  if (n < 30) {
    return `${n} Day${n !== 1 ? "s" : ""}`;
  }
  let years = Math.floor(n / 365);
  let remainderDays = n % 365;
  let months = Math.round((remainderDays * 12) / 365);
  if (months === 12) {
    years += 1;
    months = 0;
  }
  const parts = [];
  if (years > 0) {
    parts.push(`${years} year${years !== 1 ? "s" : ""}`);
  }
  if (months > 0) {
    parts.push(`${months} month${months !== 1 ? "s" : ""}`);
  }
  if (parts.length === 0) {
    const fallbackMonths = Math.max(1, Math.floor(n / 30));
    parts.push(`${fallbackMonths} month${fallbackMonths !== 1 ? "s" : ""}`);
  }
  return parts.join(", ");
}

/**
 * @param {unknown} value — Day count (number / numeric string), end date (YYYY-MM-DD), or other date string.
 * @param {{ startDate?: string }} [options] — When `value` is an end date, pass preferred start date to show span in years/months.
 */
export const formatDuration = (value, options = {}) => {
  const { startDate } = options ?? {};
  if (value == null || value === "") return "—";

  if (startDate && typeof value === "string" && ISO_DATE_ONLY.test(value.trim())) {
    const start = new Date(startDate);
    const end = new Date(value.trim());
    if (
      !Number.isNaN(start.getTime()) &&
      !Number.isNaN(end.getTime()) &&
      end >= start
    ) {
      const daySpan = Math.ceil((end.getTime() - start.getTime()) / MS_PER_DAY);
      return formatDaysAsYearsAndMonths(daySpan);
    }
  }

  const n = typeof value === "number" ? value : Number(String(value).trim());
  if (!Number.isNaN(n) && n >= 0) {
    return formatDaysAsYearsAndMonths(n);
  }

  const d = new Date(value);
  if (!Number.isNaN(d.getTime())) return formatDate(value);
  return "—";
};

export const formatLocation = (value) => {
  if (value == null || value === "") return "";
  return value
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};
