import axios from "axios";
import { getToken, removeToken } from "../../utils/token";

const axiosBaseQuery =
  ({ baseUrl } = { baseUrl: "" }) =>
  async ({ url, method, data, params, headers }) => {
    const token = getToken();
    if (token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    }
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
        console.log(err.response);
        if (err.response.status === 403 || err.response.status === 401) {
          removeToken();
          window.location.replace("/login");
        }
      }
      return {
        error: err.response?.data || err.message,
      };
    }
  };

export default axiosBaseQuery;
