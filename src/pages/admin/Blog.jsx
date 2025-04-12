import { useCallback, useEffect, useState } from "react";
import Search from "../../components/Search";
import BlogPostEmptyState from "../../components/admin-blogpost/blog-post-empty-state";
import CreateBlogPost from "../../components/admin-blogpost/create-blog-post";
import { Pencil, Trash2, X, Check, Plus } from "lucide-react";
import {
  useGetBlogAdminMutation,
  useUpdateBlogPostMutation,
  useDeleteBlogPostMutation,
} from "../../redux/profileSlice";
import Loading from "../../components/Loading";

// ----------------------------------------------------------------------------
// Component: BlogHeader
// This shows the search bar and the notification bell at the top of the page.
// ----------------------------------------------------------------------------
const BlogHeader = () => {
  return (
    <div className="flex h-auto w-full flex-col items-center justify-between gap-4 bg-white p-4 md:flex-row">
      {/* Search Bar */}
      <div className="lg:w-11/12">
        <Search placeholder="Search" />
      </div>
      {/* Notification Icon */}
      <div className="relative h-fit w-fit">
        <img src="/images/bell.svg" alt="Notifications" className="h-6 w-6" />
        <span className="absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-60 text-xs text-white">
          0
        </span>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// Component: BlogTabs
// This component renders the tabs ("All", "Draft", "Scheduled") with their counts.
// ----------------------------------------------------------------------------
const BlogTabs = ({ activeTab, setActiveTab, counts }) => {
  return (
    <div className="mb-6 border-b border-gray-200">
      <div className="flex space-x-8 overflow-x-scroll md:overflow-x-hidden">
        <button
          onClick={() => setActiveTab("all")}
          className={`relative px-1 pb-4 ${
            activeTab === "all"
              ? "border-b-2 border-primary-80 text-primary-10"
              : "text-primary-10"
          }`}
        >
          All Blog Posts
          <span className="ml-2 rounded-full bg-primary-90 px-2 py-0.5 text-xs text-primary-20">
            {counts.all}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("draft")}
          className={`relative px-1 pb-4 ${
            activeTab === "draft"
              ? "border-b-2 border-primary-80 text-primary-10"
              : "text-primary-10"
          }`}
        >
          Drafts
          <span className="ml-2 rounded-full bg-primary-90 px-2 py-0.5 text-xs text-primary-20">
            {counts.draft}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("scheduled")}
          className={`relative px-1 pb-4 ${
            activeTab === "scheduled"
              ? "border-b-2 border-primary-80 text-primary-10"
              : "text-primary-10"
          }`}
        >
          Scheduled
          <span className="ml-2 rounded-full bg-primary-90 px-2 py-0.5 text-xs text-primary-20">
            {counts.scheduled}
          </span>
        </button>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// Component: BlogPostCard
// This shows a single blog post card. It displays either in view or edit mode.
// Only one card can be edited at a time.
// ----------------------------------------------------------------------------
const BlogPostCard = ({
  post,
  isEditing,
  editFormData,
  handleEditClick,
  handleInputChange,
  cancelEdit,
  savePost,
  handleDeleteClick,
  formatDate,
  formatDateTime,
}) => {
  return (
    <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
      {isEditing ? (
        // --- EDIT MODE ---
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
              rows={3}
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
              className="w-full rounded border p-2 text-neutral-40 focus:border-primary-40 focus:ring-2 focus:ring-primary-40"
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
            </select>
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
        // --- DISPLAY MODE ---
        <>
          <div className="relative h-56">
            <img
              src={post.image || "/images/success.png"}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-4">
            <div className="mb-2 flex items-start justify-between">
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
            <p className="mb-4 line-clamp-3 text-base text-neutral-50">
              {post.content}
            </p>
            <div className="flex items-center justify-between text-sm text-neutral-40">
              <span>
                {post.status === "published" &&
                  `Published ${formatDate(post.created_at)}`}
                {post.status === "draft" &&
                  `Last edited ${formatDate(post.updated_at)}`}
                {post.status === "scheduled" &&
                  `Scheduled for ${formatDateTime(post.scheduled_time)}`}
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
          </div>
        </>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------------
// Component: DeleteConfirmationDialog
// This shows a popup asking the user to confirm deletion.
// ----------------------------------------------------------------------------
const DeleteConfirmationDialog = ({ onCancel, onConfirm }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md rounded-lg bg-white p-6">
        <h3 className="mb-4 text-lg font-medium text-primary-10">
          Confirm Delete
        </h3>
        <p className="mb-6 text-neutral-40">
          Are you sure you want to delete this blog post?
        </p>
        <div className="flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="rounded-full border border-neutral-40 px-4 py-2 text-neutral-40 hover:bg-neutral-90"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-full bg-error-50 px-4 py-2 text-white hover:bg-error-40"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// Main Component: Blog
// This is the main Blog page that assembles the components together and handles API operations.
// ----------------------------------------------------------------------------
const Blog = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [blogPosts, setBlogPosts] = useState([]);
  const [editingPostId, setEditingPostId] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [page] = useState(0);
  const [loading, setLoading] = useState(false);

  // RTK Query mutations and queries.
  const [getBlog] = useGetBlogAdminMutation();
  const [updateBlogPost] = useUpdateBlogPostMutation();
  const [deleteBlogPost] = useDeleteBlogPostMutation();

  // Fetch blog posts from the API.
  const fetchBlogPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getBlog(page).unwrap();
      setBlogPosts(res);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
    } finally {
      setLoading(false);
    }
  }, [getBlog, page]);
  
  useEffect(() => {
    fetchBlogPosts();
  }, [fetchBlogPosts]);

  // Filter posts based on active tab.
  const filteredPosts = blogPosts.filter((post) => {
    if (activeTab === "all") return true;
    if (activeTab === "draft") return post.status === "draft";
    if (activeTab === "scheduled") return post.status === "scheduled";
    return false;
  });

  // Count for tabs.
  const counts = {
    all: blogPosts.length,
    draft: blogPosts.filter((post) => post.status === "draft").length,
    scheduled: blogPosts.filter((post) => post.status === "scheduled").length,
  };

  // Date formatting helpers.
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  // Edit a blog post.
  const handleEditClick = (post) => {
    setEditingPostId(post.id);
    setEditFormData(post);
  };

  // Delete a blog post.
  const handleDeleteClick = (postId) => {
    setDeleteConfirmId(postId);
  };

  // Confirm deletion using the API.
  const confirmDelete = async () => {
    if (deleteConfirmId) {
      try {
        await deleteBlogPost(deleteConfirmId).unwrap();
        setBlogPosts((prev) =>
          prev.filter((post) => post.id !== deleteConfirmId),
        );
        setDeleteConfirmId(null);
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  // Cancel deletion.
  const cancelDelete = () => {
    setDeleteConfirmId(null);
  };

  // Handle input changes in the edit form.
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Save the edited post via the API.
  const savePost = async () => {
    if (editingPostId && editFormData) {
      try {
        // Update local state with the response data
        setBlogPosts((prev) =>
          prev.map((post) =>
            post.id === editingPostId ? { ...post, ...editFormData } : post,
          ),
        );

        const formDataPayload = new FormData();
        formDataPayload.append("title", editFormData.title);
        formDataPayload.append("content", editFormData.content);
        formDataPayload.append("status", editFormData.status);

        await updateBlogPost({
          blog_id: editingPostId,
          formDataPayload,
        }).unwrap();

        setEditingPostId(null);
        setEditFormData({});
      } catch (error) {
        console.error("Update failed:", error);
      }
    }
  };

  // Cancel editing.
  const cancelEdit = () => {
    setEditingPostId(null);
    setEditFormData({});
  };

  if (loading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div>
      <BlogHeader />
      <div className="mb-6 flex flex-col items-start justify-between p-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-primary-10">Blog Posts</h1>
          <p className="text-base text-neutral-40">
            View and manage blog posts
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="hover:bg-primary-400 inline-flex items-center rounded-full bg-primary-40 px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-50 focus:ring-offset-2"
        >
          <Plus size={20} className="mr-2" />
          Create New Blog Post
        </button>
      </div>

      {showCreateForm ? (
        <CreateBlogPost refetchBlogPosts={fetchBlogPosts} setShowCreateForm={setShowCreateForm} />
      ) : (
        <div>
          {blogPosts.length === 0 ? (
            <BlogPostEmptyState
              showCreateForm={showCreateForm}
              setShowCreateForm={setShowCreateForm}
            />
          ) : (
            <div className="mx-auto mt-4 max-w-7xl pb-6">
              <BlogTabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                counts={counts}
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.map((post) => (
                  <BlogPostCard
                    key={post.id}
                    post={post}
                    isEditing={editingPostId === post.id}
                    editFormData={editFormData}
                    handleEditClick={handleEditClick}
                    handleInputChange={handleInputChange}
                    cancelEdit={cancelEdit}
                    savePost={savePost}
                    handleDeleteClick={handleDeleteClick}
                    formatDate={formatDate}
                    formatDateTime={formatDateTime}
                  />
                ))}
              </div>
              <div className="mt-6 flex justify-center md:justify-end">
                <button className="w-1/3 rounded-full border border-primary-40 bg-primary-100 px-4 py-2 text-primary-40 transition-colors ease-in-out hover:bg-primary-40 hover:text-primary-100">
                  Load More
                </button>
              </div>
              {deleteConfirmId && (
                <DeleteConfirmationDialog
                  onCancel={cancelDelete}
                  onConfirm={confirmDelete}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Blog;
