import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employeeSlice = createApi({
  reducerPath: "employeeApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["employee"],

  endpoints: (builder) => ({

    getEmployeeJobs: builder.mutation({
      query: () => ({
        url: `/admin/accept`,
        method: "GET",
      }),
    //   invalidatesTags: ["Admin"],
    }),
   
  }),
});

export const {
  useGetEmployeeJobsMutation,
  
} = employeeSlice;
