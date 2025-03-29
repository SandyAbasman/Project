import Search from "../../components/Search"
import { Pencil, Trash2, X, Check } from "lucide-react"
import { useState } from "react"
import BlogPostEmptyState from "../../components/admin-blogpost/blog-post-empty-state"

const blogPostsData = [
    {
        id: "1",
        title: "The Top Skills Employers Look for in Construction",
        description: "Learn which skills are most in-demand in the construction industry, and how to develop them.",
        status: "published",
        imageUrl: '/images/success.png',
        publishedDate: "Jan 10th, 2025",
    },
    {
        id: "2",
        title: "Uwa Construction Tips",
        description: "Essential tips and tricks for managing construction projects effectively and efficiently.",
        status: "draft",
        imageUrl: '/images/success.png',
        lastEdited: "2 hours ago",
    },
    {
        id: "3",
        title: "The Top Skills Employers Look for in Construction",
        description: "Discover the latest project management methodologies and tools for construction professionals.",
        status: "scheduled",
        imageUrl: '/images/success.png',
        scheduledDate: "Tomorrow, 9:00 AM",
    },
    {
        id: "4",
        title: "Safety Protocols on Construction Sites",
        description: "A comprehensive guide to ensuring safety on modern construction sites.",
        status: "published",
        imageUrl: '/images/success.png',
        publishedDate: "Dec 15th, 2024",
    },
    {
        id: "5",
        title: "Sustainable Building Materials",
        description: "Exploring eco-friendly alternatives for modern construction projects.",
        status: "draft",
        imageUrl: '/images/success.png',
        lastEdited: "1 day ago",
    },
]
const Blog = () => {
    const [activeTab, setActiveTab] = useState("all")
    const [editingPostId, setEditingPostId] = useState(null)
    const [deleteConfirmId, setDeleteConfirmId] = useState(null)
    const [blogPosts, setBlogPosts] = useState(blogPostsData)
    const [editFormData, setEditFormData] = useState({})

    const filteredPosts = blogPosts.filter((post) => {
        if (activeTab === "all") return true
        if (activeTab === "draft") return post.status === "draft"
        if (activeTab === "scheduled") return post.status === "scheduled"
        return false
    })
    const counts = {
        all: blogPosts.length,
        draft: blogPosts.filter((post) => post.status === "draft").length,
        scheduled: blogPosts.filter((post) => post.status === "scheduled").length,
    }

    // Handle edit button click
    const handleEditClick = (post) => {
        setEditingPostId(post.id)
        setEditFormData(post)
    }

    // Handle delete button click
    const handleDeleteClick = (postId) => {
        setDeleteConfirmId(postId)
    }

    // Confirm delete
    const confirmDelete = () => {
        if (deleteConfirmId) {
            setBlogPosts(blogPosts.filter((post) => post.id !== deleteConfirmId))
            setDeleteConfirmId(null)
        }
    }

    // Cancel delete
    const cancelDelete = () => {
        setDeleteConfirmId(null)
    }

    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target
        setEditFormData((prev) => ({ ...prev, [name]: value }))
    }

    // Save edited post
    const savePost = () => {
        if (editingPostId && editFormData) {
            setBlogPosts(blogPosts.map((post) => (post.id === editingPostId ? { ...post, ...editFormData } : post)))
            setEditingPostId(null)
            setEditFormData({})
        }
    }

    // Cancel editing
    const cancelEdit = () => {
        setEditingPostId(null)
        setEditFormData({})
    }

    return (
        <div>
            <div className="flex h-auto w-full flex-col gap-4 md:flex-row items-center justify-between self-stretch bg-white p-[1rem]">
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
            {
                blogPostsData.length === 0 ? (<BlogPostEmptyState />) : (
                    <div className="max-w-7xl mx-auto mt-4 pb-6">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                            <div>
                                <h1 className="text-Semi-bold-Headline-Medium text-primary-10">Blog Posts</h1>
                                <p className="text-neutral-40 text-Regular-Body-Large">View and manage blog posts</p>
                            </div>
                            <button className="mt-4 sm:mt-0 px-4 py-2 bg-primary-40 text-Medium-Body-Large text-primary-100 rounded-full flex items-center">
                                <span className="mr-2">+</span>
                                Create New Blog Post
                            </button>
                        </div>

                        {/* Tabs */}
                        <div className="border-b border-gray-200 mb-6">
                            <div className="flex overflow-x-scroll md:overflow-x-hidden space-x-8">
                                <button
                                    onClick={() => setActiveTab("all")}
                                    className={`pb-4 px-1 relative ${activeTab === "all" ? "text-primary-10 border-b-[0.1rem] border-primary-80" : "text-primary-10"
                                        }`}
                                >
                                    All Blog Posts
                                    <span className="ml-2 bg-primary-90 px-2 py-0.5 rounded-full text-xs text-primary-20">{counts.all}</span>
                                </button>
                                <button
                                    onClick={() => setActiveTab("draft")}
                                    className={`pb-4 px-1 relative ${activeTab === "draft" ? "text-primary-10 border-b-[0.1rem] border-primary-80" : "text-primary-10"
                                        }`}
                                >
                                    Drafts
                                    <span className="ml-2 bg-primary-90 px-2 py-0.5 rounded-full text-xs text-primary-20">{counts.draft}</span>
                                </button>
                                <button
                                    onClick={() => setActiveTab("scheduled")}
                                    className={`pb-4 px-1 relative ${activeTab === "scheduled"
                                        ? "text-primary-10 border-b-[0.1rem] border-primary-80" : "text-primary-10"
                                        }`}
                                >
                                    Scheduled
                                    <span className="ml-2 bg-primary-90 px-2 py-0.5 rounded-full text-xs text-primary-20">{counts.scheduled}</span>
                                </button>
                            </div>
                        </div>

                        {/* Blog Posts Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredPosts.map((post) => (
                                <div key={post.id} className="border rounded-lg overflow-hidden bg-white shadow-sm">
                                    {editingPostId === post.id ? (
                                        // Edit Form
                                        <div className="p-4">
                                            <div className="mb-4">
                                                <label className="block text-Medium-Body-medium text-neutral-40 mb-1">Title</label>
                                                <input
                                                    type="text"
                                                    name="title"
                                                    value={editFormData.title || ""}
                                                    onChange={handleInputChange}
                                                    className="w-full p-2 border rounded text-neutral-40 focus:ring-2 focus:ring-primary-40 focus:border-primary-40"
                                                />
                                            </div>
                                            <div className="mb-4">
                                                <label className="block text-Medium-Body-medium text-neutral-40 mb-1">Description</label>
                                                <textarea
                                                    name="description"
                                                    value={editFormData.description || ""}
                                                    onChange={handleInputChange}
                                                    rows={3}
                                                    className="w-full p-2 border text-neutral-40 rounded focus:ring-2 focus:ring-primary-40 focus:border-primary-40"
                                                />
                                            </div>
                                            <div className="mb-4">
                                                <label className="block text-Medium-Body-medium text-neutral-40 mb-1">Status</label>
                                                <select
                                                    name="status"
                                                    value={editFormData.status || ""}
                                                    onChange={handleInputChange}
                                                    className="w-full p-2 border rounded text-neutral-40 focus:ring-2 focus:ring-primary-40 focus:border-primary-40"
                                                >
                                                    <option value="published">Published</option>
                                                    <option value="draft">Draft</option>
                                                    <option value="scheduled">Scheduled</option>
                                                </select>
                                            </div>
                                            <div className="flex justify-end space-x-2">
                                                <button
                                                    onClick={cancelEdit}
                                                    className="px-3 py-1.5 border border-gray-300 rounded-full text-neutral-40 hover:bg-neutral-100 flex items-center"
                                                >
                                                    <X size={16} className="mr-1" />
                                                    Cancel
                                                </button>
                                                <button
                                                    onClick={savePost}
                                                    className="px-3 py-1.5 bg-primary-40 rounded-full text-white hover:bg-primary-50 flex items-center"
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
                                                <img src={post.imageUrl || "/images/success.png"} alt={post.title} className="object-cover" />
                                            </div>
                                            <div className="p-4">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="text-Semi-bold-Title-Medium text-primary-10 line-clamp-2">{post.title}</h3>
                                                    <span
                                                        className={`text-Regular-Body-Medium px-2 py-1 rounded-full ${post.status === "published"
                                                            ? "bg-primary-95 text-primary-20"
                                                            : post.status === "draft"
                                                                ? "bg-secondary-95 text-secondary-20"
                                                                : "bg-accent-95 text-accent-20"
                                                            }`}
                                                    >
                                                        {post.status === "published" ? "Published" : post.status === "draft" ? "Drafts" : "Scheduled"}
                                                    </span>
                                                </div>
                                                <p className="text-Regular-Body-Large text-neutral-50 mb-4 line-clamp-3">{post.description}</p>
                                                <div className="flex justify-between items-center text-neutral-40 text-Medium-Body-Large">
                                                    <span>
                                                        {post.status === "published" && `Published ${post.publishedDate}`}
                                                        {post.status === "draft" && `Last edited ${post.lastEdited}`}
                                                        {post.status === "scheduled" && `Scheduled for ${post.scheduledDate}`}
                                                    </span>
                                                    <div className="flex space-x-2">
                                                        <button
                                                            onClick={() => handleDeleteClick(post.id)}
                                                            className="p-1.5 text-[#343330] hover:text-error-50 hover:bg-error-90 rounded-full"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleEditClick(post)}
                                                            className="p-1.5 text-[#343330] hover:text-secondary-50 hover:bg-secondary-90 rounded-full"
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
                        <div className="flex justify-center md:justify-end mt-6">
                            <button className="px-4 py-2 border border-primary-40 rounded-full text-primary-40 bg-primary-100 hover:bg-primary-40 hover:text-primary-100 transition-colors ease-in-out w-1/3">Load More</button>
                        </div>
                        {/* Delete Confirmation Dialog */}
                        {deleteConfirmId && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                                <div className="bg-white rounded-lg p-6 max-w-md w-full">
                                    <h3 className="text-lg font-medium text-primary-10 mb-4">Confirm Delete</h3>
                                    <p className="text-neutral-40 mb-6">
                                        Are you sure you want to delete this blog post?
                                    </p>
                                    <div className="flex justify-end space-x-3">
                                        <button
                                            onClick={cancelDelete}
                                            className="px-4 py-2 border border-neutral-40 rounded-full text-neutral-40 hover:bg-neutral-90"
                                        >
                                            Cancel
                                        </button>
                                        <button onClick={confirmDelete} className="px-4 py-2 bg-error-50 rounded-full text-white hover:bg-error-40">
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )
            }


        </div>
    )
}

export default Blog