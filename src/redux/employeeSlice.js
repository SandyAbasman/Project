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
      refetchOnMountOrArgChange: 30,
    }),

    getEmployeePaymentDashboard: builder.query({
      query: () => ({
        url: `/payments/employee-dashboard/`,
        method: "GET",
      }),
      providesTags: ["payments"],
      refetchOnMountOrArgChange: 30,
    }),

    getEmployeeJobs: builder.query({
      query: () => ({
        url: `/payments/get-employee-jobs/`,
        method: "GET",
      }),
      providesTags: ["payments"],
      refetchOnMountOrArgChange: 30,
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
      query: () => ({
        url: `/profile/get-notifications/`,
        method: "GET",
        params: { all: true },
      }),
      providesTags: ["notifications"],
      // Refetch when component mounts so we don't show stale cached data when navigating back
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
          employeeSlice.util.updateQueryData("getEmployeeNotifications", undefined, (draft) => {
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
        // Don't invalidate here: refetch would overwrite our optimistic update with server
        // response and can show stale data if server is slow or doesn't return is_read yet.
      },
    }),

    saveEmployeeJobs: builder.query({
      query: (jobId) => ({
        url: `/jobs/save-unsave-job-item/${jobId}/`,
        method: "GET",
      }),
      providesTags: ["jobs"],
      refetchOnMountOrArgChange: 30,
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
        url: `/jobs/get-jobs-all/${payload?.page ?? 0}/`,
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
      refetchOnMountOrArgChange: 30,
    }),

    getAppliedJobs: builder.query({
      query: () => ({
        url: `/jobs/all-jobs-applied-id/`,
        method: "GET",
      }),
      providesTags: ["jobs"],
      refetchOnMountOrArgChange: 30,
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
      query: (userId) => ({
        url: `/payments/get-accounts/${userId}/`,
        method: "GET",
      }),
      providesTags: ["payments"],
      refetchOnMountOrArgChange: 30,
    }),

    getBankNames: builder.query({
      query: () => ({
        url: `/payments/get-bank-names/`,
        method: "GET",
      }),
      providesTags: ["payments"],
      refetchOnMountOrArgChange: 30,
    }),

    getWalletBalance: builder.query({
      query: () => ({
        url: `/payments/get-employee-wallet-balance/`,
        method: "GET",
      }),
      providesTags: ["payments"],
      refetchOnMountOrArgChange: 30,
    }),

    deleteAccount: builder.mutation({
      query: (payload) => ({
        url: `/payments/delete-account/${payload.account_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["payments"],
    }),

    actOnJobOffer: builder.mutation({
      query: (payload) => ({
        url: `/jobs/act-job-offer/${payload.application_id}/`,
        method: "PUT",
        data: { status: payload.status },
      }),
      invalidatesTags: ["notifications", "jobs"],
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
  useViewNotificationsMutation,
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
} = employeeSlice;
