import { useCallback, useEffect, useState } from "react";
// import Search from "../../components/Search";
import BlogPostEmptyState from "../../components/admin-blogpost/blog-post-empty-state";
import CreateBlogPost from "../../components/admin-blogpost/create-blog-post";
import { Pencil, Trash2, X, Check, Plus } from "lucide-react";
import {
  useGetBlogAdminMutation,
  useUpdateBlogPostMutation,
  useDeleteBlogPostMutation,
} from "../../redux/profileSlice";
import Loading from "../../components/Loading";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import { Link } from "react-router";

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
  handleImageChange,
  cancelEdit,
  savePost,
  handleDeleteClick,
  formatDate,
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
          {/*  Edit Image Functionality */}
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
        // --- DISPLAY MODE ---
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

  // NEW: Handle file input changes for image
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setEditFormData((prev) => ({ ...prev, imageFile: file }));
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
        // Append new image if one was uploaded
        if (editFormData.imageFile) {
          formDataPayload.append("image", editFormData.imageFile);
        }

        await updateBlogPost({
          blog_id: editingPostId,
          formDataPayload,
        }).unwrap();
        window.location.reload();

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
    <div className="mb-8 w-full">
      <AdminUpperLayout />
      {/* <BlogHeader /> */}
      <div className="flex h-auto w-full flex-row items-start justify-start md:mb-8 md:items-center md:justify-between">
        <div className="item-start mt-8 flex w-full flex-shrink-0 flex-col md:w-full">
          <div className="w-full">
            <div className="flex h-auto w-full items-center justify-between">
              <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
                Blog Posts
              </h2>
              <button
                onClick={() => setShowCreateForm(true)}
                className="hover:bg-primary-400 inline-flex items-center rounded-full bg-primary-40 p-1 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-50 focus:ring-offset-2 md:px-5 md:py-3"
              >
                <Plus size={20} className="mr-2 hidden md:block" />
                Create New Blog
              </button>
            </div>

            <p className="w-[80%] text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
              View and manage blog posts
            </p>
          </div>
        </div>
      </div>

      {showCreateForm ? (
        <CreateBlogPost
          refetchBlogPosts={fetchBlogPosts}
          setShowCreateForm={setShowCreateForm}
        />
      ) : (
        <div className="w-full">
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
                    handleImageChange={handleImageChange}
                    cancelEdit={cancelEdit}
                    savePost={savePost}
                    handleDeleteClick={handleDeleteClick}
                    formatDate={formatDate}
                    formatDateTime={formatDateTime}
                  />
                ))}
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
