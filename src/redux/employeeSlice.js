import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employeeSlice = createApi({
  reducerPath: "employeeApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["employee", "user", "jobs", "notifications", "payments", "search"],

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
      providesTags: ["payments"],
    }),

    getEmployeeJobs: builder.query({
      query: () => ({
        url: `/payments/get-employee-jobs/`,
        method: "GET",
      }),
      providesTags: ["payments"],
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
      invalidatesTags: ["jobs"],
    }),

    getSavedJobs: builder.query({
      query: (payload = 0) => ({
        url: `/jobs/get-jobs-saved/${payload}/`,
        method: "GET",
      }),
      providesTags: ["jobs"],
    }),

    getEmployeeJobById: builder.query({
      query: (payload) => ({
        url: `/jobs/get-job-item/${payload}/`,
        method: "GET",
      }),
      providesTags: ["jobs"],
    }),

    submitEmployeeJobApplication: builder.mutation({
      query: (payload) => ({
        url: `/jobs/submit-application/${payload.job_id}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["jobs"],
    }),

    withdrawApplication: builder.mutation({
      query: (payload) => ({
        url: `/jobs/withdraw-application/${payload.application_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["jobs"],
    }),

    requestPayment: builder.mutation({
      query: (payload) => ({
        url: `/payments/request-payment/${payload.job_id}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["payments"],
    }),

    getSearchJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-jobs-all/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["search"],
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
      invalidatesTags: ["payments"],
    }),

    resolveAccountName: builder.mutation({
      query: (payload) => ({
        url: `/payments/resolve-account-name/`,
        method: "POST",
        data: payload,
      }),
      providesTags: ["payments"],
    }),

    withdrawFunds: builder.mutation({
      query: (payload) => ({
        url: `/payments/withdraw/${payload.account_id}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["payments"],
    }),

    getAccounts: builder.query({
      query: (payload) => ({
        url: `/payments/get-accounts/${payload.user_id}/`,
        method: "GET",
        data: payload,
      }),
      providesTags: ["payments"],
    }),

    getBankNames: builder.query({
      query: () => ({
        url: `/payments/get-bank-names/`,
        method: "GET",
      }),
      providesTags: ["payments"],
    }),

    getWalletBalance: builder.query({
      query: () => ({
        url: `/payments/get-employee-wallet-balance/`,
        method: "GET",
      }),
      providesTags: ["payments"],
    }),

    deleteAccount: builder.mutation({
      query: (payload) => ({
        url: `/payments/delete-account/${payload.account_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["payments"],
    }),
    updateAccount: builder.mutation({
      query: (payload) => ({
        url: `/payments/update-account/${payload.account_id}/`,
        method: "PUT",
        data: payload,
      }),
    }),

    actOnJobOffer: builder.mutation({
      query: (payload) => ({
        url: `/jobs/act-job-offer/${payload.application_id}/`,
        method: "PUT",
        data: payload,
      }),
    }),
    clockIn: builder.mutation({
      query: (payload) => ({
        url: `/profile/update-job-presence/${payload.project_id}/`,
        method: "PUT",
        data: payload,
      }),
    }),
    getEmployeePresence: builder.mutation({
      query: (payload) => ({
        url: `/profile/get-job-presence-history/${payload.project_id}/${0}/`,
        method: "GET",
        data: payload,
      }),
    }),
  }),
});

export const {
  useGetEmployeeDashboardQuery,
  useGetEmployeePaymentDashboardQuery,
  useGetEmployeeJobsQuery,
  useGetAccountsQuery,
  useGetBankNamesQuery,
  useGetWalletBalanceQuery,
  useCreateAccountMutation,
  useWithdrawFundsMutation,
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
  useActOnJobOfferMutation,
  useClockInMutation,
  useGetEmployeePresenceMutation,
  useUpdateAccountMutation,
} = employeeSlice;
