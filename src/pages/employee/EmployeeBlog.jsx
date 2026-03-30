import { useEffect, useState } from "react";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import Button from "../../components/Button";
import {
  useGetBlogMutation,
  useGetBlogTagsQuery,
} from "../../redux/profileSlice";
import Loading from "../../components/Loading";
import PageTitle from "../../components/PageTitle";
import { Link } from "react-router";
import { useBlogSubscribeMutation } from "../../redux/authSlice";
import { toast } from "react-toastify";
import { EmptyState } from "../employer/EmptyState";

const getAllTags = (rawTags) => {
  if (!rawTags) return [];

  const normalizeItem = (item) => {
    if (!item) return "";
    if (typeof item === "string") return item.trim();
    if (typeof item === "object") {
      return String(item.text ?? item.name ?? item.tag ?? item.label ?? "").trim();
    }
    return "";
  };

  if (Array.isArray(rawTags)) {
    return rawTags.map((item) => normalizeItem(item)).filter(Boolean);
  }

  if (typeof rawTags === "string") {
    const trimmed = rawTags.trim();
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => normalizeItem(item)).filter(Boolean);
      }
      const one = normalizeItem(parsed);
      return one ? [one] : [];
    } catch {
      const one = trimmed
        .replace(/^\[|\]$/g, "")
        .replace(/^['"]|['"]$/g, "")
        .trim();
      return one ? [one] : [];
    }
  }

  const one = normalizeItem(rawTags);
  return one ? [one] : [];
};

const EmployeeBlog = () => {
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

    // Filter other posts based on selected tag
    let filteredOther = otherPosts;
    if (selectedTag && selectedTag.id !== "all") {
      filteredOther = otherPosts.filter((post) =>
        post.tags.some(
          (tag) => tag.id === selectedTag.id || tag.text === selectedTag.text,
        ),
      );
    }

    // Handle search query for main post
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

    // Combine results
    const combined = [];
    if (filteredMain) combined.push(filteredMain);
    combined.push(...filteredOther);

    setFilteredPosts(combined);
  }, [blogPosts, searchQuery, selectedTag]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // const handleLoadMore = () => setPage((prev) => prev + 1);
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
      <EmployeeUpperLayout />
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
        <div className="w-full">
          <EmptyState
            hideTitle
            description={
              blogPosts.length === 0
                ? "No blog articles are available yet. Check back soon for new insights."
                : "No articles match your search or category. Try different filters or clear your search."
            }
          />
        </div>
      )}
    </div>
  );
};

const Filter = ({
  searchQuery,
  setSearchQuery,
  selectedTag,
  setSelectedTag,
  tags,
}) => (
  <div className="flex h-auto w-full flex-col items-center justify-between gap-4 md:flex-row md:gap-[1rem]">
    <div className="relative w-full">
      <input
        type="text"
        placeholder="Search blog post..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="flex w-full items-center self-stretch rounded-[0.25rem] border border-neutral-90 bg-white px-[1rem] py-[0.9125rem]"
      />
      <img
        src="/images/search.svg"
        className="absolute right-4 top-4 h-5 w-5 cursor-pointer"
        alt="Search"
      />
    </div>
    <DropDown
      selectedTag={selectedTag}
      setSelectedTag={setSelectedTag}
      tags={tags}
    />
  </div>
);

const DropDown = ({ selectedTag, setSelectedTag, tags }) => {
  const [open, setOpen] = useState(false);
  const allTag = { id: "all", text: "All Categories" };
  const options = [allTag, ...tags];

  return (
    <div className="relative w-full md:w-[30%]">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-[0.25rem] border border-neutral-90 bg-white px-[1rem] py-[0.9125rem] text-Medium-Body-Medium text-neutral-20"
      >
        {selectedTag?.text || "Select Category"}
        <ChevronDown
          className={`h-[1.25rem] w-[1.25rem] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <ul className="absolute left-0 z-10 mt-2 w-full border border-neutral-80 bg-white text-Regular-Body-Medium shadow-lg">
          {options.map((tag) => (
            <li
              key={tag.id}
              className="cursor-pointer px-4 py-2 hover:bg-neutral-40 hover:text-white"
              onClick={() => {
                setSelectedTag(tag);
                setOpen(false);
              }}
            >
              {tag.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const UpperBlog = ({ posts, formatDate, searchQuery }) => {
  const mainPost = posts[0];
  const sidebarPosts = posts.slice(1, 3);
  const [email, setEmail] = useState("");

  const [subscribe] = useBlogSubscribeMutation();

  const handleSubscribe = async (e) => {
    e.preventDefault();

    try {
      await subscribe({ email: email }).unwrap();
      setTimeout(() => {
        toast.success("Thank You for Subscribing! ");
        setEmail("");
      }, 1000);
    } catch (error) {
      console.error("Failed to subscribe form :", error);
    }
  };

  return (
    <div className="grid w-full grid-cols-1 gap-[1rem] self-stretch bg-inherit md:grid-cols-5 md:items-stretch md:gap-4 md:min-h-0">
      {mainPost && (
        <div className="flex min-h-0 w-full min-w-0 flex-col self-stretch rounded-[0.5rem] border-neutral-80 bg-white shadow-md md:col-span-3 md:h-full">
          <img
            src={mainPost?.image || "/images/blogImage.svg"}
            className="h-[20rem] w-full shrink-0 rounded-t-[0.5rem] object-cover sm:h-[22rem] md:h-[26rem]"
            alt="Main blog"
          />
          <div className="flex min-h-0 w-full flex-1 flex-col items-start gap-[1.5rem] bg-white px-[1.5rem] py-[1rem]">
            <div className="flex w-full shrink-0 flex-col items-start gap-4 md:flex-row md:items-center md:justify-between md:gap-[1.875rem]">
              <div className="flex w-full flex-wrap items-center gap-2">
                {getAllTags(mainPost?.tags).length > 0 ? (
                  getAllTags(mainPost?.tags).map((tag) => (
                    <p
                      key={`${mainPost?.id}-${tag}`}
                      className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20"
                    >
                      {tag}
                    </p>
                  ))
                ) : (
                  <p className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20">
                    Hiring Tips
                  </p>
                )}
              </div>
              <p className="text-Regular-Body-Medium text-primary-10">
                {formatDate(mainPost?.created_at)}
              </p>
            </div>
            <div className="flex min-h-0 w-full flex-1 flex-col items-start gap-[2rem] self-stretch">
              <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
                {mainPost?.title}
              </h2>
              <p
                className={`w-full min-w-0 text-left line-clamp-4 text-Regular-Body-Large text-neutral-40 ${
                  searchQuery ? "line-clamp-4" : ""
                }`}
              >
                {mainPost?.content}
              </p>
              <Link
                to={`/employee/singleblog/${mainPost.id}`}
                className="mt-auto flex w-full min-w-0 items-center gap-2 text-left text-Medium-Body-Large text-primary-40"
              >
                Read More
                <ArrowRight
                  className="h-[1.5rem] w-[1.5rem] shrink-0"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="flex min-h-0 w-full min-w-0 flex-col items-stretch gap-[2rem] md:col-span-2 md:h-full md:justify-between">
        <div className="hidden w-full shrink-0 flex-col items-start gap-[1.5rem] rounded-[0.5rem] bg-secondary-90 p-[1.5rem] md:flex">
          <h2 className="text-xl text-neutral-10 md:text-Medium-Title-Large">
            Hot Reads for Employers
          </h2>
          <div className="flex w-full flex-col items-start gap-[1rem]">
            {sidebarPosts.map((post) => (
              <Link
                className="w-full"
                key={post.id}
                to={`/employee/singleblog/${post.id}`}
              >
                <div className="flex w-full flex-col items-start gap-[1rem] rounded-[0.5rem] bg-primary-98 p-[1rem] md:flex-row">
                  <img
                    src={post.image || "/images/Imageblogsmall.svg"}
                    className="h-auto w-full rounded-[0.5rem] md:h-[5rem] md:w-[5rem]"
                    alt={post.title}
                  />
                  <div className="flex flex-col items-start gap-[0.5rem]">
                    <h3 className="text-lg text-primary-10 md:text-Semi-bold-Body-Large">
                      {post.title}
                    </h3>
                    <p className="text-Regular-Body-Large text-neutral-40">
                      {formatDate(post.created_at)}
                    </p>
                    <p className="line-clamp-2 text-Regular-Body-Large text-neutral-40">
                      {post.content}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex w-full shrink-0 flex-col items-start gap-[1.5rem] rounded-[0.5rem] bg-white p-[1.5rem] shadow-md">
          <h3 className="flex items-center gap-[0.5rem] text-xl text-primary-10 md:text-Semi-bold-Title-Large">
            <Mail className="h-[1.5rem] w-[1.5rem]" /> Stay Updated!
          </h3>
          <div className="flex w-full flex-col gap-[1rem]">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex h-[2.9375rem] w-full items-center rounded border border-neutral-80 px-[1rem] py-[0.8125rem] outline-none"
            />
            <Button className="w-full" onClick={handleSubscribe}>
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const LowerBlog = ({ posts, formatDate, handleShowMore, visiblePosts }) => (
  <div className="flex w-full flex-col items-start gap-[1.5rem]">
    <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-1">
      {posts.slice(0, visiblePosts).map((post) => (
        <div
          key={post.id}
          className="flex h-full min-h-0 w-full flex-col items-start gap-[1.5rem] rounded-[0.5rem] bg-white p-[1.5rem] shadow-md md:flex-row md:items-stretch"
        >
          <img
            src={post.image || "/images/industryTrends.svg"}
            className="w-full shrink-0 rounded-[0.5rem] md:h-[12rem] md:w-[13rem]"
            alt={post.title}
          />
          <div className="mt-4 flex min-h-0 w-full flex-1 flex-col items-start gap-[1rem] md:mt-0">
            <div className="flex w-full items-center justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {getAllTags(post.tags).length > 0 ? (
                  getAllTags(post.tags).map((tag) => (
                    <p
                      key={`${post.id}-${tag}`}
                      className="flex items-center gap-2 rounded-[6.25rem] bg-primary-95 px-[0.625rem] py-2 text-Regular-Body-Medium text-primary-20"
                    >
                      {tag}
                    </p>
                  ))
                ) : (
                  <p className="flex items-center gap-2 rounded-[6.25rem] bg-primary-95 px-[0.625rem] py-2 text-Regular-Body-Medium text-primary-20">
                    Industry Trends
                  </p>
                )}
              </div>
              <p className="text-Regular-Body-Medium text-primary-10">
                {formatDate(post.created_at)}
              </p>
            </div>
            <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
              {post.title}
            </h2>
            <p className="w-full min-w-0 text-left line-clamp-3 text-Regular-Body-Large text-neutral-40">
              {post.content}
            </p>
            <Link
              to={`/employee/singleblog/${post.id}`}
              className="mt-auto flex w-full min-w-0 items-center gap-2 text-left text-Medium-Body-Large text-primary-40"
            >
              Read More
              <ArrowRight
                className="h-[1.5rem] w-[1.5rem] shrink-0"
                aria-hidden
              />
            </Link>
          </div>
        </div>
      ))}
    </div>

    {posts.length > visiblePosts && (
      <div className="flex w-full justify-center py-3 md:justify-end">
        <Button
          className="w-full border border-primary-40 bg-white text-primary-40 md:w-64"
          onClick={handleShowMore}
        >
          Load More
        </Button>
      </div>
    )}
  </div>
);

export default EmployeeBlog;
