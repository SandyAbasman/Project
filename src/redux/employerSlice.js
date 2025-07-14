import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employerSlice = createApi({
  reducerPath: "employerApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["employer", "jobs", "password", "profile", "payments"],

  endpoints: (builder) => ({
    createJob: builder.mutation({
      query: (payload) => ({
        url: `/jobs/create-job/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["jobs"],
    }),

    editJob: builder.mutation({
      query: (payload) => ({
        url: `/jobs/update-job-item/${payload.job_id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["jobs"],
    }),

    getEmployerDashboard: builder.query({
      query: () => ({
        url: `/payments/employer-dashboard/`,
        method: "GET",
      }),
      providesTags: ["payments"],
    }),

    getPaymentRequests: builder.query({
      query: () => ({
        url: `/payments/get-payment-requests/`,
        method: "GET",
      }),
      providesTags: ["payments"],
    }),

    getJobsPaymentRequests: builder.query({
      query: () => ({
        url: `/payments/get-jobs-with-payment-request/${0}/`,
        method: "GET",
      }),
      providesTags: ["payments"],
    }),

    getUserJobs: builder.mutation({
      query: ({ page, ...filters }) => ({
        url: `/jobs/get-user-jobs/${page}/`,
        method: "POST",
        data: filters,
      }),
      invalidatesTags: ["jobs"],
    }),

    actOnRequestPayment: builder.mutation({
      query: (payload) => ({
        url: `/payments/act-payment-request/${payload.payment_request_id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["payments"],
    }),

    getJobApplication: builder.query({
      query: (payload) => ({
        url: `/jobs/get-job-applications/${payload.job_id}/`,
        method: "GET",
      }),
      invalidatesTags: ["jobs"],
    }),

    getUserProfile: builder.query({
      query: (payload) => ({
        url: `/profile/get-user/${payload.user_id}/`,
        method: "GET",
      }),
      invalidatesTags: ["jobs"],
    }),

    makePaymentForJob: builder.query({
      query: (payload) => ({
        url: `/payments/make-job-payment/${payload.job_id}/`,
        method: "GET",
      }),
      invalidatesTags: ["jobs"],
    }),

    getJobItem: builder.query({
      query: (payload) => ({
        url: `/jobs/get-job-item/${payload.job_id}/`,
        method: "GET",
      }),
      invalidatesTags: ["jobs"],
    }),

    changeEmployerPassword: builder.mutation({
      query: (payload) => ({
        url: `/auth/change-password/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["password"],
    }),
    getJobPresence: builder.mutation({
      query: (payload) => ({
        url: `/profile/get-job-presence-history-employer/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["password"],
    }),
    actOnPresence: builder.mutation({
      query: (payload) => ({
        url: `/profile/act-job-presence/${payload.attendance_id}/`,

        method: "PUT",
        data: payload,
      }),
    }),

    getNotification: builder.query({
      query: () => ({
        url: `/profile/get-notifications/`,
        method: "GET",
      }),
      providesTags: ["profile"],
    }),
  }),
});

export const {
  useCreateJobMutation,
  useEditJobMutation,
  useGetUserJobsMutation,
  useChangeEmployerPasswordMutation,
  useLazyMakePaymentForJobQuery,
  useGetEmployerDashboardQuery,
  useGetPaymentRequestsQuery,
  useGetJobsPaymentRequestsQuery,
  useMakePaymentForJobQuery,
  useGetJobItemQuery,
  useActOnRequestPaymentMutation,
  useGetJobPresenceMutation,
  useGetNotificationQuery,
  useGetJobApplicationQuery,
  useActOnPresenceMutation,
  useGetUserProfileQuery,
} = employerSlice;
