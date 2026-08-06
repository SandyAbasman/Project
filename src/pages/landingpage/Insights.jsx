import Button from "../../components/Button";
import Layout from "./Layout";
import Title from "./Title";
import insightCardPhoto from "../../assets/insightCardPhoto.png";
import ArrowRightIcon from "../../assets/ArrowRightIcon.svg";
import { useGetBlogMutation } from "../../redux/profileSlice";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const Insights = () => {
  const [getBlog] = useGetBlogMutation();
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        const res = await getBlog(0).unwrap();
        setBlogPosts(res);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      }
    };
    fetchBlogPosts();
  }, [getBlog]);

  // Don't render component if there are fewer than 3 blog posts
  if (blogPosts.length < 3) return null;

  return (
    <Layout
      shellClassName="lg:mt-16"
      className="flex flex-col gap-6 py-6 sm:gap-8 md:gap-10 lg:gap-16 lg:py-16"
    >
      <div className="h-auto w-full pb-4 sm:pb-6 md:pb-8 lg:pb-0">
        <Title
          title1="Insights and"
          title2="Updates"
          subTitle="Stay informed with the latest career advice, industry trends, and professional insights."
        />
      </div>

      <div className="grid w-full grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
        {blogPosts.slice(0, 3).map((post) => (
          <InsightsCard key={post.id} post={post} />
        ))}
      </div>

      <div className="flex w-full justify-center md:hidden">
        <Link to={"/login"} className="w-full max-w-md sm:w-auto">
          <Button
            variant="outline"
            className="h-auto w-full px-[1.5rem] py-[0.75rem] sm:w-auto hover:!bg-primary-40 hover:!text-white"
          >
            See More
          </Button>
        </Link>
      </div>
      <div className="hidden w-full flex-col items-center gap-4 md:flex">
        <Link to={"/login"}>
          <Button className="h-auto w-full max-w-xs px-[1.5rem] py-[0.75rem] sm:w-[22.25rem] sm:max-w-none">
            Explore All Blog Posts
          </Button>
        </Link>
      </div>
    </Layout>
  );
};

export default Insights;

const InsightsCard = ({ post }) => {
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="flex h-full min-h-0 w-full cursor-pointer flex-col items-start justify-start rounded-[1.5rem] bg-white transition-all duration-700 [box-shadow:0px_4px_8px_0px_rgba(179,_179,_179,_0.40)] hover:shadow-2xl hover:shadow-primary-0/20">
      <div className="h-auto w-full shrink-0">
        <img
          className="h-[12.5rem] w-full object-cover sm:h-[14rem] md:h-[15rem] lg:h-[17.75rem]"
          src={post.image || insightCardPhoto}
          alt="insight visual"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.target.src = insightCardPhoto;
          }}
        />
      </div>

      <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col p-4 sm:p-5 lg:p-[1.5rem]">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3 self-stretch sm:gap-4">
          <p className="text-Regular-Body-Small text-neutral-40 sm:text-Regular-Body-Medium lg:text-Regular-Body-Large">
            {formatDate(post.created_at)}
          </p>
          <h2 className="line-clamp-2 text-Medium-Title-Small text-primary-10 sm:text-Medium-Title-Medium lg:text-Medium-Title-Large">
            {post.title}
          </h2>
          <p className="line-clamp-4 text-Regular-Body-Small text-neutral-40 sm:line-clamp-5 sm:text-Regular-Body-Medium lg:line-clamp-none lg:text-Regular-Body-Large">
            {post.content.substring(0, 150)}...
          </p>
        </div>
        <div className="mt-3 flex w-full min-w-0 cursor-pointer flex-row items-center justify-end gap-[0.62rem] pt-2 hover:opacity-50 sm:mt-4 sm:px-0 sm:py-0">
          <Link to={"/login"}>
            <p className="text-Medium-Body-Large text-primary-40">Read More</p>
          </Link>
          <img
            src={ArrowRightIcon}
            alt="arrow icon"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
};
