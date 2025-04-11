// export const TOKEN_KEY = "APP_TOKEN";
// export const LOGOUT_KEY = "APP_LOGOUT";
// import axios from "axios";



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
 
}
