import axios from "axios";
// import { getToken } from "../../utils/token";

// const userData = getToken();

// const { access_token: token } = JSON.parse(userData);

// console.log(token);
// if (token) {
//   axios.defaults.headers.common.Authorization = `Bearer ${token}`;
// }

const axiosBaseQuery =
  ({ baseUrl } = { baseUrl: "" }) =>
  async ({ url, method, data, params, headers }) => {
    try {
      const result = await axios({
        url: baseUrl + url,
        method,
        data,
        params,
        headers,
        withCredentials: true,
      });
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError;
      if (err.response) {
        // if (err.response.status === 401) {
        //   removeToken();
        //   window.location.replace("/login");
        // }
      }
      return {
        error: err.response?.data || err.message,
      };
    }
  };

export default axiosBaseQuery;
