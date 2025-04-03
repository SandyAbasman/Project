import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employeeSlice = createApi({
  reducerPath: "employeeApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["employee", 'user', 'jobs', 'notifications'],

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
    getEmployeeNotifications: builder.query({
      query: (payload) => ({
        url: `/profile/get-notifications/`,
        method: "GET",
        data: payload
      }),
      providesTags: ["notifications"],
    }),


  }),
});

export const {
  useGetEmployeeDashboardQuery,
  useGetEmployeeUserJobsMutation,
  useGetEmployeeNotificationsQuery,
} = employeeSlice;