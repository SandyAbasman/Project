import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const authSlice = createApi({
  reducerPath: "authApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["User", "Jobs"],

  endpoints: (builder) => ({
    createUser: builder.mutation({
      query: (payload) => ({
        url: `/auth/user-register/`,
        method: "POST",
        data: payload,
      }),
      // invalidatesTags: ["User"],
    }),

    loginUser: builder.mutation({
      query: (payload) => ({
        url: `/auth/login/`,
        method: "POST",
        data: payload,
      }),
      // invalidatesTags: ["User"],
    }),

    forgotPassword: builder.mutation({
      query: (payload) => ({
        url: `/auth/request-password-reset/`,
        method: "POST",
        data: payload,
      }),
      // invalidatesTags: ["User"],
    }),

    changePassword: builder.mutation({
      query: (payload) => ({
        url: `/auth/confirm-password-reset/`,
        method: "POST",
        data: payload,
      }),
      // invalidatesTags: ["User"],
    }),

    resetPassword: builder.mutation({
      query: (payload) => ({
        url: `/auth/resetpassword`,
        method: "POST",
        data: payload,
      }),
      // invalidatesTags: ["User"],
    }),

    verifyEmail: builder.mutation({
      query: (payload) => ({
        url: `/auth/verify-account/`,
        method: "POST",
        data: payload,
      }),
      // invalidatesTags: ["User"],
    }),

    resendOtp: builder.mutation({
      query: (payload) => ({
        url: `/auth/resend-verification-otp/`,
        method: "POST",
        data: payload,
      }),
      // invalidatesTags: ["User"],
    }),

    facebookLogin: builder.mutation({
      query: (payload) => ({
        url: `/auth/facebook/`,
        method: "POST",
        data: payload,
      }),
      // invalidatesTags: ["User"],
    }),

    googleLogin: builder.mutation({
      query: (payload) => ({
        url: `/auth/google-basic/`,
        method: "POST",
        data: payload,
      }),
      // invalidatesTags: ["User"],
    }),

    getLandingPageJobs: builder.mutation({
      query: (payload) => ({
        url: `/jobs/get-jobs-open/${payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Jobs"],
    }),

    contactUs: builder.mutation({
      query: (payload) => ({
        url: `/blog/contact/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),
    blogSubscribe: builder.mutation({
      query: (payload) => ({
        url: `/blog/subscribe/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),
  }),
});

export const {
  useCreateUserMutation,
  useLoginUserMutation,
  useVerifyEmailMutation,
  useGoogleLoginMutation,
  useFacebookLoginMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useResendOtpMutation,
  useGetLandingPageJobsMutation,
  useContactUsMutation,
  useBlogSubscribeMutation,
} = authSlice;
