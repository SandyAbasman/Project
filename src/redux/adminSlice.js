import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const adminSlice = createApi({
  reducerPath: "adminApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["Admin", "Dashboard", "Jobs"],

  endpoints: (builder) => ({
    AcceptJobApplication: builder.mutation({
      query: (payload) => ({
        url: `/admin/accept`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Admin"],
    }),

    getDashboardStats: builder.query({
      query: () => ({
        url: `/admin/get-dashboard-stats/`,
        method: "GET",
      }),
      invalidatesTags: ["Dashboard"],
    }),

    getDashboardGraph: builder.query({
      query: () => ({
        url: `/admin/get-dashboard-graph/`,
        method: "GET",
      }),
      invalidatesTags: ["Dashboard"],
    }),

    getJobsAll: builder.mutation({
      query: (payload) => ({
        url: `/admin/get-jobs-all/${payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),
    getEmployees: builder.mutation({
      query: (payload) => ({
        url: `/admin/get-users/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["jobs"],
    }),
    getEmployers: builder.mutation({
      query: (payload) => ({
        url: `/admin/get-users-employers/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["user"],
    }),
    updateUsers: builder.mutation({
      query: (payload) => ({
        url: `/admin/update-user/${payload.user_id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["user"],
    }),
    updateJobs: builder.mutation({
      query: (payload) => ({
        url: `/admin/update-job-item/${payload.user_id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),
  }),
});

export const {
  useAcceptJobApplicationMutation,
  useGetDashboardStatsQuery,
  useGetDashboardGraphQuery,
  useGetJobsAllMutation,
  useGetEmployeesMutation,
  useUpdateUsersMutation,
  useUpdateJobsMutation,
  useGetEmployersMutation,
} = adminSlice;
