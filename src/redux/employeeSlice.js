import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employeeSlice = createApi({
  reducerPath: "employeeApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: [
    "employee",
    "user",
    "jobs",
    "notifications",
    "manage-jobs",
    "saved-jobs",
    "jobs-id",
    "submit-application",
    "withdraw-application",
    "Search",
    "Payments",
  ],

  endpoints: (builder) => ({
    getEmployeeDashboard: builder.query({
      query: () => ({
        url: `/profile/get-dashboard/`,
        method: "GET",
      }),
      providesTags: ["user"],
    }),
    getEmployeePaymentDashboard: builder.query({
      query: () => ({
        url: `/payments/employee-dashboard/`,
        method: "GET",
      }),
      providesTags: ["Payments"],
    }),
    getEmployeeJobs: builder.query({
      query: () => ({
        url: `/payments/get-employee-jobs/`,
        method: "GET",
      }),
      providesTags: ["Payments"],
    }),

    getEmployeeUserJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-jobs-all/${payload.page}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["jobs"],
    }),

    getEmployeeNotifications: builder.query({
      query: (payload) => ({
        url: `/profile/get-notifications/`,
        method: "GET",
        data: payload,
      }),
      providesTags: ["notifications"],
    }),

    saveEmployeeJobs: builder.query({
      query: (jobId) => ({
        url: `/jobs/save-unsave-job-item/${jobId}/`,
        method: "GET",
      }),
      invalidatesTags: ["jobs"],
    }),

    manageEmployeeJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-applications/${payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["manage-jobs"],
    }),

    getSavedJobs: builder.query({
      query: (payload = 0) => ({
        url: `/jobs/get-jobs-saved/${payload}/`,
        method: "GET",
      }),
      providesTags: ["saved-jobs"],
    }),

    getEmployeeJobById: builder.query({
      query: (payload) => ({
        url: `/jobs/get-job-item/${payload}/`,
        method: "GET",
      }),
      invalidatesTags: ["jobs-id"],
      onError: (error) => {
        console.error("Failed to fetch job data:", error);
      },
    }),
    submitEmployeeJobApplication: builder.mutation({
      query: (payload) => ({
        url: `/jobs/submit-application/${payload.job_id}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["submit-application"],
    }),

    withdrawApplication: builder.mutation({
      query: (payload) => ({
        url: `/jobs/withdraw-application/${payload.application_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["withdraw-application"],
    }),
    requestPayment: builder.mutation({
      query: (payload) => ({
        url: `/payments/request-payment/${payload.job_id}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Payments"],
    }),
    getSearchJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-jobs-all/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Search"],
    }),

    getUpcomingInterview: builder.query({
      query: (payload = 0) => ({
        url: `/jobs/upcoming-interviews/${payload}/`,
        method: "GET",
      }),
      providesTags: ["user"],
    }),

    getAppliedJobs: builder.query({
      query: () => ({
        url: `/jobs/all-jobs-applied-id/`,
        method: "GET",
      }),
      providesTags: ["jobs"],
    }),
    createAccount: builder.mutation({
      query: (payload) => ({
        url: `/payments/create-account/`,
        method: "POST",
        data: payload,
      }),
      providesTags: ["Payments"],
    }),
    resolveAccountName: builder.mutation({
      query: (payload) => ({
        url: `/payments/resolve-account-name/`,
        method: "POST",
        data: payload,
      }),
      providesTags: ["Payments"],
    }),
    getAccounts: builder.query({
      query: () => ({
        url: `/payments/get-accounts/`,
        method: "GET",
      }),
      providesTags: ["Payments"],
    }),
    getBankNames: builder.query({
      query: () => ({
        url: `/payments/get-bank-names/`,
        method: "GET",
      }),
      providesTags: ["Payments"],
    }),
    deleteAccount: builder.mutation({
      query: (payload) => ({
        url: `/jobs/withdraw-application/${payload.account_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Payments"],
    }),
  }),
});

export const {
  useGetEmployeeDashboardQuery,
  useGetEmployeePaymentDashboardQuery,
  useGetEmployeeJobsQuery,
  useGetAccountsQuery,
  useGetBankNamesQuery,
  useCreateAccountMutation,
  useResolveAccountNameMutation,
  useGetEmployeeUserJobsMutation,
  useManageEmployeeJobsMutation,
  useRequestPaymentMutation,
  useLazySaveEmployeeJobsQuery,
  useGetSavedJobsQuery,
  useGetEmployeeNotificationsQuery,
  useGetEmployeeJobByIdQuery,
  useSubmitEmployeeJobApplicationMutation,
  useWithdrawApplicationMutation,
  useDeleteAccountMutation,
  useGetSearchJobsMutation,
  useGetUpcomingInterviewQuery,
  useGetAppliedJobsQuery,
} = employeeSlice;
