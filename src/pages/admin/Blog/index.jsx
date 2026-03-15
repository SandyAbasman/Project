import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import BlogPostEmptyState from "../../../components/admin-blogpost/blog-post-empty-state";
import CreateBlogPost from "../../../components/admin-blogpost/create-blog-post";
import {
  useGetBlogAdminMutation,
  useUpdateBlogPostMutation,
  useDeleteBlogPostMutation,
} from "../../../redux/profileSlice";
import Loading from "../../../components/Loading";
import AdminUpperLayout from "../../../components/AdminUpperLayout";
import Button from "../../../components/Button";
import BlogTabs from "./BlogTabs";
import BlogPostCard from "./BlogPostCard";
import DeleteConfirmationDialog from "./DeleteConfirmationDialog";

const BLOG_POSTS_PAGE_SIZE = 10;

const Blog = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(null);
  const [blogPosts, setBlogPosts] = useState([]);
  const [editingPostId, setEditingPostId] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [getBlog] = useGetBlogAdminMutation();
  const [updateBlogPost] = useUpdateBlogPostMutation();
  const [deleteBlogPost] = useDeleteBlogPostMutation();

  const fetchBlogPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getBlog({ page }).unwrap();
      const list = Array.isArray(res) ? res : (res?.results ?? res?.data ?? []);
      setBlogPosts(list);
      if (typeof res?.count === "number" || typeof res?.total === "number") {
        setTotalCount(typeof res?.count === "number" ? res.count : res.total);
      } else {
        setTotalCount(null);
      }
    } catch (error) {
      console.error("Error fetching blog posts:", error);
    } finally {
      setLoading(false);
    }
  }, [getBlog, page]);

  useEffect(() => {
    fetchBlogPosts();
  }, [fetchBlogPosts]);

  useEffect(() => {
    setPage(0);
  }, [activeTab]);

  const totalPages =
    totalCount != null
      ? Math.max(1, Math.ceil(totalCount / BLOG_POSTS_PAGE_SIZE))
      : null;
  const hasNext =
    totalPages != null ? page < totalPages - 1 : (blogPosts?.length ?? 0) >= BLOG_POSTS_PAGE_SIZE;
  const hasPrev = page > 0;
  const showPagination = (blogPosts?.length ?? 0) > 0;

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

  const handleEditClick = (post) => {
    setEditingPostId(post.id);
    setEditFormData(post);
  };

  const handleDeleteClick = (postId) => {
    setDeleteConfirmId(postId);
  };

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

  const cancelDelete = () => {
    setDeleteConfirmId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setEditFormData((prev) => ({ ...prev, imageFile: file }));
  };

  const savePost = async () => {
    if (editingPostId && editFormData) {
      try {
        setBlogPosts((prev) =>
          prev.map((post) =>
            post.id === editingPostId ? { ...post, ...editFormData } : post,
          ),
        );

        const formDataPayload = new FormData();
        formDataPayload.append("title", editFormData.title);
        formDataPayload.append("content", editFormData.content);
        formDataPayload.append("status", editFormData.status);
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
              {showPagination && (
                <div className="mt-4 flex w-full items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                  <Button
                    type="button"
                    disabled={!hasPrev}
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
                  >
                    Previous
                  </Button>
                  <span className="font-inter text-Regular-Body-Small text-neutral-40">
                    Page {page + 1}
                    {totalPages != null ? ` of ${totalPages}` : ""}
                  </span>
                  <Button
                    type="button"
                    disabled={!hasNext}
                    onClick={() => setPage((p) => p + 1)}
                    className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
                  >
                    Next
                  </Button>
                </div>
              )}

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
