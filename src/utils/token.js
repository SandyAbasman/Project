export function getToken() {
  if (typeof window !== "undefined") {
    const userData = localStorage.getItem("userData");
    if (userData) {
      const { access_token: token } = JSON.parse(userData);
      return token;
    }
  }
}

export function removeToken() {
  localStorage.removeItem("userData");
  window.location.reload()
 
}
