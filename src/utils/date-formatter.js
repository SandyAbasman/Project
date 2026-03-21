export function formatDate(isoString, locale = "en-US") {
  if (isoString == null || isoString === "") {
    return "—";
  }
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Raw start date from job payloads (`/jobs/get-applications/`, notifications, etc.).
 * Prefer snake_case `start_date` (employer Create Job + typical DRF); allow `startDate` if ever camelCased.
 * Treats missing serializer defaults (Unix epoch / 1970-01-01) as absent.
 */
export function getJobStartDateRaw(job) {
  if (job == null || typeof job !== "object") {
    return null;
  }
  const raw = job.start_date ?? job.startDate;
  if (raw == null || raw === "") {
    return null;
  }
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  const isEpochPlaceholder =
    date.getUTCFullYear() === 1970 &&
    date.getUTCMonth() === 0 &&
    date.getUTCDate() === 1;
  if (isEpochPlaceholder) {
    return null;
  }
  return raw;
}

export function formatJobStartDate(job, locale = "en-US") {
  const raw = getJobStartDateRaw(job);
  if (raw == null) {
    return "—";
  }
  return formatDate(raw, locale);
}

//Move to another file
export function formatNigeriaTime(isoString) {
  const date = new Date(isoString);

  return date.toLocaleTimeString("en-US", {
    timeZone: "Africa/Lagos",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatToNaira(amount) {
  return amount?.toLocaleString("en-NG", {
    style: "currency",
    currency: "NGN",
  });
}

export const formatAmount = (amount) => {
        return amount.toLocaleString()
    }
