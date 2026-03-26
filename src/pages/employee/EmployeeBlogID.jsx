import { useEffect, useState } from "react";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import { ArrowLeft, Mail } from "lucide-react";
import Button from "../../components/Button";
import Loading from "../../components/Loading";
import { Link, useParams } from "react-router";
import {
  useGetBlogMutation,
  useGetBlogPostByIdQuery,
} from "../../redux/profileSlice";
import { toast } from "react-toastify";
import { useBlogSubscribeMutation } from "../../redux/authSlice";

const EmployeeBlogID = () => {
  const { id } = useParams();
  const { data: blog, isLoading } = useGetBlogPostByIdQuery(id);
  const [subscribe] = useBlogSubscribeMutation();
  const [blogPost, setBlogPost] = useState(null);
  const [page] = useState(0);
  const [related, setRelated] = useState();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [getBlog] = useGetBlogMutation();

  useEffect(() => {
    const fetchBlogPosts = async () => {
      setLoading(true);
      try {
        const res = await getBlog(page).unwrap();
        setRelated(res);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogPosts();
  }, [page, getBlog]);

  useEffect(() => {
    // Simulate API call with mock data
    const timer = setTimeout(() => {
      setBlogPost(blog);
      //   setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [blog]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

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

  if (!blogPost || loading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="mb-[2rem] flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />
      <Link to={"/employee/blog"}>
        <p className="flex items-center gap-[0.5rem] text-Semi-bold-Title-Large text-primary-40">
          <ArrowLeft /> Back
        </p>
      </Link>
      {/* <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
        <div className="item-start flex w-full flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
          <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
            {blog?.title}
          </h2>
        </div>
      </div> */}

      {!isLoading ? (
        <div className="flex h-auto w-full flex-col items-start gap-[2rem] self-stretch bg-inherit md:flex-row">
          <div className="flex w-full flex-col items-start rounded-[0.5rem] shadow-md md:w-[70%]">
            <img
              src={blogPost?.image}
              className="w-full rounded-t-[0.5rem] object-cover md:h-[400px]"
              alt="Main blog"
            />
            <div className="flex w-full flex-col items-start gap-[1rem] rounded-b-[0.5rem] bg-white p-[1.5rem]">
              <div className="flex w-full items-center justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  {getAllTags(blogPost?.tags).map((tag) => (
                    <p
                      key={tag}
                      className="flex items-center gap-2 rounded-[6.25rem] bg-primary-95 px-[0.625rem] py-2 text-Regular-Body-Medium text-primary-20"
                    >
                      {tag}
                    </p>
                  ))}
                </div>
                <p className="text-Regular-Body-Medium text-primary-10">
                  {formatDate(blogPost?.created_at)}
                </p>
              </div>
              <h1 className="text-Semi-bold-Title-Large text-primary-10">
                {blogPost?.title}
              </h1>
              <div className="prose text-Regular-Body-Large text-neutral-40">
                {blogPost?.content?.split("\n").map((paragraph, index) => (
                  <p key={index} className="mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-[2rem] md:w-[40%]">
            <div className="flex w-full flex-col items-start gap-[1rem]">
              <div className="hidden w-full flex-col items-start gap-[1.5rem] rounded-[0.5rem] bg-secondary-90 p-[1.5rem] md:flex">
                <h2 className="text-xl text-neutral-10 md:text-Medium-Title-Large">
                  More Post
                </h2>
                <div className="flex w-full flex-col items-start gap-[1rem]">
                  {related?.slice(0, 3).map((post) => (
                    <Link
                      className="w-full"
                      key={post.id}
                      to={`/employee/singleblog/${post?.id}`}
                    >
                      <div className="flex w-full flex-col items-start gap-[1rem] rounded-[0.5rem] bg-primary-98 p-[1rem] md:flex-row">
                        <img
                          src={post?.image || "/images/Imageblogsmall.svg"}
                          className="h-auto w-full rounded-[0.5rem] md:h-[5rem] md:w-[5rem]"
                          alt={post?.title}
                        />
                        <div className="flex flex-col items-start gap-[0.5rem]">
                          <h3 className="text-lg text-primary-10 md:text-Semi-bold-Body-Large">
                            {post?.title}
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
            </div>
            <div className="flex w-full flex-col items-start gap-[1.5rem] rounded-[0.5rem] bg-white p-[1.5rem] shadow-md">
              <h3 className="flex items-center gap-[0.5rem] text-Semi-bold-Title-Large text-primary-10">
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
      ) : (
        <div className="flex h-64 w-full items-center justify-center text-primary-40">
          <Loading />
        </div>
      )}
    </div>
  );
};

export default EmployeeBlogID;
