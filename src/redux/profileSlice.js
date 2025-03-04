import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

const pages = 1;

export const profileSlice = createApi({
  reducerPath: "profileApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["profile"],

  endpoints: (builder) => ({
    getDashBoard: builder.mutation({
      query: () => ({
        url: `/profile/get-dashboard/`,
        method: "GET",
      }),
      //   invalidatesTags: ["Admin"],
    }),
    getUserJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-user-jobs/${pages}/`,
        method: "POST",
        data: payload,
      }),
      //   invalidatesTags: ["Admin"],
    }),
  }),
});

export const { useGetDashBoardMutation, useGetUserJobsMutation } = profileSlice;
