import { useEffect, useState } from "react";
import AdminUpperLayout from "../../../components/AdminUpperLayout";
import {
  useGetBlogMutation,
  useGetBlogTagsQuery,
} from "../../../redux/profileSlice";
import Loading from "../../../components/Loading";
import PageTitle from "../../../components/PageTitle";
import { formatDate } from "./formatters";
import Filter from "./Filter";
import UpperBlog from "./UpperBlog";
import LowerBlog from "./LowerBlog";
import { AdminEmptyState } from "../../../components/admin-empty-state";

const BlogPreview = () => {
  const { data: tags = [], isLoading: isTagsLoading } = useGetBlogTagsQuery();
  const [getBlog] = useGetBlogMutation();

  const [blogPosts, setBlogPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [page] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState(null);
  const [lowerBlogVisiblePosts, setLowerBlogVisiblePosts] = useState(2);

  useEffect(() => {
    if (tags.length > 0 && !selectedTag) {
      setSelectedTag({ id: "all", text: "All Categories" });
    }
  }, [tags, selectedTag]);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      setLoading(true);
      try {
        const res = await getBlog(page).unwrap();
        setBlogPosts((prev) => [...prev, ...res]);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogPosts();
  }, [page, getBlog]);

  useEffect(() => {
    const mainPost = blogPosts[0];
    const otherPosts = blogPosts.slice(1);

    let filteredOther = otherPosts;
    if (selectedTag && selectedTag.id !== "all") {
      filteredOther = otherPosts.filter((post) =>
        post.tags.some(
          (tag) => tag.id === selectedTag.id || tag.text === selectedTag.text,
        ),
      );
    }

    let filteredMain = mainPost;
    if (searchQuery.trim() !== "") {
      const lowerCaseQuery = searchQuery.toLowerCase();
      if (
        !mainPost?.title.toLowerCase().includes(lowerCaseQuery) &&
        !mainPost?.content.toLowerCase().includes(lowerCaseQuery)
      ) {
        filteredMain = null;
      }
    }

    const combined = [];
    if (filteredMain) combined.push(filteredMain);
    combined.push(...filteredOther);

    setFilteredPosts(combined);
  }, [blogPosts, searchQuery, selectedTag]);

  const handleShowMore = () => setLowerBlogVisiblePosts((prev) => prev + 3);

  if (loading || isTagsLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="mb-[2rem] flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit pb-[2rem]">
      <AdminUpperLayout />
      <PageTitle
        tittle="Stay Ahead with Expert Insights"
        subTitle="Explore our curated articles on hiring, managing construction projects, and industry updates tailored for you."
      />

      <Filter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedTag={selectedTag}
        setSelectedTag={setSelectedTag}
        tags={tags}
      />

      {filteredPosts.length > 0 ? (
        <>
          <UpperBlog
            posts={filteredPosts}
            formatDate={formatDate}
            searchQuery={searchQuery}
          />
          <LowerBlog
            posts={filteredPosts.slice(3)}
            formatDate={formatDate}
            handleShowMore={handleShowMore}
            visiblePosts={lowerBlogVisiblePosts}
          />
        </>
      ) : (
        <AdminEmptyState
          hideTitle
          img="/images/blogImage.svg"
          description={
            blogPosts.length === 0
              ? "No blog posts to preview yet. Published articles will appear here."
              : "No articles match your search or category. Try different keywords or select “All Categories.”"
          }
        />
      )}
    </div>
  );
};

export default BlogPreview;
