import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employeeSlice = createApi({
  reducerPath: "employeeApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["employee", 'user', 'jobs'],

  endpoints: (builder) => ({
    getEmployeeDashboard: builder.query({
      query: (payload) => ({
        url: `/profile/get-dashboard/`,
        method: "GET",
        data: payload
      }),
      providesTags: ["user"],
    }),
    getEmployeeUserJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-jobs-all/${payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["jobs"],
    }),


  }),
});

export const {
  useGetEmployeeDashboardQuery,
  useGetEmployeeUserJobsMutation
} = employeeSlice;