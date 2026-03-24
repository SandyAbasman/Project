import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const adminSlice = createApi({
  reducerPath: "adminApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["Admin", "Dashboard", "Jobs", "project", "export", "adminBulkLabour", "user", "adminNotifications"],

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
      providesTags: ["Dashboard"],
      refetchOnMountOrArgChange: 30,
    }),

    getDashboardGraph: builder.query({
      query: () => ({
        url: `/admin/get-dashboard-graph/`,
        method: "GET",
      }),
      providesTags: ["Dashboard"],
      refetchOnMountOrArgChange: 30,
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
        url: `/admin/get-users/${payload?.page ?? 0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),
    getEmployers: builder.mutation({
      query: (payload) => ({
        url: `/admin/get-users-employers/${payload?.page ?? 0}/`,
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
      invalidatesTags: ["Jobs"],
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
        url: `/admin/get-projects/${payload?.page ?? 0}/`,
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

    getAdminBulkLabourDashboard: builder.query({
      query: () => ({
        url: `/admin/bulk-labour/dashboard/`,
        method: "GET",
      }),
      providesTags: ["adminBulkLabour"],
      refetchOnMountOrArgChange: 30,
    }),

    getAdminBulkLabourList: builder.query({
      query: ({ page = 0, status, search }) => {
        const params = {};
        if (status != null && status !== "") params.status = status;
        if (search != null && search !== "") params.search = search;
        return {
          url: `/admin/bulk-labour/list-bulk-labour-requests/${page}/`,
          method: "GET",
          params: Object.keys(params).length ? params : undefined,
        };
      },
      providesTags: ["adminBulkLabour"],
      refetchOnMountOrArgChange: 30,
    }),

    getAdminBulkLabourRequestDetails: builder.query({
      query: (bulkLabourRequestId) => ({
        url: `/admin/bulk-labour/get-request-details/${bulkLabourRequestId}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) =>
        id ? [{ type: "adminBulkLabour", id }] : ["adminBulkLabour"],
      refetchOnMountOrArgChange: 30,
    }),

    getAdminBulkLabourTalentRequests: builder.query({
      query: (bulkLabourRequestId) => ({
        url: `/admin/bulk-labour/get-talent-requests/${bulkLabourRequestId}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) =>
        id ? [{ type: "adminBulkLabour", id }] : ["adminBulkLabour"],
      refetchOnMountOrArgChange: 30,
    }),

    setAdminTalentAvailability: builder.mutation({
      query: ({ talent_request_id, ...payload }) => ({
        url: `/admin/bulk-labour/set-talent-availability/${talent_request_id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["adminBulkLabour"],
    }),

    exportAdminBulkLabourRequests: builder.mutation({
      query: (payload = {}) => ({
        url: `/admin/bulk-labour/export-bulk-labour-requests/`,
        method: "POST",
        data: payload,
      }),
    }),

    respondToAdminBulkLabourRequest: builder.mutation({
      query: ({ bulk_labour_request_id, formData }) => ({
        url: `/admin/bulk-labour/respond-to-request/${bulk_labour_request_id}/`,
        method: "POST",
        data: formData,
        headers: { "Content-Type": "multipart/form-data" },
      }),
      invalidatesTags: ["adminBulkLabour"],
    }),

    createAdminBulkLabourInvoices: builder.mutation({
      query: ({ bulk_labour_request_id, items }) => ({
        url: `/admin/bulk-labour/create-invoices/${bulk_labour_request_id}/`,
        method: "POST",
        data: items,
      }),
      invalidatesTags: ["adminBulkLabour"],
    }),

    getAdminBulkLabourPaymentSummary: builder.query({
      query: (bulkLabourRequestId) => ({
        url: `/bulk-labour/get-payment-summary/${bulkLabourRequestId}/`,
        method: "GET",
      }),
      providesTags: (result, error, id) =>
        id ? [{ type: "adminBulkLabour", id }] : ["adminBulkLabour"],
    }),

    getAdminNotifications: builder.query({
      query: () => ({
        url: `/profile/get-notifications/`,
        method: "GET",
        params: { all: true },
      }),
      providesTags: ["adminNotifications"],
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
          adminSlice.util.updateQueryData("getAdminNotifications", undefined, (draft) => {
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
  useGetAdminBulkLabourDashboardQuery,
  useGetAdminBulkLabourListQuery,
  useGetAdminBulkLabourRequestDetailsQuery,
  useGetAdminBulkLabourTalentRequestsQuery,
  useSetAdminTalentAvailabilityMutation,
  useRespondToAdminBulkLabourRequestMutation,
  useCreateAdminBulkLabourInvoicesMutation,
  useGetAdminBulkLabourPaymentSummaryQuery,
  useExportAdminBulkLabourRequestsMutation,
  useGetAdminNotificationsQuery,
  useViewNotificationsMutation,
} = adminSlice;
