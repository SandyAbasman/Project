import Search from "../../components/Search";
import { Pencil, Trash2, X, Check, Plus } from "lucide-react";
import { useState } from "react";
import BlogPostEmptyState from "../../components/admin-blogpost/blog-post-empty-state";
import CreateBlogPost from "../../components/admin-blogpost/create-blog-post";

const blogPostsData = [
  {
    id: "1",
    title: "The Top Skills Employers Look for in Construction",
    description:
      "Learn which skills are most in-demand in the construction industry, and how to develop them.",
    status: "published",
    imageUrl: "/images/success.png",
    publishedDate: "Jan 10th, 2025",
  },
  {
    id: "2",
    title: "Uwa Construction Tips",
    description:
      "Essential tips and tricks for managing construction projects effectively and efficiently.",
    status: "draft",
    imageUrl: "/images/success.png",
    lastEdited: "2 hours ago",
  },
  {
    id: "3",
    title: "The Top Skills Employers Look for in Construction",
    description:
      "Discover the latest project management methodologies and tools for construction professionals.",
    status: "scheduled",
    imageUrl: "/images/success.png",
    scheduledDate: "Tomorrow, 9:00 AM",
  },
  {
    id: "4",
    title: "Safety Protocols on Construction Sites",
    description:
      "A comprehensive guide to ensuring safety on modern construction sites.",
    status: "published",
    imageUrl: "/images/success.png",
    publishedDate: "Dec 15th, 2024",
  },
  {
    id: "5",
    title: "Sustainable Building Materials",
    description:
      "Exploring eco-friendly alternatives for modern construction projects.",
    status: "draft",
    imageUrl: "/images/success.png",
    lastEdited: "1 day ago",
  },
];
const Blog = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [editingPostId, setEditingPostId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [blogPosts, setBlogPosts] = useState(blogPostsData);
  const [editFormData, setEditFormData] = useState({});

  const [showCreateForm, setShowCreateForm] = useState(false);

  const filteredPosts = blogPosts.filter((post) => {
    if (activeTab === "all") return true;
    if (activeTab === "draft") return post.status === "draft";
    if (activeTab === "scheduled") return post.status === "scheduled";
    return false;
  });
  const counts = {
    all: blogPosts.length,
    draft: blogPosts.filter((post) => post.status === "draft").length,
    scheduled: blogPosts.filter((post) => post.status === "scheduled").length,
  };

  // Handle edit button click
  const handleEditClick = (post) => {
    setEditingPostId(post.id);
    setEditFormData(post);
  };

  // Handle delete button click
  const handleDeleteClick = (postId) => {
    setDeleteConfirmId(postId);
  };

  // Confirm delete
  const confirmDelete = () => {
    if (deleteConfirmId) {
      setBlogPosts(blogPosts.filter((post) => post.id !== deleteConfirmId));
      setDeleteConfirmId(null);
    }
  };

  // Cancel delete
  const cancelDelete = () => {
    setDeleteConfirmId(null);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Save edited post
  const savePost = () => {
    if (editingPostId && editFormData) {
      setBlogPosts(
        blogPosts.map((post) =>
          post.id === editingPostId ? { ...post, ...editFormData } : post,
        ),
      );
      setEditingPostId(null);
      setEditFormData({});
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingPostId(null);
    setEditFormData({});
  };

  return (
    <div>
      <div className="flex h-auto w-full flex-col items-center justify-between gap-4 self-stretch bg-white p-[1rem] md:flex-row">
        {/* Search bar */}
        <div className="lg:w-11/12">
          <Search placeholder="Search" />
        </div>

        <div className="relative h-fit w-fit">
          <img
            src="/images/bell.svg"
            alt="Notifications"
            className="h-[1.5rem] w-[1.55563rem]"
          />
          <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
            0
          </span>
        </div>
      </div>
      <div className="mb-6 flex flex-col items-start justify-between sm:flex-row sm:items-center">
        <div>
          <h1 className="text-Semi-bold-Headline-Medium text-primary-10">
            Blog Posts
          </h1>
          <p className="text-Regular-Body-Large text-neutral-40">
            View and manage blog posts
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="hover:bg-primary-400 inline-flex items-center rounded-full bg-primary-40 px-5 py-3 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-50 focus:ring-offset-2"
        >
          <Plus size={20} className="mr-2" />
          Create New Blog Post
        </button>
      </div>
      {showCreateForm ? (
        <CreateBlogPost setShowCreateForm={setShowCreateForm} />
      ) : (
        <div>
          {blogPostsData.length === 0 ? (
            <BlogPostEmptyState
              showCreateForm={showCreateForm}
              setShowCreateForm={setShowCreateForm}
            />
          ) : (
            <div className="mx-auto mt-4 max-w-7xl pb-6">
              {/* Header */}

              {/* Tabs */}
              <div className="mb-6 border-b border-gray-200">
                <div className="flex space-x-8 overflow-x-scroll md:overflow-x-hidden">
                  <button
                    onClick={() => setActiveTab("all")}
                    className={`relative px-1 pb-4 ${
                      activeTab === "all"
                        ? "border-b-[0.1rem] border-primary-80 text-primary-10"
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
                        ? "border-b-[0.1rem] border-primary-80 text-primary-10"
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
                        ? "border-b-[0.1rem] border-primary-80 text-primary-10"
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

              {/* Blog Posts Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="overflow-hidden rounded-lg border bg-white shadow-sm"
                  >
                    {editingPostId === post.id ? (
                      // Edit Form
                      <div className="p-4">
                        <div className="mb-4">
                          <label className="text-Medium-Body-medium mb-1 block text-neutral-40">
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
                          <label className="text-Medium-Body-medium mb-1 block text-neutral-40">
                            Description
                          </label>
                          <textarea
                            name="description"
                            value={editFormData.description || ""}
                            onChange={handleInputChange}
                            rows={3}
                            className="w-full rounded border p-2 text-neutral-40 focus:border-primary-40 focus:ring-2 focus:ring-primary-40"
                          />
                        </div>
                        <div className="mb-4">
                          <label className="text-Medium-Body-medium mb-1 block text-neutral-40">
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
                      // Post Card
                      <>
                        <div className="relative h-56">
                          <img
                            src={post.imageUrl || "/images/success.png"}
                            alt={post.title}
                            className="object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <div className="mb-2 flex items-start justify-between">
                            <h3 className="line-clamp-2 text-Semi-bold-Title-Medium text-primary-10">
                              {post.title}
                            </h3>
                            <span
                              className={`rounded-full px-2 py-1 text-Regular-Body-Medium ${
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
                                  ? "Drafts"
                                  : "Scheduled"}
                            </span>
                          </div>
                          <p className="mb-4 line-clamp-3 text-Regular-Body-Large text-neutral-50">
                            {post.description}
                          </p>
                          <div className="flex items-center justify-between text-Medium-Body-Large text-neutral-40">
                            <span>
                              {post.status === "published" &&
                                `Published ${post.publishedDate}`}
                              {post.status === "draft" &&
                                `Last edited ${post.lastEdited}`}
                              {post.status === "scheduled" &&
                                `Scheduled for ${post.scheduledDate}`}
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
                ))}
              </div>
              <div className="mt-6 flex justify-center md:justify-end">
                <button className="w-1/3 rounded-full border border-primary-40 bg-primary-100 px-4 py-2 text-primary-40 transition-colors ease-in-out hover:bg-primary-40 hover:text-primary-100">
                  Load More
                </button>
              </div>
              {/* Delete Confirmation Dialog */}
              {deleteConfirmId && (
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
                        onClick={cancelDelete}
                        className="rounded-full border border-neutral-40 px-4 py-2 text-neutral-40 hover:bg-neutral-90"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={confirmDelete}
                        className="rounded-full bg-error-50 px-4 py-2 text-white hover:bg-error-40"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Blog;
