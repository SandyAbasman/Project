import { useEffect, useState } from "react";
import Upperlayout from "../../../components/Upperlayout";
import {
  useGetBlogMutation,
  useGetBlogTagsQuery,
} from "../../../redux/profileSlice";
import Loading from "../../../components/Loading";
import { formatDate } from "./formatters";
import Filter from "./Filter";
import UpperBlog from "./UpperBlog";
import LowerBlog from "./LowerBlog";

const BlogPreview = () => {
  const { data: tags = [], isLoading: isTagsLoading } = useGetBlogTagsQuery();
  const [getBlog] = useGetBlogMutation();

  const [blogPosts, setBlogPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [page] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState(null);
  const [lowerBlogVisiblePosts, setLowerBlogVisiblePosts] = useState(3);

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
    <div className="mb-[2rem] flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit px-[0.1rem] pb-[2rem] md:px-[2rem]">
      <Upperlayout />
      <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
        <div className="item-start flex w-full flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
          <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
            Stay Ahead with Expert Insights
          </h2>
          <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
            Explore our curated articles on hiring, managing construction
            projects, and industry updates tailored for you.
          </p>
        </div>
      </div>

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
        <div className="flex h-64 w-full items-center justify-center text-primary-40">
          No articles found matching your criteria
        </div>
      )}
    </div>
  );
};

export default BlogPreview;
