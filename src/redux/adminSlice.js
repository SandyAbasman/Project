import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const adminSlice = createApi({
  reducerPath: "adminApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["Admin"],

  endpoints: (builder) => ({
    AcceptJobApplication: builder.mutation({
      query: (payload) => ({
        url: `/admin/accept`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Admin"],
    }),
   
  }),
});

export const {
  useAcceptJobApplicationMutation,
  
} = adminSlice;
