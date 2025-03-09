import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employerSlice = createApi({
  reducerPath: "employerApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["employer, Jobs"],

  endpoints: (builder) => ({
    // getEmployeeJobs: builder.mutation({
    //   query: () => ({
    //     url: `/admin/accept`,
    //     method: "GET",
    //   }),
    //   //   invalidatesTags: ["Admin"],
    // }),

    createJob: builder.mutation({
      query: (payload) => ({
        url: `/jobs/create-job/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),

    getUserJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-jobs-all/${payload.text}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),
  }),
});

export const {  useCreateJobMutation, useGetUserJobsMutation } =
  employerSlice;
