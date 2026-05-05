import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const profileSlice = createApi({
  reducerPath: "profileApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: ["profile", "blog", "project"],

  endpoints: (builder) => ({
    getDashboardData: builder.query({
      query: () => ({
        url: `/profile/get-dashboard/`,
        method: "GET",
      }),
      providesTags: ["profile"],
      refetchOnMountOrArgChange: 30,
    }),

    getProfile: builder.query({
      query: () => ({
        url: `/profile/get-profile/`,
        method: "GET",
      }),
      providesTags: ["profile"],
      refetchOnMountOrArgChange: 30,
    }),

    getJobExperience: builder.query({
      query: () => ({
        url: `/profile/get-experience/`,
        method: "GET",
      }),
      providesTags: ["profile"],
      refetchOnMountOrArgChange: 30,
    }),

    getEducation: builder.query({
      query: () => ({
        url: `/profile/get-education/`,
        method: "GET",
      }),
      providesTags: ["profile"],
      refetchOnMountOrArgChange: 30,
    }),

    updateProfile: builder.mutation({
      query: (payload) => ({
        url: `/profile/update-profile/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),

    createExperience: builder.mutation({
      query: (payload) => ({
        url: `/profile/create-experience/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),

    updateExperience: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/profile/update-experience/${id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),

    deleteExperience: builder.mutation({
      query: (id) => ({
        url: `/profile/delete-experience/${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["profile"],
    }),

    createEducation: builder.mutation({
      query: (payload) => ({
        url: `/profile/create-education/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),

    updateEducation: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/profile/update-education/${id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),

    deleteEducation: builder.mutation({
      query: (id) => ({
        url: `/profile/delete-education/${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["profile"],
    }),

    uploadProfilePhoto: builder.mutation({
      query: (payload) => ({
        url: `/profile/upload-profile-photo/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),

    deleteProfile: builder.mutation({
      query: (payload) => ({
        url: `/profile/delete-profile/?soft_delete=${payload}`,
        method: "DELETE",
      }),
      invalidatesTags: ["profile"],
    }),

    createBlog: builder.mutation({
      query: (payload) => ({
        url: `/blog/create-post/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["blog"],
    }),

    getBlogAdmin: builder.mutation({
      query: (payload) => ({
        url: `/blog/get-posts-admin/${typeof payload === "object" ? (payload?.page ?? 0) : payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["blog"],
    }),

    getBlog: builder.mutation({
      query: (payload) => ({
        url: `/blog/get-posts/${payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["blog"],
    }),

    getBlogPostById: builder.query({
      query: (blog_id) => ({
        url: `/blog/get-post/${blog_id}/`,
        method: "GET",
      }),
      providesTags: (result, error, blog_id) => [{ type: "blog", id: blog_id }],
      refetchOnMountOrArgChange: 30,
    }),

    updateBlogPost: builder.mutation({
      query: ({ blog_id, formDataPayload }) => ({
        url: `/blog/update-post/${blog_id}/`,
        method: "PUT",
        data: formDataPayload,
      }),
      invalidatesTags: ["blog"],
    }),

    deleteBlogPost: builder.mutation({
      query: (blog_id) => ({
        url: `/blog/delete-post/${blog_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["blog"],
    }),

    getBlogTags: builder.query({
      query: () => ({
        url: `/blog/get-tags/`,
        method: "GET",
      }),
      providesTags: ["blog"],
    }),

    createSupport: builder.mutation({
      query: (payload) => ({
        url: `/profile/create-support-item/`,
        method: "POST",
        data: payload,
      }),
      providesTags: ["profile"],
    }),

    getSupport: builder.mutation({
      query: (payload) => ({
        url: `/profile/get-support-items/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["profile"],
    }),

    createSupportMessage: builder.mutation({
      query: (payload) => ({
        url: `/profile/send-support-message/${payload.support_id}/`,
        method: "POST",
        data: payload,
      }),
      providesTags: ["profile"],
    }),

    updateSupport: builder.mutation({
      query: (payload) => ({
        url: `/profile/update-support-item/${payload.support_id}/`,
        method: "PUT",
        data: payload,
      }),
      providesTags: ["profile"],
    }),

    getNotifications: builder.query({
      query: (payload) => ({
        url: `/profile/get-notifications/${payload.notif_type}/`,
        method: "GET",
        params: { all: true },
      }),
      providesTags: ["profile"],
      refetchOnMountOrArgChange: 30,
    }),

    getProject: builder.mutation({
      query: (payload) => ({
        url: `/profile/get-projects/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["project"],
    }),

    updateProject: builder.mutation({
      query: ({ project_id, formData }) => ({
        url: `/profile/add-project-updates/${project_id}/`,
        method: "POST",
        data: formData,
      }),
      invalidatesTags: ["project"],
    }),

    getProjectById: builder.query({
      query: (project_id) => ({
        url: `/profile/get-project-item/${project_id}/`,
        method: "GET",
      }),
      providesTags: ["project"],
      refetchOnMountOrArgChange: 30,
    }),
    // Identity (ID) verification — disabled
    // verifyUser: builder.mutation({
    //   query: (payload) => ({
    //     url: `/profile/verify-user-id/`,
    //     method: "POST",
    //     data: payload,
    //   }),
    //   invalidatesTags: ["profile"],
    // }),
  }),
});

export const {
  useGetDashboardDataQuery,
  useGetProfileQuery,
  useGetJobExperienceQuery,
  useCreateExperienceMutation,
  useUpdateExperienceMutation,
  useDeleteExperienceMutation,
  useGetEducationQuery,
  useCreateEducationMutation,
  useUpdateEducationMutation,
  useDeleteEducationMutation,
  useGetNotificationsQuery,
  useDeleteProfileMutation,
  useUpdateProfileMutation,
  useUploadProfilePhotoMutation,
  useCreateBlogMutation,
  useGetBlogAdminMutation,
  useGetBlogMutation,
  useGetBlogPostByIdQuery,
  useUpdateBlogPostMutation,
  useDeleteBlogPostMutation,
  useCreateSupportMutation,
  useGetSupportMutation,
  useGetBlogTagsQuery,
  useCreateSupportMessageMutation,
  useUpdateSupportMutation,
  useGetProjectMutation,
  useUpdateProjectMutation,
  useGetProjectByIdQuery,
  // useVerifyUserMutation,
} = profileSlice;
