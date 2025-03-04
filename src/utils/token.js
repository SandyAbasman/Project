export const TOKEN_KEY = "APP_TOKEN";
export const LOGOUT_KEY = "APP_LOGOUT";
// import axios from "axios";



export function getToken() {

  if (typeof window !== "undefined") {
    return localStorage.getItem("userData");
  }
}

// export function localStorageResponse({loginResponse}) {
 
//   localStorage.setItem(TOKEN_KEY, token);
// }

export function removeToken() {

  localStorage.removeItem("APP_TOKEN");
}
