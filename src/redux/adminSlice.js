import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const adminSlice = createApi({
  reducerPath: "adminApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["Admin", "Dashboard", "Jobs", "project", "export"],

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
        url: `/admin/get-jobs-all/${payload.page}/`,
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
      invalidatesTags: ["Jobs"],
    }),
    getEmployers: builder.mutation({
      query: (payload) => ({
        url: `/admin/get-users-employers/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["user"],
    }),
    getJobApplicants: builder.mutation({
      query: (payload) => ({
        url: `/admin/get-job-applications/${payload.job_id}/${payload.page}/`,
        method: "GET",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),
    getAllAdminJobs: builder.mutation({
      query: (payload) => ({
        url: `/admin/get-jobs-all/${payload.page}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["jobs"],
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
        url: `/admin/update-job-item/${payload.job_id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),
    updateApplication: builder.mutation({
      query: (payload) => ({
        url: `/admin/update-application/${payload.application_id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),
    getAdminProject: builder.mutation({
      query: (payload) => ({
        url: `/admin/get-projects/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["project"],
    }),

    deleteProject: builder.mutation({
      query: (project_id) => ({
        url: `/admin/delete-projects/${project_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["project"],
    }),

    getExport: builder.mutation({
      query: (payload) => ({
        url: `/admin/get-exports/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["export"],
    }),
  }),
});

export const {
  useAcceptJobApplicationMutation,
  useGetDashboardStatsQuery,
  useGetDashboardGraphQuery,
  useGetJobsAllMutation,
  useGetEmployeesMutation,
  useGetAllAdminJobsMutation,
  useGetJobApplicantsMutation,
  useUpdateUsersMutation,
  useUpdateJobsMutation,
  useGetEmployersMutation,
  useUpdateApplicationMutation,
  useGetAdminProjectMutation,
  useDeleteProjectMutation,
  useGetExportMutation,
} = adminSlice;
