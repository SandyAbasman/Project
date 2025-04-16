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
    <Layout className="flex flex-col gap-[1rem] lg:gap-[6.44rem] lg:py-[3rem]">
      <div className="h-auto w-full pb-[3rem]">
        <Title
          title1="Insights and"
          title2="Updates"
          subTitle="Stay informed with the latest career advice, industry trends, and professional insights."
        />
      </div>

      <div className="flex h-auto w-full flex-col items-center justify-start gap-[2.29375rem] lg:flex-row lg:items-start lg:justify-between lg:gap-[2rem]">
        {blogPosts.slice(0, 3).map((post) => (
          <InsightsCard key={post.id} post={post} />
        ))}
      </div>

      <div className="flex h-auto w-full flex-row items-start justify-end lg:hidden lg:justify-center">
        <Link to={"/login"}>
          <Button className="h-auto shrink-0 border border-primary-40 bg-white px-[1.5rem] py-[0.75rem] text-primary-40 lg:w-[22.25rem] lg:items-center lg:justify-center lg:border-none lg:bg-primary-40 lg:text-white">
            See More
          </Button>
        </Link>
      </div>
      <div className="hidden h-auto w-full flex-col items-center justify-start gap-[1.5rem] lg:flex">
        <Link to={"/login"}>
          <Button className="h-auto w-[22.25rem] px-[1.5rem] py-[0.75rem]">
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
    <div className="flex w-full cursor-pointer flex-col items-start justify-start rounded-[1.5rem] bg-white transition-all duration-700 [box-shadow:0px_4px_8px_0px_rgba(179,_179,_179,_0.40)] hover:shadow-2xl hover:shadow-primary-0/20 md:h-[35rem] lg:w-[26rem]">
      <div className="h-auto w-full">
        <img
          className="h-[17.75rem] w-full object-cover"
          src={post.image || insightCardPhoto}
          alt="insight visual"
          onError={(e) => {
            e.target.src = insightCardPhoto;
          }}
        />
      </div>

      <div className="p-[1rem] lg:p-[1.5rem]">
        <div className="flex flex-col gap-[1rem] self-stretch">
          <p className="text-Regular-Body-Medium text-neutral-40 lg:text-Regular-Body-Large">
            {formatDate(post.created_at)}
          </p>
          <h2 className="text-Medium-Title-Medium text-primary-10 lg:text-Medium-Title-Large">
            {post.title}
          </h2>
          <p className="text-Regular-Body-Medium text-neutral-40 lg:text-Regular-Body-Large">
            {post.content.substring(0, 150)}...
          </p>
        </div>
        <div className="flex cursor-pointer flex-row items-center justify-end gap-[0.62rem] px-[1.5rem] py-[0.75rem] hover:opacity-50">
          <Link to={"/login"}>
            <p className="text-Medium-Body-Large text-primary-40">Read More</p>
          </Link>
          <img src={ArrowRightIcon} alt="arrow icon" />
        </div>
      </div>
    </div>
  );
};
