import { useEffect, useRef, useState } from "react";
import {
  useCreateBlogMutation,
  useUpdateBlogPostMutation,
} from "../../redux/profileSlice";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ArrowUpFromLine } from "lucide-react";

function normalizeTagsToArray(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw
      .map((item) => {
        if (typeof item === "string") return item.trim();
        if (item && typeof item === "object") {
          const candidate = String(
            item.text ?? item.name ?? item.tag ?? item.label ?? "",
          ).trim();
          if (!candidate) return "";
          try {
            const parsed = JSON.parse(candidate);
            if (Array.isArray(parsed)) {
              return parsed
                .map((v) => String(v).trim())
                .filter(Boolean)
                .join(",");
            }
          } catch {
            // ignore non-JSON text
          }
          return candidate;
        }
        return "";
      })
      .flatMap((item) =>
        String(item)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      );
  }
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((t) => String(t).trim()).filter(Boolean);
      }
      if (typeof parsed === "string") {
        return parsed
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
      }
    } catch {
      // not JSON, use as comma-separated
    }
    return trimmed
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }
  if (typeof raw === "object") {
    const one = String(raw.name ?? raw.tag ?? raw.label ?? "").trim();
    return one ? [one] : [];
  }
  return [];
}

export default function CreateBlogPost({
  setShowCreateForm,
  refetchBlogPosts,
  editingPost = null,
}) {

  const [createBlog, { isLoading, error }] = useCreateBlogMutation();
  const [updateBlogPost] = useUpdateBlogPostMutation();
  const isEditMode = Boolean(editingPost?.id);

  const [image, setImage] = useState(null);
  const [tagInput, setTagInput] = useState("");
  const [tagChips, setTagChips] = useState(normalizeTagsToArray(editingPost?.tags));

  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    setTagChips(normalizeTagsToArray(editingPost?.tags));
    setTagInput("");
  }, [editingPost]);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    content: Yup.string().required("Content is required"),
    tags: Yup.array().of(Yup.string().trim()),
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

  const onSubmit = async (values) => {
    const tagArr = normalizeTagsToArray(values.tags);

    const formDataPayload = new FormData();
    formDataPayload.append("title", values.title);
    formDataPayload.append("content", values.content);
    tagArr.forEach((tag) => {
      formDataPayload.append("tags", tag);
    });
    formDataPayload.append("status", values.status);
    formDataPayload.append(
      "scheduled_time",
      values.scheduled_time || new Date().toISOString(),
    );

    if (image) {
      formDataPayload.append("image", image);
    }

    try {
      if (isEditMode) {
        await updateBlogPost({
          blog_id: editingPost.id,
          formDataPayload,
        }).unwrap();
      } else {
        await createBlog(formDataPayload).unwrap();
      }

      setImage(null);
      if (setShowCreateForm) {
        setShowCreateForm(false);
        if (typeof refetchBlogPosts === "function") {
          refetchBlogPosts();
        }
      }
    } catch (err) {
      console.error(
        isEditMode ? "Error updating blog post:" : "Error creating blog post:",
        err,
      );
    }
  };

  return (
    <div className="w-full rounded-lg bg-white p-4 shadow-md md:p-6">
      <div className="mb-8 flex flex-col">
        <h1 className="text-Semi-bold-Title-Large font-bold text-primary-10">
          {isEditMode ? "Edit Blog Post" : "Create a New Blog Post"}
        </h1>
        <p className="text mt-1 text-Regular-Body-Large text-neutral-40">
          {isEditMode
            ? "Update your blog post details."
            : "Craft engaging articles for Uwa audience."}
        </p>
      </div>

      <Formik
        enableReinitialize
        initialValues={{
          title: editingPost?.title ?? "",
          content: editingPost?.content ?? "",
          tags: normalizeTagsToArray(editingPost?.tags),
          status: editingPost?.status ?? "",
          scheduled_time: editingPost?.scheduled_time ?? "",
        }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue, values }) => (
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

            {/* Tags: chip input */}
            <div>
              <label
                htmlFor="tags"
                className="block text-sm font-medium text-neutral-40"
              >
                Tags
              </label>
              <input
                id="tags"
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" && e.key !== ",") return;
                  e.preventDefault();
                  const next = tagInput.trim();
                  if (!next) return;
                  if (tagChips.some((t) => t.toLowerCase() === next.toLowerCase())) {
                    setTagInput("");
                    return;
                  }
                  const updated = [...tagChips, next];
                  setTagChips(updated);
                  setFieldValue("tags", updated);
                  setTagInput("");
                }}
                placeholder="Type a tag and press Enter"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
                autoComplete="off"
              />
              {tagChips.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {tagChips.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-primary-95 px-3 py-1 text-Regular-Body-Small text-primary-20"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => {
                          const updated = tagChips.filter((t) => t !== tag);
                          setTagChips(updated);
                          setFieldValue("tags", updated);
                        }}
                        className="leading-none text-primary-30 hover:text-primary-10"
                        aria-label={`Remove ${tag}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              ) : null}
              <p className="mt-1 text-xs text-neutral-50">
                Press Enter or comma to add tags.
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
                rows="10"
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
              {!image && editingPost?.image ? (
                <div className="relative mt-4 inline-block">
                  <img
                    src={editingPost.image}
                    alt="Current blog"
                    className="h-24 w-24 rounded object-cover"
                  />
                </div>
              ) : null}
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
                  setFieldValue(
                    "scheduled_time",
                    values.scheduled_time || new Date().toISOString(),
                  );
                }}
                disabled={isLoading}
              >
                {isEditMode ? "Save Changes" : "Save Draft"}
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
