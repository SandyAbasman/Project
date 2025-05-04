import { FileText, Plus } from "lucide-react";
import CreateBlogPost from "./create-blog-post";

export default function BlogPostEmptyState({
  showCreateForm,
  setShowCreateForm,
}) {
  const handleCreateNew = () => {
    setShowCreateForm(true);
  };

  //   const handleCancelCreate = () => {
  //     setShowCreateForm(false);
  //   };

  if (showCreateForm) {
    return (
      <div className="w-full">
        <CreateBlogPost setShowCreateForm={setShowCreateForm} />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full md:max-w-4xl flex-col items-center justify-center p-6 md:min-h-[60vh]">
      <div className="w-full md:max-w-2xl space-y-10 rounded-lg border border-neutral-95 bg-white p-8 text-center shadow-sm">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-primary-95 p-4">
            <FileText size={48} className="text-primary-40" />
          </div>
        </div>
        <div>
          <h2 className="mb-2 text-Semi-bold-Headline-Large text-primary-10">
            You don&apos;t have any blog posts
          </h2>
          <p className="text-Regular-Body-Large text-neutral-40">
            Create your first blog post to engage with Uwa&apos;s audience and
            share valuable content.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="hover:bg-primary-400 inline-flex items-center rounded-full bg-primary-40 px-5 py-3 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-50 focus:ring-offset-2"
        >
          <Plus size={20} className="mr-2" />
          Create New Blog Post
        </button>
      </div>
    </div>
  );
}
