import { toast } from "react-toastify";

export const ACT_ON_JOB_OFFER_ID_VERIFY_MESSAGE =
  "Congratulations on getting hired. To move forward with this job, please click on your profile to verify your identity.";

/** Success JSON from API: prefer explicit message fields. */
export function getApiSuccessMessage(data) {
  if (data == null) return "";
  if (typeof data === "string") return data.trim();
  if (typeof data.message === "string" && data.message.trim()) {
    return data.message.trim();
  }
  if (typeof data.detail === "string" && data.detail.trim()) {
    return data.detail.trim();
  }
  return "";
}

/**
 * Error payload from axiosBaseQuery: usually `response.data` (DRF JSON) or a string.
 */
export function getApiErrorMessage(error) {
  if (error == null) return "";
  if (typeof error === "string") return error.trim();

  if (typeof error.detail === "string" && error.detail.trim()) {
    return error.detail.trim();
  }
  if (Array.isArray(error.detail) && error.detail.length > 0) {
    const first = error.detail[0];
    if (typeof first === "string") return first.trim();
    if (first != null) return String(first);
  }

  if (Array.isArray(error.non_field_errors) && error.non_field_errors.length > 0) {
    const first = error.non_field_errors[0];
    if (typeof first === "string") return first.trim();
    return String(first);
  }

  for (const val of Object.values(error)) {
    if (Array.isArray(val) && val.length > 0 && typeof val[0] === "string") {
      return val[0].trim();
    }
  }

  if (typeof error.message === "string" && error.message.trim()) {
    const m = error.message.trim();
    if (!/^Request failed with status code \d+$/i.test(m)) {
      return m;
    }
  }

  if (typeof error.error === "string") return error.error.trim();

  return "";
}

/** @deprecated use getApiErrorMessage */
export function normalizeApiErrorText(error) {
  return getApiErrorMessage(error);
}

export function isNotHiredVerifyIdMessage(text) {
  const t = text.toLowerCase();
  return (
    t.includes("not been hired") &&
    (t.includes("verify") || t.includes("profile") || t.includes("dashboard"))
  );
}

export function showActOnJobOfferErrorToast(error) {
  const apiText = getApiErrorMessage(error);
  const legacyCombined =
    `${apiText} Check your profile or dashboard to verify your ID`.trim();
  if (
    isNotHiredVerifyIdMessage(apiText) ||
    isNotHiredVerifyIdMessage(legacyCombined)
  ) {
    toast.success(ACT_ON_JOB_OFFER_ID_VERIFY_MESSAGE);
  } else {
    toast.error(
      apiText ||
        "Something went wrong. Check your profile or dashboard to verify your ID.",
    );
  }
}
