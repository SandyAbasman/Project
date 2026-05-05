import axios from "axios";
import { getToken, removeToken } from "../../utils/token";

const LOGIN_HREF = "/login";

/**
 * Parses API error/detail payloads DRF/JWT commonly return when the session is invalid.
 * @returns {boolean} Whether the body clearly indicates authentication failure (not RBAC forbidden).
 */
function responseBodyIndicatesUnauthenticated(data) {
  if (!data || typeof data !== "object") return false;

  const code = String(data.code ?? "").toLowerCase();
  if (
    code === "token_not_valid" ||
    code === "token_expired" ||
    code === "not_authenticated"
  ) {
    return true;
  }

  /** @type {string[]} */
  const parts = [];
  const push = (v) => {
    if (typeof v === "string") parts.push(v);
    else if (Array.isArray(v)) v.forEach((x) => typeof x === "string" && parts.push(x));
  };
  push(data.detail);
  push(data.message);
  push(data.error);

  const text = parts.join(" ").trim().toLowerCase();
  if (!text) return false;

  const needles = [
    "not authenticated",
    "credentials were not provided",
    "authentication credentials were not provided",
    "token has expired",
    "given token has expired",
    "signature has expired",
    "invalid token",
    "login required",
    "session expired",
    "authentication failed",
  ];
  return needles.some((needle) => text.includes(needle));
}

/**
 * Treat 401 plus explicit “session invalid” messages on other statuses as logout + login redirect.
 */
function shouldForceLoginRedirect(httpStatus, data) {
  if (httpStatus === 401) return true;
  return responseBodyIndicatesUnauthenticated(data);
}

function redirectToLogin() {
  removeToken();
  delete axios.defaults.headers.common.Authorization;
  if (typeof window === "undefined") return;
  const rawPath = `${window.location.pathname}${window.location.search || ""}`;
  const isAuthRoute =
    rawPath === LOGIN_HREF ||
    rawPath.startsWith(`${LOGIN_HREF}?`) ||
    rawPath.includes("/signup") ||
    rawPath.includes("/login");
  /** Avoid reloading login while submitting credentials or registering. */
  if (isAuthRoute) return;

  window.location.assign(LOGIN_HREF);
}

const axiosBaseQuery =
  ({ baseUrl } = { baseUrl: "" }) =>
  async ({ url, method, data, params, headers, responseType }) => {
    const token = getToken();
    if (token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common.Authorization;
    }
    try {
      const result = await axios({
        url: baseUrl + url,
        method,
        data,
        params,
        headers,
        responseType,
        withCredentials: true,
      });
      /** Rare: HTTP 200 with an explicit authentication failure envelope */
      if (responseBodyIndicatesUnauthenticated(result.data)) {
        redirectToLogin();
        return { error: result.data };
      }
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError;
      if (err.response) {
        const status = err.response.status;
        const payload = err.response.data;
        if (shouldForceLoginRedirect(status, payload)) {
          redirectToLogin();
        }
      }
      return {
        error: err.response?.data || err.message,
      };
    }
  };

export default axiosBaseQuery;
