import { useState } from "react";
import { useCreateBlogMutation } from "../../redux/profileSlice";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function CreateBlogPost({ setShowCreateForm }) {
  const [createBlog, { isLoading, error }] = useCreateBlogMutation();
  const [previewImage, setPreviewImage] = useState("");

  // Yup schema ensures required fields are present.
  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    content: Yup.string().required("Content is required"),
    tags: Yup.string(), // Comma-separated string
    status: Yup.string().required("Status is required"),
    scheduled_time: Yup.string(), // ISO date string
  });

  // onSubmit builds the payload and sends it directly.
  const onSubmit = async (values, { resetForm }) => {
    // Transform the tags string into an array if needed.
    const tagArr =
      values.tags && values.tags.trim().length > 0
        ? values.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [];

    // Build the payload. Only include the image field if a preview exists.
    const payload = {
      title: values.title,
      content: values.content,
      // Only include image if there's a preview (i.e. a file was selected).
      ...(previewImage ? { image: previewImage } : {}),
      tags: tagArr,
      status: values.status,
      scheduled_time: values.scheduled_time || new Date().toISOString(),
    };

    // Log payload for debugging.
    console.log("Payload being sent:", payload);

    try {
      const response = await createBlog(payload).unwrap();
      console.log(response);
      resetForm();
      if (setShowCreateForm) {
        setShowCreateForm(false);
      }
    } catch (err) {
      console.error("Error creating blog post:", err);
    }
  };

  return (
    <div className="mx-auto max-w-4xl bg-white p-4 md:p-6">
      <h1 className="text-2xl font-bold text-primary-10">
        Create a New Blog Post
      </h1>
      <p className="mt-1 text-base text-neutral-40">
        Craft engaging articles for Uwa audience.
      </p>

      <Formik
        initialValues={{
          title: "",
          content: "",
          tags: "",
          status: "", // Will be set by button actions.
          scheduled_time: "",
        }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue, submitForm }) => (
          <Form className="space-y-6">
            {/* Title Field */}
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-neutral-40"
              >
                Title
              </label>
              <Field
                name="title"
                type="text"
                placeholder="Enter blog title"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
              />
              <ErrorMessage
                name="title"
                component="div"
                className="text-xs text-red-600"
              />
            </div>

            {/* Content Field */}
            <div>
              <label
                htmlFor="content"
                className="block text-sm font-medium text-neutral-40"
              >
                Content
              </label>
              <Field
                as="textarea"
                name="content"
                placeholder="Write your content here..."
                rows="6"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
              />
              <ErrorMessage
                name="content"
                component="div"
                className="text-xs text-red-600"
              />
            </div>

            {/* Tags Field */}
            <div>
              <label
                htmlFor="tags"
                className="block text-sm font-medium text-neutral-40"
              >
                Tags (comma separated)
              </label>
              <Field
                name="tags"
                type="text"
                placeholder="technology, design, etc."
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
              />
            </div>

            {/* File Upload */}
            <div>
              <label
                htmlFor="image"
                className="block text-sm font-medium text-neutral-40"
              >
                Upload Blog Image
              </label>
              <input
                id="image"
                name="image"
                type="file"
                accept="image/png, image/jpeg"
                className="mt-1 block"
                onChange={(event) => {
                  const file = event.currentTarget.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setPreviewImage(reader.result);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
              {previewImage && (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="mt-2 h-32 w-32 rounded"
                />
              )}
            </div>

            {/* Hidden field for status */}
            <Field name="status" type="hidden" />

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              <button
                type="button"
                className="rounded-full border border-primary-40 px-5 py-2 text-primary-40 transition-all hover:bg-primary-40 hover:text-primary-100"
                onClick={() => {
                  setFieldValue("status", "draft");
                  setFieldValue("scheduled_time", new Date().toISOString());
                  submitForm();
                }}
                disabled={isLoading}
              >
                Save Draft
              </button>

              <button
                type="button"
                className="rounded-full border border-primary-40 px-5 py-2 text-primary-40 transition-all hover:bg-primary-40 hover:text-primary-100"
                onClick={() => {
                  setFieldValue("status", "scheduled");
                  const scheduled = new Date(
                    Date.now() + 3600 * 1000,
                  ).toISOString();
                  setFieldValue("scheduled_time", scheduled);
                  submitForm();
                }}
                disabled={isLoading}
              >
                Schedule
              </button>

              <button
                type="button"
                className="rounded-full border border-primary-40 bg-primary-40 px-5 py-2 text-white transition-all hover:bg-primary-100 hover:text-primary-40"
                onClick={() => {
                  setFieldValue("status", "published");
                  setFieldValue("scheduled_time", new Date().toISOString());
                  submitForm();
                }}
                disabled={isLoading}
              >
                Publish Now
              </button>
            </div>

            {error && (
              <div className="text-sm text-red-600">
                Error:{" "}
                {error.data?.detail
                  ? JSON.stringify(error.data.detail)
                  : "An error occurred."}
              </div>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
}
