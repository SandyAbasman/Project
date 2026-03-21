import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import Button from "../../../components/Button";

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
              <p className="flex items-center gap-2 rounded-[6.25rem] bg-primary-95 px-[0.625rem] py-2 text-Regular-Body-Medium text-primary-20">
                {post.tags[0]?.text || "Industry Trends"}
              </p>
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
              to={`/admin/singleblog/${post.id}`}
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

export default LowerBlog;
