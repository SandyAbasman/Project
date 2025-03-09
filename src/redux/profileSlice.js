import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const profileSlice = createApi({
  reducerPath: "profileApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["User", "Profile"],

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
      providesTags: ["Profile"],
    }),
    getNotification: builder.query({
      query: () => ({
        url: `/profile/get-notifications/`,
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),

    updateProfile: builder.mutation({
      query: (payload) => ({
        url: `/profile/update-profile/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["Profile"],
    }),

    uploadProfilePhoto: builder.mutation({
      query: (payload) => ({
        url: `/profile/upload-profile-photo/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["Upload"],
    }),
  }),
});

export const {
  useGetDashboardDataQuery,
  useGetProfileQuery,
  useGetNotificationQuery,
  useUpdateProfileMutation,
  useUploadProfilePhotoMutation,
} = profileSlice;
