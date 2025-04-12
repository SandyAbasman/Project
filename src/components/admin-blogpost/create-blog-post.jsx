import { useState, useRef } from "react";
import { useCreateBlogMutation } from "../../redux/profileSlice";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ArrowUpFromLine } from "lucide-react";

export default function CreateBlogPost({ setShowCreateForm, refetchBlogPosts }) {
  // RTK Query mutation hook for creating a blog post.
  const [createBlog, { isLoading, error }] = useCreateBlogMutation();

  // State for storing multiple image files.
  const [images, setImages] = useState([]);
  // For UI styling during drag-and-drop.
  const [isDragging, setIsDragging] = useState(false);
  // File input ref to trigger the file selector programmatically.
  const fileInputRef = useRef(null);

  // Yup validation schema for the text/form fields.
  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    content: Yup.string().required("Content is required"),
    tags: Yup.string(),
    status: Yup.string().required("Status is required"),
    scheduled_time: Yup.string(), // ISO date string
  });

  // Helpers for file upload / drag and drop

  // Trigger the file input click.
  const handleUploadClick = () => {
    fileInputRef.current && fileInputRef.current.click();
  };

  // Handle change in file input (when user selects files using the dialog).
  const handleFileSelect = (e) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      const validFiles = selectedFiles.filter((file) => {
        const isValidType = ["image/png", "image/jpeg", "image/jpg"].includes(
          file.type,
        );
        const isValidSize = file.size <= 10 * 1024 * 1024; // up to 10MB
        return isValidType && isValidSize;
      });
      setImages((prev) => [...prev, ...validFiles]);
    }
  };

  // Drag and drop event handlers.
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
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      const validFiles = droppedFiles.filter((file) => {
        const isValidType = ["image/png", "image/jpeg", "image/jpg"].includes(
          file.type,
        );
        const isValidSize = file.size <= 10 * 1024 * 1024; // up to 10MB
        return isValidType && isValidSize;
      });
      setImages((prev) => [...prev, ...validFiles]);
      e.dataTransfer.clearData();
    }
  };

  // Remove an image from the list by index.
  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // onSubmit constructs a FormData payload (multipart/form-data) and sends it to the mutation.
  const onSubmit = async (values) => {
    // Convert the comma-separated tags string into an array.
    const tagArr =
      values.tags && values.tags.trim().length > 0
        ? values.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [];

    // Create a new FormData instance.
    const formDataPayload = new FormData();
    formDataPayload.append("title", values.title);
    formDataPayload.append("content", values.content);
    // Append tags as JSON (adjust if your backend expects a different format).
    formDataPayload.append("tags", tagArr);
    formDataPayload.append("status", values.status);
    formDataPayload.append(
      "scheduled_time",
      values.scheduled_time || new Date().toISOString(),
    );

    // Append each selected image file.
    if (images.length > 0) {
      images.forEach((file) => {
        formDataPayload.append("image", file);
      });
    }

    // (Optional) Log FormData keys for debugging.
    // for (let pair of formDataPayload.entries()) {
    //   console.log(pair[0] + ": " + pair[1]);
    // }

    try {
      const response = await createBlog(formDataPayload).unwrap();
      console.log(response);

      // resetForm();
      setImages([]); // Clear the images array
      if (setShowCreateForm) {
        setShowCreateForm(false);
        refetchBlogPosts()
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
          status: "", // This field will be set via action buttons.
          scheduled_time: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => onSubmit(values)}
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

            {/* Tags Field */}
            <div>
              <label
                htmlFor="tags"
                className="block text-sm font-medium text-neutral-40"
              >
                keywords
              </label>
              <Field
                name="tags"
                type="text"
                placeholder="keyword"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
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

            {/* Blog Images (File Upload with Drag and Drop) */}
            <div>
              <label className="mb-1 block text-Regular-Body-Medium text-neutral-40">
                Blog Images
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
                  multiple
                  accept=".png,.jpg,.jpeg"
                  className="hidden"
                />
                <div className="flex flex-col items-center justify-center text-Regular-Body-Large text-primary-10">
                  <ArrowUpFromLine className="mb-2 h-10 w-10 text-primary-40" />
                  <p>Upload files or drag and drop</p>
                  <p className="mt-1">PNG, JPG up to 10MB</p>
                </div>
              </div>

              {/* Preview of Uploaded Images */}
              {images.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {images.map((file, index) => (
                    <div key={index} className="group relative">
                      <img
                        src={URL.createObjectURL(file) || "/placeholder.svg"}
                        alt={`Upload ${index + 1}`}
                        className="h-24 w-full rounded object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Hidden field for status */}
            <Field name="status" type="hidden" />

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              <button
                onClick={() => setShowCreateForm(false)}
                type="button"
                className="rounded-full border border-primary-40 px-5 py-2 text-primary-40 transition-all hover:bg-primary-40 hover:text-primary-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full border border-primary-40 px-5 py-2 text-primary-40 transition-all hover:bg-primary-40 hover:text-primary-100"
                onClick={() => {
                  setFieldValue("status", "draft"),
                    setFieldValue("scheduled_time", new Date().toISOString());
                  // submitForm();
                }}
                disabled={isLoading}
              >
                Save Draft
              </button>
              <button
                type="submit"
                className="rounded-full border border-primary-40 px-5 py-2 text-primary-40 transition-all hover:bg-primary-40 hover:text-primary-100"
                onClick={() => {
                  setFieldValue("status", "scheduled");
                  const scheduled = new Date(
                    Date.now() + 3600 * 1000,
                  ).toISOString();
                  setFieldValue("scheduled_time", scheduled);
                  // submitForm();
                }}
                disabled={isLoading}
              >
                Schedule
              </button>
              <button
                type="submit"
                className="rounded-full border border-primary-40 bg-primary-40 px-5 py-2 text-white transition-all hover:bg-primary-100 hover:text-primary-40"
                onClick={() => {
                  setFieldValue("status", "published");
                  setFieldValue("scheduled_time", new Date().toISOString());
                  // submitForm();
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
