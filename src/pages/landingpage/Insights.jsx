import Button from "../../components/Button";
import Layout from "./Layout";
import Title from "./Title";
import insightCardPhoto from "../../assets/insightCardPhoto.png";
import ArrowRightIcon from "../../assets/ArrowRightIcon.svg";

const InsightsCard = () => (
  <div className="flex w-full cursor-pointer flex-col items-start justify-start rounded-[1.5rem] bg-white transition-all duration-700 [box-shadow:0px_4px_8px_0px_rgba(179,_179,_179,_0.40)] hover:shadow-2xl hover:shadow-primary-0/20 lg:w-[26rem]">
    <div className="h-auto w-full">
      <img
        className="h-fit w-full"
        src={insightCardPhoto}
        alt="insight Photo"
      />
    </div>

    <div className="p-[1rem] lg:p-[1.5rem]">
      <div className="flex flex-col gap-[1rem] self-stretch">
        <p className="text-Regular-Body-Medium text-neutral-40 lg:text-Regular-Body-Large">
          Mar 15,2024 • <span>5 min read</span>
        </p>
        <h2 className="text-Medium-Title-Medium text-primary-10 lg:text-Medium-Title-Large">
          Top 10 Skills Employers Look For in 2024
        </h2>
        <p className="text-Regular-Body-Medium text-neutral-40 lg:text-Regular-Body-Large">
          Stay ahead of the curve with the most in-demand skills for the coming
          year. From artificial intelligence to soft skills, discover what
        </p>
      </div>
      <div className="flex cursor-pointer flex-row items-center justify-end gap-[0.62rem] px-[1.5rem] py-[0.75rem] hover:opacity-50">
        <p className="text-Medium-Body-Large text-primary-40">Read More</p>
        <span>
          <img src={ArrowRightIcon} alt="arrow" />
        </span>
      </div>
    </div>
  </div>
);

const Insights = () => {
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
        <InsightsCard />
        <InsightsCard />
        <InsightsCard />
      </div>

      <div className="flex h-auto w-full flex-row items-start justify-end lg:hidden lg:justify-center">
        <Button className="h-auto shrink-0 border border-primary-40 bg-white px-[1.5rem] py-[0.75rem] text-primary-40 lg:w-[22.25rem] lg:items-center lg:justify-center lg:border-none lg:bg-primary-40 lg:text-white">
          See More
        </Button>
      </div>
      <div className="hidden h-auto w-full flex-col items-center justify-start gap-[1.5rem] lg:flex">
        <Button className="h-auto w-[22.25rem] px-[1.5rem] py-[0.75rem]">
          Explore All Blog Posts
        </Button>
      </div>
    </Layout>
  );
};

export default Insights;
