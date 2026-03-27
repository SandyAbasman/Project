/**
 * Build user-facing text from typical Django/DRF (and similar) JSON bodies.
 * @param {unknown} data - `response.data` or RTK unwrap rejection payload
 * @param {string | null} fallback
 * @returns {string | null}
 */
function messageFromApiPayload(data, fallback) {
  if (data == null) return fallback ?? null;
  if (typeof data === "string") {
    const t = data.trim();
    return t || (fallback ?? null);
  }
  if (typeof data !== "object") return fallback ?? null;

  if (typeof data.detail === "string" && data.detail.trim()) {
    return data.detail.trim();
  }
  if (Array.isArray(data.detail)) {
    const parts = data.detail.map(String).filter(Boolean);
    if (parts.length) return parts.join(", ");
  }

  if (typeof data.message === "string" && data.message.trim()) {
    return data.message.trim();
  }
  if (typeof data.msg === "string" && data.msg.trim()) {
    return data.msg.trim();
  }

  const skip = new Set([
    "detail",
    "message",
    "msg",
    "user",
    "access_token",
    "refresh_token",
    "token",
  ]);
  const parts = [];
  for (const [key, val] of Object.entries(data)) {
    if (skip.has(key)) continue;
    if (Array.isArray(val)) {
      for (const item of val) {
        if (typeof item === "string" && item.trim()) {
          parts.push(`${key}: ${item.trim()}`);
        }
      }
    } else if (typeof val === "string" && val.trim()) {
      parts.push(`${key}: ${val.trim()}`);
    }
  }
  if (parts.length) return parts.join("; ");

  return fallback ?? null;
}

/**
 * RTK `unwrap()` errors: often the axios `response.data` object, sometimes `{ data }`.
 */
export function getApiErrorToastMessage(
  error,
  fallback = "Something went wrong. Please try again.",
) {
  if (error == null) return fallback;
  if (typeof error === "string") {
    const t = error.trim();
    return t || fallback;
  }
  const payload = error?.data !== undefined ? error.data : error;
  const msg = messageFromApiPayload(payload, null);
  return msg != null && msg !== "" ? msg : fallback;
}

/**
 * Success responses: use backend `detail` / `message` when present.
 */
export function getApiSuccessToastMessage(data, fallback = "Success") {
  const msg = messageFromApiPayload(data, null);
  return msg != null && msg !== "" ? msg : fallback;
}
