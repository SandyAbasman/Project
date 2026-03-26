import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router";

const BlogPostCard = ({
  post,
  handleEditClick,
  handleDeleteClick,
  formatDate,
}) => {
  const navigate = useNavigate();

  const openPreview = () => {
    navigate(`/admin/singleblog/${post.id}`);
  };

  return (
  <div
    className="overflow-hidden rounded-lg border bg-white shadow-sm cursor-pointer"
    onClick={openPreview}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPreview();
      }
    }}
  >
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
              className={`rounded-full px-2 py-1 ${
                post.status === "published"
                  ? "bg-primary-95 text-Regular-Body-Medium text-primary-20"
                  : post.status === "draft"
                    ? "bg-secondary-95 text-Regular-Body-Medium text-secondary-20"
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
            <p className="line-clamp-2 text-base text-neutral-50 hover:text-neutral-40">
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
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(post);
                }}
                className="rounded-full p-1.5 text-[#343330] hover:bg-secondary-90 hover:text-secondary-50"
              >
                <Pencil size={18} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteClick(post.id);
                }}
                className="rounded-full p-1.5 text-[#343330] hover:bg-error-90 hover:text-error-50"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </>
  </div>
  );
};

export default BlogPostCard;
