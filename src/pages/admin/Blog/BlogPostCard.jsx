import { Pencil, Trash2, X, Check } from "lucide-react";
import { Link } from "react-router";

const BlogPostCard = ({
  post,
  isEditing,
  editFormData,
  handleEditClick,
  handleInputChange,
  handleImageChange,
  cancelEdit,
  savePost,
  handleDeleteClick,
  formatDate,
}) => (
  <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
    {isEditing ? (
      <div className="p-4">
        <div className="mb-4">
          <label className="block text-sm font-medium text-neutral-40">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={editFormData.title || ""}
            onChange={handleInputChange}
            className="w-full rounded border p-2 text-neutral-40 focus:border-primary-40 focus:ring-2 focus:ring-primary-40"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-neutral-40">
            Description
          </label>
          <textarea
            name="content"
            value={editFormData.content || ""}
            onChange={handleInputChange}
            rows={10}
            className="w-full rounded border p-2 text-neutral-40 focus:border-primary-40 focus:ring-2 focus:ring-primary-40"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-neutral-40">
            Status
          </label>
          <select
            name="status"
            value={editFormData.status || ""}
            onChange={handleInputChange}
            className="select-arrow w-full rounded border p-2 text-neutral-40 focus:border-primary-40 focus:ring-2 focus:ring-primary-40"
          >
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-neutral-40">
            Image
          </label>
          <input
            type="file"
            name="image"
            onChange={handleImageChange}
            className="w-full rounded border p-2 text-neutral-40 focus:border-primary-40 focus:ring-2 focus:ring-primary-40"
          />
        </div>
        <div className="flex justify-end space-x-2">
          <button
            onClick={cancelEdit}
            className="flex items-center rounded-full border border-gray-300 px-3 py-1.5 text-neutral-40 hover:bg-neutral-100"
          >
            <X size={16} className="mr-1" />
            Cancel
          </button>
          <button
            onClick={savePost}
            className="flex items-center rounded-full bg-primary-40 px-3 py-1.5 text-white hover:bg-primary-50"
          >
            <Check size={16} className="mr-1" />
            Save
          </button>
        </div>
      </div>
    ) : (
      <>
        <div className="relative h-auto">
          <img
            src={post.image || "/images/success.png"}
            alt={post.title}
            className="w-full object-cover md:h-[16.625rem]"
          />
        </div>
        <div className="flex flex-col gap-4 p-4">
          <div className="flex items-start justify-between">
            <h3 className="line-clamp-2 font-semibold text-primary-10">
              {post.title}
            </h3>
            <span
              className={`rounded-full px-2 py-1 text-sm ${
                post.status === "published"
                  ? "bg-primary-95 text-primary-20"
                  : post.status === "draft"
                    ? "bg-secondary-95 text-secondary-20"
                    : "bg-accent-95 text-accent-20"
              }`}
            >
              {post.status === "published"
                ? "Published"
                : post.status === "draft"
                  ? "Draft"
                  : "Scheduled"}
            </span>
          </div>
          <div>
            <p className="line-clamp-1 text-base text-neutral-50">
              {post.content}
            </p>
          </div>

          <div className="flex items-center justify-between text-sm text-neutral-40">
            <span>
              {post.status === "published" &&
                `Published ${formatDate(post.created_at)}`}
              {post.status === "draft" &&
                `Last edited ${formatDate(post.updated_at)}`}
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => handleDeleteClick(post.id)}
                className="rounded-full p-1.5 text-[#343330] hover:bg-error-90 hover:text-error-50"
              >
                <Trash2 size={18} />
              </button>
              <button
                onClick={() => handleEditClick(post)}
                className="rounded-full p-1.5 text-[#343330] hover:bg-secondary-90 hover:text-secondary-50"
              >
                <Pencil size={18} />
              </button>
            </div>
          </div>
          <div className="flex w-full justify-end">
            <Link to={`/admin/singleblog/${post.id}`}>
              <button className="flex items-center justify-center gap-[0.2rem] rounded-full bg-primary-40 px-[0.6rem] py-[0.2rem] text-sm text-white md:px-[1.5rem] md:py-[0.375rem]">
                Preview Blog
              </button>
            </Link>
          </div>
        </div>
      </>
    )}
  </div>
);

export default BlogPostCard;
