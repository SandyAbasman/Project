import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employerSlice = createApi({
  reducerPath: "employerApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["employer", "jobs", "password", "profile", "payments", "bulkLabour"],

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

    getBulkLabourDashboard: builder.query({
      query: () => ({
        url: `/bulk-labour/dashboard/`,
        method: "GET",
      }),
      providesTags: ["bulkLabour"],
    }),

    getBulkLabourRequests: builder.query({
      query: ({ page, status }) => ({
        url: `/bulk-labour/list-bulk-labour-requests/${page}/`,
        method: "GET",
        ...(status && { params: { status } }),
      }),
      providesTags: ["bulkLabour"],
    }),

    createBulkLabourRequest: builder.mutation({
      query: (payload) => ({
        url: `/bulk-labour/create-bulk-labour-request/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    uploadTalentRequestFile: builder.mutation({
      query: ({ talent_request_id, files }) => {
        const formData = new FormData();
        (files || []).forEach((file) => formData.append("files", file));
        return {
          url: `/bulk-labour/upload-talent-request-file/${talent_request_id}/`,
          method: "POST",
          data: formData,
        };
      },
    }),

    acceptBulkLabourTerms: builder.mutation({
      query: ({ bulk_labour_request_id }) => ({
        url: `/bulk-labour/accept-terms/${bulk_labour_request_id}/`,
        method: "POST",
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    exportBulkLabourRequests: builder.mutation({
      query: (payload = {}) => ({
        url: `/bulk-labour/export-bulk-labour-requests/`,
        method: "POST",
        data: payload,
        responseType: "blob",
      }),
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
  useGetBulkLabourDashboardQuery,
  useGetBulkLabourRequestsQuery,
  useCreateBulkLabourRequestMutation,
  useUploadTalentRequestFileMutation,
  useAcceptBulkLabourTermsMutation,
  useExportBulkLabourRequestsMutation,
} = employerSlice;
