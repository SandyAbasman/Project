export function getToken() {
  if (typeof window !== "undefined") {
    const userData = localStorage.getItem("userData");
    if (userData) {
      const { access_token: token } = JSON.parse(userData);
      return token;
    }
  }
}

/** `userData` from login / Google signup (`Login.jsx`, `GoogleLogin.jsx`). */
export function getUserIdFromStorage() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("userData");
  if (!raw) return null;
  try {
    const { userId } = JSON.parse(raw);
    return userId != null && userId !== "" ? String(userId) : null;
  } catch {
    return null;
  }
}

export function removeToken() {
  localStorage.removeItem("userData");
 
}
