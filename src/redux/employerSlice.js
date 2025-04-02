import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const employerSlice = createApi({
  reducerPath: "employerApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["employer, Jobs, Password"],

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
        url: `/jobs/get-jobs-all/${payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),

    ///get api
    GetJobApplication: builder.query({
      query: (payload) => ({
        url: `/jobs/get-job-applications/${payload.job_id}/`,
        method: "GET",
      }),
      invalidatesTags: ["Jobs"],
    }),
    

    changeEmployerPassword: builder.mutation({
      query: (payload) => ({
        url: `/auth/change-password/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Password"],
    }),
  }),
});

export const {
  useCreateJobMutation,
  useGetUserJobsMutation,
  useChangeEmployerPasswordMutation,
  useGetJobApplicationQuery,
} = employerSlice;
