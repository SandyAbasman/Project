import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "../services/api";

const baseURL = import.meta.env.VITE_API_BASEURL;

export const profileSlice = createApi({
  reducerPath: "profileApi",
  baseQuery: axiosBaseQuery({ baseUrl: baseURL }),
  tagTypes: [
    "User",
    "Profile",
    "Blog",
    "job-experience",
    "experience",
    "support",
    "project",
    "Education"
  ],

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

    getJobExperience: builder.query({
      query: () => ({
        url: `/profile/get-experience/`,
        method: "GET",
      }),
      providesTags: ["job-experience"],
    }),

    getEducation: builder.query({
      query: () => ({
        url: `/profile/get-education/`,
        method: "GET",
      }),
      providesTags: ["education"],
    }),

    updateProfile: builder.mutation({
      query: (payload) => ({
        url: `/profile/update-profile/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["Profile"],
    }),

    createExperience: builder.mutation({
      query: (payload) => ({
        url: `/profile/create-experience/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Experience"],
    }),

    updateExperience: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/profile/update-experience/${id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["Experience"],
    }),

    deleteExperience: builder.mutation({
      query: (id) => ({
        url: `/profile/delete-experience/${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Experience"],
    }),

    createEducation: builder.mutation({
      query: (payload) => ({
        url: `/profile/create-education/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Education"],
    }),

    updateEducation: builder.mutation({
      query: ({ id, ...payload }) => ({
        url: `/profile/update-education/${id}/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["Education"],
    }),

    deleteEducation: builder.mutation({
      query: (id) => ({
        url: `/profile/delete-education/${id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Education"],
    }),

    uploadProfilePhoto: builder.mutation({
      query: (payload) => ({
        url: `/profile/upload-profile-photo/`,
        method: "PUT",
        data: payload,
      }),
      invalidatesTags: ["Profile"],
    }),

    deleteProfile: builder.mutation({
      query: (payload) => ({
        url: `/profile/delete-profile/?soft_delete=${payload}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Profile"],
    }),

    createBlog: builder.mutation({
      query: (payload) => ({
        url: `/blog/create-post/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Blog"],
    }),

    getBlogAdmin: builder.mutation({
      query: (payload) => ({
        url: `/blog/get-posts-admin/${payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Blog"],
    }),

    getBlog: builder.mutation({
      query: (payload) => ({
        url: `/blog/get-posts/${payload}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["Blog"],
    }),

    getBlogPostById: builder.query({
      query: (blog_id) => ({
        url: `/blog/get-post/${blog_id}/`,
        method: "GET",
      }),
      providesTags: (result, error, blog_id) => [{ type: "Blog", blog_id }],
    }),

    updateBlogPost: builder.mutation({
      query: ({ blog_id, formDataPayload }) => ({
        url: `/blog/update-post/${blog_id}/`,
        method: "PUT",
        data: formDataPayload,
      }),
      invalidatesTags: ["Blog"],
    }),

    deleteBlogPost: builder.mutation({
      query: (blog_id) => ({
        url: `/blog/delete-post/${blog_id}/`,
        method: "DELETE",
      }),
      invalidatesTags: ["Blog"],
    }),

    getBlogTags: builder.query({
      query: () => ({
        url: `/blog/get-tags/`,
        method: "GET",
      }),
      providesTags: ["Blog"],
    }),

    createSupport: builder.mutation({
      query: (payload) => ({
        url: `/profile/create-support-item/`,
        method: "POST",
        data: payload,
      }),
      providesTags: ["support"],
    }),
    getSupport: builder.mutation({
      query: (payload) => ({
        url: `/profile/get-support-items/${0}/`,
        method: "POST",
        data: payload,
      }),
      invalidatesTags: ["user"],
    }),
    createSupportMessage: builder.mutation({
      query: (payload) => ({
        url: `/profile/send-support-message/${payload.support_id}/`,
        method: "POST",
        data: payload,
      }),
      providesTags: ["support"],
    }),
    updateSupport: builder.mutation({
      query: (payload) => ({
        url: `/profile/update-support-item/${payload.support_id}/`,
        method: "PUT",
        data: payload,
      }),
      providesTags: ["support"],
    }),
    getNotifications: builder.query({
      query: (payload) => ({
        url: `/profile/get-notifications/${payload.notif_type}/`,
        method: "GET",
        data: payload,
      }),
      invalidatesTags: ["notifications"],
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
    }),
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
} = profileSlice;
