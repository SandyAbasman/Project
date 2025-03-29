import { useState } from "react"
import { FileText, Plus } from "lucide-react"
import CreateBlogPost from "./create-blog-post"

export default function BlogPostEmptyState() {
    const [showCreateForm, setShowCreateForm] = useState(false)

    const handleCreateNew = () => {
        setShowCreateForm(true)
    }

    const handleCancelCreate = () => {
        setShowCreateForm(false)
    }

    if (showCreateForm) {
        return (
            <div className="w-full">
                <CreateBlogPost onCancel={handleCancelCreate} />
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto p-6 flex flex-col items-center justify-center min-h-[60vh]">
            <div className="bg-white rounded-lg space-y-10 p-8 w-full max-w-2xl shadow-sm border border-neutral-95 text-center">
                <div className="flex justify-center mb-6">
                    <div className="bg-primary-95 p-4 rounded-full">
                        <FileText size={48} className="text-primary-40" />
                    </div>
                </div>
                <div>

                    <h2 className="text-Semi-bold-Headline-Large text-primary-10 mb-2">You don&apos;t have any blog posts</h2>
                    <p className="text-neutral-40 text-Regular-Body-Large">
                        Create your first blog post to engage with Uwa&apos;s audience and share valuable content.
                    </p>
                </div>

                <button
                    onClick={handleCreateNew}
                    className="inline-flex items-center px-5 py-3 bg-primary-40 text-white rounded-full hover:bg-primary-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-50 transition-colors"
                >
                    <Plus size={20} className="mr-2" />
                    Create New Blog Post
                </button>
            </div>
        </div>
    )
}

