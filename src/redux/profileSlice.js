import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const profileSlice = createApi({
  reducerPath: "profileApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["User", "Jobs"],

  endpoints: (builder) => ({
    getDashboardData: builder.query({
      query: () => ({
        url: `/profile/get-dashboard/`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    getProfile: builder.query({
      query: () => ({
        url: `/profile/get-profile/`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),
    getNotification: builder.query({
      query: () => ({
        url: `/profile/get-notifications/`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),

    getUserJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-user-jobs/${payload.text}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),
  }),
});

export const {
  useGetDashboardDataQuery,
  useGetUserJobsMutation,
  useGetProfileQuery,
  useGetNotificationQuery,
} = profileSlice;
