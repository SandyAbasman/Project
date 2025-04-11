import { useEffect, useState } from "react";
import Search from "../../components/Search";
import Upperlayout from "../../components/Upperlayout";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import Button from "../../components/Button";
import { useGetBlogMutation } from "../../redux/profileSlice";

// Mock data based on the provided structure
// const mockBlogData = [
//   {
//     id: "1",
//     reference: "construction-tips",
//     created_at: "2024-04-11T16:22:46.818Z",
//     updated_at: "2024-04-11T16:22:46.818Z",
//     user: {
//       name: "John",
//       last_name: "Doe",
//       photo: "/images/avatar.png",
//     },
//     title: "5 Ways to Find the Best Construction Talent",
//     slug: "construction-talent-tips",
//     content:
//       "Discover actionable strategies to identify and hire the right talent for your construction projects while saving time and resources.",
//     image: "/images/blogImage.svg",
//     status: "published",
//     scheduled_time: "2024-04-11T16:22:46.819Z",
//     tags: ["Hiring Tips"],
//   },
//   {
//     id: "2",
//     reference: "industry-trends",
//     created_at: "2024-04-10T10:00:00.000Z",
//     updated_at: "2024-04-10T10:00:00.000Z",
//     user: {
//       name: "Jane",
//       last_name: "Smith",
//       photo: "/images/avatar2.png",
//     },
//     title: "The Top Skills Employers Look for in Construction Workers",
//     slug: "construction-skills",
//     content:
//       "Learn which skills are most in-demand in the construction industry, and how to evaluate them during the hiring process.",
//     image: "/images/industryTrends.svg",
//     status: "published",
//     scheduled_time: "2024-04-11T16:22:46.819Z",
//     tags: ["Industry Trends"],
//   },
//   {
//     id: "3",
//     reference: "management-guide",
//     created_at: "2024-04-09T14:30:00.000Z",
//     updated_at: "2024-04-09T14:30:00.000Z",
//     user: {
//       name: "Mike",
//       last_name: "Johnson",
//       photo: "/images/avatar3.png",
//     },
//     title: "Effective Project Management in Construction",
//     slug: "project-management",
//     content:
//       "Essential tips for managing construction projects efficiently and staying on budget.",
//     image: "/images/projectManagement.svg",
//     status: "published",
//     scheduled_time: "2024-04-11T16:22:46.819Z",
//     tags: ["Management"],
//   },
// ];

const Blog = () => {
  const [getBlog, { isloading }] = useGetBlogMutation();
  const [blogPosts, setBlogPosts] = useState([]);
  const [page] = useState(0);
  // const [isloading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        // In real implementation, uncomment this:
        const res = await getBlog(page).unwrap();
        setBlogPosts(res);
        console.log(res);
        // For now, use mock data

        // setBlogPosts(mockBlogData);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      }
    };
    fetchBlogPosts();
  }, [getBlog, page]);

  console.log(blogPosts)
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return isloading ? (
    <p>loading...</p>
  ) : (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit px-[0.1rem] pb-[1rem] md:px-0">
      <Upperlayout />
      <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
        <div className="item-start flex w-full flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
          <h2
            className={`text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large`}
          >
            Stay Ahead with Expert Insights
          </h2>
          <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
            Explore our curated articles on hiring, managing construction
            projects, and industry updates tailored for you.
          </p>
        </div>
      </div>
      <Filter />
      <UpperBlog posts={blogPosts} formatDate={formatDate} />
      <LowerBlog posts={blogPosts} formatDate={formatDate} />
    </div>
  );
};

const Filter = () => {
  return (
    <div className="flex h-auto w-full flex-col items-center justify-between gap-4 md:flex-row md:gap-[3rem]">
      <Search placeholder={"Search article "} className="w-full md:w-auto" />
      <DropDown />
    </div>
  );
};

const DropDown = () => {
  const [selected, setSelected] = useState("All Categories");
  const [open, setOpen] = useState(false);
  const options = ["All Categories", "Latest", "Popular"];

  return (
    <div className="relative w-full md:w-[30%]">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between border border-neutral-80 bg-white px-[1.5rem] py-[0.75rem] text-Medium-Body-Medium text-neutral-20"
      >
        {selected}
        <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
      </button>
      {open && (
        <ul className="absolute left-0 z-10 mt-2 w-full border border-neutral-80 bg-white text-Regular-Body-Medium shadow-lg">
          {options.map((option) => (
            <li
              key={option}
              className="cursor-pointer px-4 py-2 hover:bg-neutral-40 hover:text-white"
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const UpperBlog = ({ posts, formatDate }) => {
  console.log(posts)
  const mainPost = posts[0];
  // const sidebarPosts = posts.slice(1, 1);

  return (
    <div className="flex h-auto w-full flex-col gap-[1rem] self-stretch bg-inherit md:flex-row">
      {/* Main blog post */}
      <div className="flex w-full flex-col items-start rounded-[1.5rem] md:w-[60%]">
        <img
          src={mainPost?.image || "/images/blogImage.svg"}
          className="w-full rounded-t-[1.5rem] object-cover"
          alt="Blog main image"
        />
        <div className="flex flex-col items-start gap-[1rem] bg-white p-[1.5rem]">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-[1.875rem]">
            <p className="flex w-full items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20 md:w-[7rem]">
              {mainPost?.tags[0] || "Hiring Tips"}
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

      {/* Sidebar content */}
      <div className="flex w-full flex-col items-start gap-[2rem] md:w-[40%]">
        <div className="hidden flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white p-[1.5rem] md:flex">
          <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
            Hot Reads for Employers
          </h2>
          <div className="flex w-full flex-col items-start gap-[1rem]">
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex w-full flex-col items-start gap-[1rem] rounded-[0.5rem] bg-primary-98 p-[1rem] md:flex-row"
              >
                <img
                  src={post.image || "/images/Imageblogsmall.svg"}
                  className="h-auto w-full rounded-[0.5rem] md:h-[5rem] md:w-[5rem]"
                  alt={`Blog post ${post.title}`}
                />
                <div className="flex flex-col items-start gap-[0.5rem]">
                  <h3 className="text-lg text-primary-10 md:text-Semi-bold-Body-Large">
                    {post.title}
                  </h3>
                  <p className="text-Regular-Body-Large text-neutral-40">
                    {formatDate(post.created_at)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter section */}
        <div className="flex w-full flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white p-[1.5rem]">
          <h3 className="flex items-center gap-[0.5rem] text-xl text-primary-10 md:text-Semi-bold-Title-Large">
            <Mail className="h-[1.5rem] w-[1.5rem]" /> Stay Updated!
          </h3>
          <div className="flex w-full flex-col gap-[1rem]">
            <p className="text-Regular-Body-Large text-neutral-40">
              Get the latest hiring insights and trends directly to your inbox.
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex h-[2.9375rem] w-full flex-col content-center items-start gap-[0.5rem] self-stretch border border-neutral-80 px-[1rem] py-[0.8125rem] outline-none"
            />
            <Button className="w-full">Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const LowerBlog = ({ posts, formatDate }) => {
  // Skip first 3 posts since they're used in UpperBlog
  // const lowerPosts = posts.slice(1);
console.log(posts)
  return (
    <div className="flex w-full flex-col items-start gap-[1.5rem]">
      {posts?.map((post) => (
        <div
          key={post.id}
          className="flex w-full flex-col items-start rounded-[1.5rem] bg-white p-[1.5rem] md:flex-row"
        >
          <img
            src={post.image || "/images/industryTrends.svg"}
            className="w-full rounded-[1.5rem] md:w-auto"
            alt={post.title}
          />
          <div className="mt-4 flex flex-col items-start gap-[1rem] px-0 md:mt-0 md:px-[1.5rem]">
            <div className="flex w-full flex-col items-start justify-between md:flex-row md:items-center">
              <p className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20">
                {post.tags[0] || "Industry Trends"}
              </p>
              <p className="mt-2 text-Regular-Body-Medium text-primary-10 md:mt-0">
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
        <Button className="flex w-full border border-primary-40 bg-white text-center text-primary-40 md:w-[16.8125rem]">
          Load More
        </Button>
      </div>
    </div>
  );
};

export default Blog;
