import { useState } from "react";
import PageTitle from "../../components/PageTitle";
import Search from "../../components/Search";
import Upperlayout from "../../components/Upperlayout";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import Button from "../../components/Button";

const Blog = () => {
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit pb-[1rem]">
      <Upperlayout />
      <PageTitle
        tittle="Stay Ahead with Expert Insights"
        subTitle={`Explore our curated articles on hiring, managing construction projects, and industry updates tailored for you.`}
      />
      <Filter />
      <UpperBlog />
      <LowerBlog />
    </div>
  );
};

export default Blog;

const Filter = () => {
  return (
    <div className="flex h-auto w-full flex-row items-center justify-between gap-[3rem]">
      <Search placeholder={"Search article "} />
      <DropDown />
    </div>
  );
};

const DropDown = () => {
  const [selected, setSelected] = useState("All Categories");
  const [open, setOpen] = useState(false);

  const options = ["All Categories", "Latest", "Popular"];

  return (
    <div className="relative w-[30%]">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between border border-neutral-80 bg-white px-[1.5rem] py-[0.75rem] text-Medium-Body-Medium text-neutral-20"
      >
        {selected}
        <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
      </button>
      {open && (
        <ul className="absolute left-0 mt-2 w-full border border-neutral-80 bg-white text-Regular-Body-Medium shadow-lg">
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

const UpperBlog = () => {
  return (
    <div className="flex h-auto w-full flex-row content-center items-start gap-[1rem] self-stretch bg-inherit">
      <div className="flex h-auto w-[60%] flex-col items-start rounded-[1.5rem]">
        <img src="/images/blogImage.svg" className="rounded-t-[1.5rem]" />

        <div className="flex flex-col items-start gap-[1rem] bg-white p-[1.5rem]">
          {/* hiring tips and date */}
          <div className="flex items-center gap-[1.875rem]">
            <p className="flex w-[7rem] items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20">
              Hiring Tips
            </p>
            <p className="text-Regular-Body-Medium text-primary-10">
              Nov 15, 2024
            </p>
          </div>
          {/* 5 ways  */}
          <div className="flex flex-col items-start gap-[0.5rem] self-stretch">
            <h2 className="text-Semi-bold-Title-Large text-primary-10">
              5 Ways to Find the Best Construction Talent
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              Discover actionable strategies to identify and hire the right
              talent for your construction projects while saving time and
              resources.
            </p>

            <p className="flex gap-[0.5rem] text-Medium-Body-Large text-primary-40">
              Read More <ArrowRight className="h-[1.5rem] w-[1.5rem]" />
            </p>
          </div>
        </div>
      </div>

      {/* hot reads for employers */}
      <div className="flex h-auto w-[40%] flex-col items-start gap-[2rem]">
        <div className="flex flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white p-[1.5rem]">
          <h2 className="text-Semi-bold-Title-Large text-primary-10">
            Hot Reads for Employers
          </h2>

          <div className="flex flex-col items-start gap-[1rem] self-stretch">
            <div className="flex items-start gap-[1rem] self-stretch rounded-[0.5rem] bg-primary-98 p-[1rem]">
              <img
                src="/images/Imageblogsmall.svg"
                className="h-[5rem] w-[5rem] rounded-[0.5rem]"
              />
              <div className="flex flex-col items-start gap-[0.5rem]">
                <h3 className="text-Semi-bold-Body-Large text-primary-10">
                  5 Ways to Find the Best Construction Talent
                </h3>
                <p className="text-Regular-Body-Large text-neutral-40">
                  Nov 15, 2024
                </p>
              </div>
            </div>
            {/* second read */}
            <div className="flex items-start gap-[1rem] self-stretch rounded-[0.5rem] bg-primary-98 p-[1rem]">
              <img
                src="/images/Imageblogsmall.svg"
                className="h-[5rem] w-[5rem] rounded-[0.5rem]"
              />
              <div className="flex flex-col items-start gap-[0.5rem]">
                <h3 className="text-Semi-bold-Body-Large text-primary-10">
                  5 Ways to Find the Best Construction Talent
                </h3>
                <p className="text-Regular-Body-Large text-neutral-40">
                  Nov 15, 2024
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* stay updated */}
        <div className="flex flex-col items-start gap-[1.5rem] self-stretch rounded-[1.5rem] bg-white p-[1.5rem]">
          <h3 className="flex items-center gap-[0.5rem] text-Semi-bold-Title-Large text-primary-10">
            <Mail className="h-[1.5rem] w-[1.5rem]" /> Stay Updated!
          </h3>
          <div className="flex h-auto w-full flex-col gap-[1rem]">
            <p className="text-Regular-Body-Large text-neutral-40">
              Get the latest hiring insights and trends directly to your inbox.
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex h-[2.9375rem] w-full flex-col content-center items-start gap-[0.5rem] self-stretch border border-neutral-80 px-[1rem] py-[0.8125rem] outline-none"
            />
            <Button className={"w-full"}>Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const LowerBlog = () => {
  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] self-stretch">
      <div className="flex items-start self-stretch rounded-[1.5rem] bg-white p-[1.5rem]">
        <img src="/images/industryTrends.svg" className="rounded-[1.5rem]" />
        <div className="flex flex-col items-start gap-[1rem] px-[1.5rem]">
          <div className="flex h-auto w-full items-center justify-between">
            <p className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20">
              Industry Trends
            </p>
            <p className="text-Regular-Body-Medium text-primary-10">
              Nov 15, 2024
            </p>
          </div>
          <div className="flex flex-col items-start gap-[0.5rem] self-stretch">
            <h2 className="text-Semi-bold-Title-Large text-primary-10">
              The Top Skills Employers Look for in Construction Workers
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              Learn which skills are most in-demand in the construction
              industry, and how to evaluate them during the hiring process.
            </p>

            <p className="flex gap-[0.5rem] text-Medium-Body-Large text-primary-40">
              Read More <ArrowRight className="h-[1.5rem] w-[1.5rem]" />
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-start self-stretch rounded-[1.5rem] bg-white p-[1.5rem]">
        <img src="/images/industryTrends.svg" className="rounded-[1.5rem]" />
        <div className="flex flex-col items-start gap-[1rem] px-[1.5rem]">
          <div className="flex h-auto w-full items-center justify-between">
            <p className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20">
              Industry Trends
            </p>
            <p className="text-Regular-Body-Medium text-primary-10">
              Nov 15, 2024
            </p>
          </div>
          <div className="flex flex-col items-start gap-[0.5rem] self-stretch">
            <h2 className="text-Semi-bold-Title-Large text-primary-10">
              The Top Skills Employers Look for in Construction Workers
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              Learn which skills are most in-demand in the construction
              industry, and how to evaluate them during the hiring process.
            </p>

            <p className="flex gap-[0.5rem] text-Medium-Body-Large text-primary-40">
              Read More <ArrowRight className="h-[1.5rem] w-[1.5rem]" />
            </p>
          </div>
        </div>
      </div>

      <div className="flex h-auto w-full justify-end">
        <Button className="flex w-[16.8125rem] border border-primary-40 bg-white text-center text-primary-40">
          Load More
        </Button>
      </div>
    </div>
  );
};
