import { useState, useRef } from "react";
import { useCreateBlogMutation } from "../../redux/profileSlice";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ArrowUpFromLine } from "lucide-react";

export default function CreateBlogPost({
  setShowCreateForm,
  refetchBlogPosts,
}) {

  const [createBlog, { isLoading, error }] = useCreateBlogMutation();

  
  const [image, setImage] = useState(null);

  const [isDragging, setIsDragging] = useState(false);
 
  const fileInputRef = useRef(null);


  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    content: Yup.string().required("Content is required"),
    tags: Yup.string().trim(),
    status: Yup.string().required("Status is required"),
    scheduled_time: Yup.string(),
  });


  const handleUploadClick = () => {
    fileInputRef.current && fileInputRef.current.click();
  };

 
  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const isValidType = ["image/png", "image/jpeg", "image/jpg"].includes(
        file.type,
      );
      const isValidSize = file.size <= 10 * 1024 * 1024; 
      if (isValidType && isValidSize) {
        setImage(file);
      }
    }
  };


  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const isValidType = ["image/png", "image/jpeg", "image/jpg"].includes(
        file.type,
      );
      const isValidSize = file.size <= 10 * 1024 * 1024; // up to 10MB
      if (isValidType && isValidSize) {
        setImage(file);
      }
      e.dataTransfer.clearData();
    }
  };


  const removeImage = () => {
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = null;
  };

  /** Normalize user input: comma-separated tags, trim, drop empties */
  const parseCommaSeparatedTags = (raw) => {
    if (!raw || typeof raw !== "string") return [];
    return raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  };

  const onSubmit = async (values) => {
    const tagArr = parseCommaSeparatedTags(values.tags);
    const tagsPayload = tagArr.join(",");

    const formDataPayload = new FormData();
    formDataPayload.append("title", values.title);
    formDataPayload.append("content", values.content);
    formDataPayload.append("tags", tagsPayload);
    formDataPayload.append("status", values.status);
    formDataPayload.append(
      "scheduled_time",
      values.scheduled_time || new Date().toISOString(),
    );

    if (image) {
      formDataPayload.append("image", image);
    }

    try {
      const response = await createBlog(formDataPayload).unwrap();
      console.log(response);

      setImage(null);
      if (setShowCreateForm) {
        setShowCreateForm(false);
        refetchBlogPosts();
      }
    } catch (err) {
      console.error("Error creating blog post:", err);
    }
  };

  return (
    <div className="mx-auto max-w-4xl rounded-lg bg-white p-4 shadow-md md:p-6">
      <div className="mb-8 flex flex-col">
        <h1 className="text-Semi-bold-Title-Large font-bold text-primary-10">
          Create a New Blog Post
        </h1>
        <p className="text mt-1 text-Regular-Body-Large text-neutral-40">
          Craft engaging articles for Uwa audience.
        </p>
      </div>

      <Formik
        initialValues={{
          title: "",
          content: "",
          tags: "",
          status: "",
          scheduled_time: "",
        }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue }) => (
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

            {/* Tags: comma-separated */}
            <div>
              <label
                htmlFor="tags"
                className="block text-sm font-medium text-neutral-40"
              >
                Tags
              </label>
              <Field
                name="tags"
                type="text"
                placeholder="e.g. Hiring, Remote work, Career tips"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
                autoComplete="off"
              />
              <p className="mt-1 text-xs text-neutral-50">
                Separate multiple tags with commas. Spaces around commas are
                optional.
              </p>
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

            {/* Blog Image (Single File Upload with Drag and Drop) */}
            <div>
              <label className="mb-1 block text-Regular-Body-Medium text-neutral-40">
                Blog Image
              </label>
              <div
                onClick={handleUploadClick}
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`cursor-pointer rounded border-2 border-dashed p-8 text-center transition-colors ${
                  isDragging
                    ? "border-primary-40 bg-primary-40"
                    : "border-[#B3B3B3] hover:border-primary-40"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  accept=".png,.jpg,.jpeg"
                  className="hidden"
                />
                <div className="flex flex-col items-center justify-center text-Regular-Body-Large text-primary-10">
                  <ArrowUpFromLine className="mb-2 h-10 w-10 text-primary-40" />
                  <p>Upload a file or drag and drop</p>
                  <p className="mt-1">PNG, JPG up to 10MB</p>
                </div>
              </div>

              {/* Preview of Uploaded Image */}
              {image && (
                <div className="relative mt-4 inline-block">
                  <img
                    src={URL.createObjectURL(image)}
                    alt="Upload preview"
                    className="h-24 w-24 rounded object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white"
                  >
                    &times;
                  </button>
                </div>
              )}
            </div>

            <Field name="status" type="hidden" />

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              <button
                onClick={() => setShowCreateForm(false)}
                type="button"
                className="cursor-pointer rounded-full border border-primary-40 px-5 py-2 text-primary-40 transition-all hover:bg-primary-40 hover:text-primary-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-full border border-primary-40 px-5 py-2 text-primary-40 transition-all hover:bg-primary-40 hover:text-primary-100"
                onClick={() => {
                  setFieldValue("status", "draft");
                  setFieldValue("scheduled_time", new Date().toISOString());
                }}
                disabled={isLoading}
              >
                Save Draft
              </button>

              <button
                type="submit"
                className="cursor-pointer rounded-full border border-primary-40 bg-primary-40 px-5 py-2 text-white transition-all hover:bg-primary-100 hover:text-primary-40"
                onClick={() => {
                  setFieldValue("status", "published");
                  setFieldValue("scheduled_time", new Date().toISOString());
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
