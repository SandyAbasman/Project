import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employerSlice = createApi({
  reducerPath: "employerApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["employer, Jobs, Password", "Profile", "JobItem", "Payments"],

  endpoints: (builder) => ({
    createJob: builder.mutation({
      query: (payload) => ({
        url: `/jobs/create-job/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),

    getEmployerDashboard: builder.query({
      query: () => ({
        url: `/payments/employer-dashboard/`,
        method: "GET",
      }),
      providesTags: ["Payments"],
    }),
    getPaymentRequests: builder.query({
      query: () => ({
        url: `/payments/get-payment-requests/`,
        method: "GET",
      }),
      providesTags: ["Payments"],
    }),

    getUserJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-user-jobs/${payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),

    getJobApplication: builder.query({
      query: (payload) => ({
        url: `/jobs/get-job-applications/${payload.job_id}/`,
        method: "GET",
      }),
      invalidatesTags: ["Jobs"],
    }),

    makePaymentForJob: builder.query({
      query: (payload) => ({
        url: `/payments/make-job-payment/${payload.job_id}/`,
        method: "GET",
      }),
      invalidatesTags: ["Jobs"],
    }),

    getJobItem: builder.query({
      query: (payload) => ({
        url: `/jobs/get-job-item/${payload.job_id}/`,
        method: "GET",
      }),
      invalidatesTags: ["JobItem"],
    }),

    changeEmployerPassword: builder.mutation({
      query: (payload) => ({
        url: `/auth/change-password/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Password"],
    }),

    getNotification: builder.query({
      query: () => ({
        url: `/profile/get-notifications/`,
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),
  }),
});

export const {
  useCreateJobMutation,
  useGetUserJobsMutation,
  useChangeEmployerPasswordMutation,
  useLazyMakePaymentForJobQuery,
  useGetEmployerDashboardQuery,
  useGetPaymentRequestsQuery,
  useMakePaymentForJobQuery,
  useGetJobItemQuery,
  useGetNotificationQuery,
  useGetJobApplicationQuery,
} = employerSlice;
