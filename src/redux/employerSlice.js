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
      refetchOnMountOrArgChange: 30,
    }),

    getPaymentRequests: builder.query({
      query: () => ({
        url: `/payments/get-payment-requests/`,
        method: "GET",
      }),
      providesTags: ["payments"],
      refetchOnMountOrArgChange: 30,
    }),

    getJobsPaymentRequests: builder.query({
      query: (arg) => {
        const page = typeof arg === "object" ? arg?.page ?? 0 : (arg ?? 0);
        return {
          url: `/payments/get-jobs-with-payment-request/${page}/`,
          method: "GET",
        };
      },
      providesTags: ["payments"],
      refetchOnMountOrArgChange: 30,
    }),

    getUserJobs: builder.mutation({
      query: ({ page = 0, ...filters }) => ({
        url: `/jobs/get-user-jobs/${page}/`,
        method: "POST",
        data: filters,
      }),
      invalidatesTags: ["jobs"],
    }),

    actOnRequestPayment: builder.mutation({
      query: ({ payment_request_id, status }) => ({
        url: `/payments/act-payment-request/${payment_request_id}/`,
        method: "PUT",
        data: { status },
      }),
      invalidatesTags: ["payments"],
    }),

    getJobApplication: builder.query({
      query: (payload) => ({
        url: `/jobs/get-job-applications/${payload.job_id}/`,
        method: "GET",
      }),
      providesTags: ["jobs"],
      refetchOnMountOrArgChange: 30,
    }),

    getUserProfile: builder.query({
      query: (payload) => ({
        url: `/profile/get-user/${payload.user_id}/`,
        method: "GET",
      }),
      providesTags: ["jobs"],
      refetchOnMountOrArgChange: 30,
    }),

    makePaymentForJob: builder.query({
      query: (payload) => ({
        url: `/payments/make-job-payment/${payload.job_id}/`,
        method: "GET",
      }),
      providesTags: ["jobs"],
      refetchOnMountOrArgChange: 30,
    }),

    getJobItem: builder.query({
      query: (payload) => ({
        url: `/jobs/get-job-item/${payload.job_id}/`,
        method: "GET",
      }),
      providesTags: ["jobs"],
      refetchOnMountOrArgChange: 30,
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
        params: { all: true },
      }),
      providesTags: ["profile"],
      refetchOnMountOrArgChange: 30,
    }),

    viewNotifications: builder.mutation({
      query: (payload) => ({
        url: `/profile/view-notifications/`,
        method: "PUT",
        data: payload,
      }),
      async onQueryStarted(payload, { dispatch, queryFulfilled }) {
        const ids = payload?.notification_ids || [];
        if (ids.length === 0) return;
        const patchResult = dispatch(
          employerSlice.util.updateQueryData("getNotification", undefined, (draft) => {
            if (!draft?.notifications) return;
            draft.notifications.forEach((n) => {
              if (n && ids.includes(n.id)) {
                n.viewed = true;
                n.is_read = true;
              }
            });
            if (typeof draft.unread_count === "number" && draft.unread_count > 0) {
              draft.unread_count = Math.max(0, draft.unread_count - ids.length);
            }
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),

    getBulkLabourDashboard: builder.query({
      query: () => ({
        url: `/bulk-labour/dashboard/`,
        method: "GET",
      }),
      providesTags: ["bulkLabour"],
      refetchOnMountOrArgChange: 30,
    }),

    getBulkLabourRequests: builder.query({
      query: ({ page, status }) => ({
        url: `/bulk-labour/list-bulk-labour-requests/${page}/`,
        method: "GET",
        ...(status && { params: { status } }),
      }),
      providesTags: ["bulkLabour"],
      refetchOnMountOrArgChange: 30,
    }),

    getBulkLabourRequestDetails: builder.query({
      query: (bulkLabourRequestId) => ({
        url: `/bulk-labour/get-request-details/${bulkLabourRequestId}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => (id ? [{ type: "bulkLabour", id }] : ["bulkLabour"]),
      refetchOnMountOrArgChange: 30,
    }),

    getBulkLabourTalentRequests: builder.query({
      query: (bulkLabourRequestId) => ({
        url: `/bulk-labour/get-talent-requests/${bulkLabourRequestId}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => (id ? [{ type: "bulkLabour", id }] : ["bulkLabour"]),
      refetchOnMountOrArgChange: 30,
    }),

    getBulkLabourRequestDetails: builder.query({
      query: (bulkLabourRequestId) => ({
        url: `/bulk-labour/get-request-details/${bulkLabourRequestId}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => (id ? [{ type: "bulkLabour", id }] : ["bulkLabour"]),
      refetchOnMountOrArgChange: 30,
    }),

    getBulkLabourPaymentSummary: builder.query({
      query: (bulk_labour_request_id) => ({
        url: `/bulk-labour/get-payment-summary/${bulk_labour_request_id}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => (id ? [{ type: "bulkLabour", id }] : ["bulkLabour"]),
      refetchOnMountOrArgChange: 30,
    }),

    getBulkLabourPayments: builder.query({
      query: (bulk_labour_request_id) => ({
        url: `/bulk-labour/get-payments/${bulk_labour_request_id}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => (id ? [{ type: "bulkLabour", id }] : ["bulkLabour"]),
      refetchOnMountOrArgChange: 30,
    }),

    getBulkLabourInvoices: builder.query({
      query: (bulk_labour_request_id) => ({
        url: `/bulk-labour/get-invoices/${bulk_labour_request_id}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => (id ? [{ type: "bulkLabour", id }] : ["bulkLabour"]),
      refetchOnMountOrArgChange: 30,
    }),

    getBulkLabourMessages: builder.query({
      query: (bulk_labour_request_id) => ({
        url: `/bulk-labour/get-messages/${bulk_labour_request_id}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) => (id ? [{ type: "bulkLabour", id }] : ["bulkLabour"]),
      refetchOnMountOrArgChange: 30,
    }),

    createBulkLabourRequest: builder.mutation({
      query: (payload) => ({
        url: `/bulk-labour/create-bulk-labour-request/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    updateBulkLabourRequest: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/bulk-labour/list-bulk-labour-requests/${id}/`,
        method: "PUT",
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

    updateTalentRequest: builder.mutation({
      query: ({ talent_request_id, ...payload }) => ({
        url: `/bulk-labour/update-talent-request/${talent_request_id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    deleteBulkLabourRequest: builder.mutation({
      query: (bulk_labour_request_id) => ({
        url: `/bulk-labour/delete-bulk-labour-request/${bulk_labour_request_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    deleteTalentRequest: builder.mutation({
      query: (talent_request_id) => ({
        url: `/bulk-labour/delete-talent-request/${talent_request_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    deleteTalentRequestUpload: builder.mutation({
      query: (upload_id) => ({
        url: `/bulk-labour/delete-talent-request-upload/${upload_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    acceptBulkLabourTerms: builder.mutation({
      query: (bulk_labour_request_id) => ({
        url: `/bulk-labour/accept-terms/${bulk_labour_request_id}/`,
        method: "PUT",
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    rejectBulkLabourTerms: builder.mutation({
      query: (bulk_labour_request_id) => ({
        url: `/bulk-labour/reject-terms/${bulk_labour_request_id}/`,
        method: "PUT",
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    exportBulkLabourRequests: builder.mutation({
      query: (payload = {}) => ({
        url: `/bulk-labour/export-bulk-labour-requests/`,
        method: "POST",
        data: payload,
      }),
    }),

    sendBulkLabourMessage: builder.mutation({
      query: ({ bulk_labour_request_id, message }) => ({
        url: `/bulk-labour/send-message/${bulk_labour_request_id}/`,
        method: "POST",
        data: { message: message ?? "" },
      }),
      invalidatesTags: ["bulkLabour"],
    }),

    makeBulkLabourPayment: builder.mutation({
      query: ({ bulk_labour_request_id, amount }) => ({
        url: `/bulk-labour/make-payment/${bulk_labour_request_id}/`,
        method: "POST",
        data: amount != null ? { amount: Number(amount) } : {},
      }),
      invalidatesTags: ["bulkLabour"],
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
  useViewNotificationsMutation,
  useGetJobApplicationQuery,
  useActOnPresenceMutation,
  useGetUserProfileQuery,
  useGetBulkLabourDashboardQuery,
  useGetBulkLabourRequestsQuery,
  useGetBulkLabourTalentRequestsQuery,
  useGetBulkLabourRequestDetailsQuery,
  useGetBulkLabourPaymentSummaryQuery,
  useGetBulkLabourPaymentsQuery,
  useGetBulkLabourInvoicesQuery,
  useGetBulkLabourMessagesQuery,
  useCreateBulkLabourRequestMutation,
  useUpdateBulkLabourRequestMutation,
  useDeleteBulkLabourRequestMutation,
  useUploadTalentRequestFileMutation,
  useUpdateTalentRequestMutation,
  useDeleteTalentRequestMutation,
  useDeleteTalentRequestUploadMutation,
  useAcceptBulkLabourTermsMutation,
  useRejectBulkLabourTermsMutation,
  useSendBulkLabourMessageMutation,
  useMakeBulkLabourPaymentMutation,
  useExportBulkLabourRequestsMutation,
} = employerSlice;
