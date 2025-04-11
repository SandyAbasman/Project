import { useEffect, useState } from "react";
import Upperlayout from "../../components/Upperlayout";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import Button from "../../components/Button";
import {
  useGetBlogMutation,
  useGetBlogTagsQuery,
} from "../../redux/profileSlice";
import Loading from "../../components/Loading";

const Blog = () => {
  const { data: tags = [], isLoading: isTagsLoading } = useGetBlogTagsQuery();
  const [getBlog] = useGetBlogMutation();

  const [blogPosts, setBlogPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState(null);

  // Set default tag when tags load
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
    const filterPosts = () => {
      const lowerCaseQuery = searchQuery.toLowerCase();

      let filtered = blogPosts.filter((post) => {
        const matchesSearch =
          post.title.toLowerCase().includes(lowerCaseQuery) ||
          post.content.toLowerCase().includes(lowerCaseQuery);

        if (selectedTag?.id === "all") return matchesSearch;

        const matchesTag = post.tags.some(
          (tag) => tag.id === selectedTag?.id || tag.text === selectedTag?.text,
        );

        return matchesSearch && matchesTag;
      });

      setFilteredPosts(filtered);
    };

    filterPosts();
  }, [blogPosts, searchQuery, selectedTag]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleLoadMore = () => setPage((prev) => prev + 1);

  if (loading || isTagsLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit px-[0.1rem] pb-[1rem] md:px-0">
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
          <UpperBlog posts={filteredPosts} formatDate={formatDate} />
          <LowerBlog
            posts={filteredPosts.slice(0, 2)}
            formatDate={formatDate}
            handleLoadMore={handleLoadMore}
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

const Filter = ({
  searchQuery,
  setSearchQuery,
  selectedTag,
  setSelectedTag,
  tags,
}) => (
  <div className="flex h-auto w-full flex-col items-center justify-between gap-4 md:flex-row md:gap-[3rem]">
    <div className="relative w-full">
      <input
        type="text"
        placeholder="Search articles"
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
        className="flex w-full items-center justify-between border border-neutral-80 bg-white px-[1.5rem] py-[0.75rem] text-Medium-Body-Medium text-neutral-20"
      >
        {selectedTag?.text || "Select Category"}
        <ChevronDown
          className={`h-[1.25rem] w-[1.25rem] transition-transform ${open ? "rotate-180" : ""}`}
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

// UpperBlog and LowerBlog components remain the same as previous implementation
// Make sure to update post.tags[0]?.text references in these components

export default Blog;
const UpperBlog = ({ posts, formatDate }) => {
  const mainPost = posts[0];
  const sidebarPosts = posts.slice(1, 3);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed with email:", email);
    setEmail("");
  };

  return (
    <div className="flex h-auto w-full flex-col gap-[1rem] self-stretch bg-inherit md:flex-row">
      <div className="flex w-full flex-col items-start rounded-[1.5rem] md:w-[60%]">
        <img
          src={mainPost?.image || "/images/blogImage.svg"}
          className="w-full rounded-t-[1.5rem] object-cover"
          alt="Main blog"
        />
        <div className="flex w-full flex-col items-start gap-[1rem] bg-white p-[1.5rem]">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-[1.875rem]">
            <p className="flex w-full items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20 md:w-[7rem]">
              {mainPost?.tags[0]?.text || "Hiring Tips"}
            </p>
            <p className="text-Regular-Body-Medium text-primary-10">
              {formatDate(mainPost?.created_at)}
            </p>
          </div>
          <div className="flex flex-col items-start gap-[0.5rem] self-stretch">
            <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
              {mainPost?.title}
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              {mainPost?.content}
            </p>
            <p className="flex gap-[0.5rem] text-Medium-Body-Large text-primary-40">
              Read More <ArrowRight className="h-[1.5rem] w-[1.5rem]" />
            </p>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-[2rem] md:w-[40%]">
        <div className="hidden w-full flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white p-[1.5rem] md:flex">
          <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
            Hot Reads for Employers
          </h2>
          <div className="flex w-full flex-col items-start gap-[1rem]">
            {sidebarPosts.map((post) => (
              <div
                key={post.id}
                className="flex w-full flex-col items-start gap-[1rem] rounded-[0.5rem] bg-primary-98 p-[1rem] md:flex-row"
              >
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
                  <p className="text-Regular-Body-Large text-neutral-40">
                    {post.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white p-[1.5rem]">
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

const LowerBlog = ({ posts, formatDate, handleLoadMore }) => (
  <div className="flex w-full flex-col items-start gap-[1.5rem]">
    {posts.map((post) => (
      <div
        key={post.id}
        className="flex w-full flex-col items-start rounded-[1.5rem] bg-white p-[1.5rem] md:flex-row"
      >
        <img
          src={post.image || "/images/industryTrends.svg"}
          className="w-full rounded-[1.5rem] md:h-[13.5rem] md:w-[14.6875rem]"
          alt={post.title}
        />
        <div className="mt-4 flex flex-col items-start gap-[1rem] px-0 md:mt-0 md:w-full md:px-[1.5rem]">
          <div className="flex w-full flex-col items-start justify-between md:flex-row md:items-center">
            <p className="flex items-center justify-start gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20">
              {post.tags[0]?.text || "Industry Trends"}
            </p>
            <p className="mt-2 flex justify-end text-Regular-Body-Medium text-primary-10 md:mt-0 md:w-1/2">
              {formatDate(post.created_at)}
            </p>
          </div>
          <div className="flex w-full flex-col items-start gap-[0.5rem]">
            <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
              {post.title}
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              {post.content}
            </p>
            <p className="flex gap-[0.5rem] text-Medium-Body-Large text-primary-40">
              Read More <ArrowRight className="h-[1.5rem] w-[1.5rem]" />
            </p>
          </div>
        </div>
      </div>
    ))}

    <div className="flex w-full justify-center md:justify-end">
      <Button
        className="flex w-full border border-primary-40 bg-white text-center text-primary-40 md:w-[16.8125rem]"
        onClick={handleLoadMore}
      >
        Load More
      </Button>
    </div>
  </div>
);
