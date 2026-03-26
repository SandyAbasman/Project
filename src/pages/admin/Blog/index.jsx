import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import BlogPostEmptyState from "../../../components/admin-blogpost/blog-post-empty-state";
import CreateBlogPost from "../../../components/admin-blogpost/create-blog-post";
import {
  useGetBlogAdminMutation,
  useDeleteBlogPostMutation,
} from "../../../redux/profileSlice";
import Loading from "../../../components/Loading";
import AdminUpperLayout from "../../../components/AdminUpperLayout";
import Button from "../../../components/Button";
import PageTitle from "../../../components/PageTitle";
import BlogTabs from "./BlogTabs";
import BlogPostCard from "./BlogPostCard";
import DeleteConfirmationDialog from "./DeleteConfirmationDialog";

const BLOG_POSTS_PAGE_SIZE = 10;

const Blog = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(null);
  const [blogPosts, setBlogPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [getBlog] = useGetBlogAdminMutation();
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
    setEditingPost(post);
    setShowCreateForm(true);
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
      <PageTitle
        className="w-full mt-8 md:mb-8"
        tittle="Blog Posts"
        subTitle="View and manage blog posts"
      >
        <Button
          type="button"
          onClick={() => {
            setEditingPost(null);
            setShowCreateForm(true);
          }}
          className="inline-flex shrink-0 items-center gap-2"
        >
          <Plus className="h-5 w-5 shrink-0 max-md:hidden" aria-hidden />
          Create New Blog
        </Button>
      </PageTitle>

      {showCreateForm ? (
        <CreateBlogPost
          editingPost={editingPost}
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
                    handleEditClick={handleEditClick}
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
                    variant="outline"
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
                    variant="outline"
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
