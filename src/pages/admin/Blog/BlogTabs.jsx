const BlogTabs = ({ activeTab, setActiveTab, counts }) => (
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

export default BlogTabs;
