import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router";
import Button from "../../../components/Button";
import { useBlogSubscribeMutation } from "../../../redux/authSlice";
import { toast } from "react-toastify";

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
              <p className="flex w-full items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20 md:w-[7rem]">
                {mainPost?.tags[0]?.text || "Hiring Tips"}
              </p>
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
                to={`/admin/singleblog/${mainPost.id}`}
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
                to={`/admin/singleblog/${post.id}`}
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

export default UpperBlog;
