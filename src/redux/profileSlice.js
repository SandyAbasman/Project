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
    updateProfile: builder.mutation({
      query: (payload) => ({
        url: `/profile/update-profile/${payload.text}`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),

    createJob: builder.mutation({
      query: (payload) => ({
        url: `/jobs/create-job/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["jobs"],
    }),

    uploadProfilePhoto: builder.mutation({
      query: (payload) => ({
        url: `/profile/upload-profile-photo/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),
  }),
});

export const {
  useGetDashboardDataQuery,
  useGetUserJobsMutation,
  useGetProfileQuery,
  useGetNotificationQuery,
  useUpdateProfileMutation,
  useCreateJobMutation,
  useUploadProfilePhotoMutation,
} = profileSlice;
