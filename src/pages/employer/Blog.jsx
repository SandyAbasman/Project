import { useState } from "react";

import Search from "../../components/Search";
import Upperlayout from "../../components/Upperlayout";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import Button from "../../components/Button";

const Blog = () => {
  return (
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
      <UpperBlog />
      <LowerBlog />
    </div>
  );
};

export default Blog;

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

const UpperBlog = () => {
  return (
    <div className="flex h-auto w-full flex-col gap-[1rem] self-stretch bg-inherit md:flex-row">
      {/* Main blog post */}
      <div className="flex w-full flex-col items-start rounded-[1.5rem] md:w-[60%]">
        <img
          src="/images/blogImage.svg"
          className="w-full rounded-t-[1.5rem] object-cover"
          alt="Blog main image"
        />

        <div className="flex flex-col items-start gap-[1rem] bg-white p-[1.5rem]">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-[1.875rem]">
            <p className="flex w-full items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20 md:w-[7rem]">
              Hiring Tips
            </p>
            <p className="text-Regular-Body-Medium text-primary-10">
              Nov 15, 2024
            </p>
          </div>
          <div className="flex flex-col items-start gap-[0.5rem] self-stretch">
            <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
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

      {/* Sidebar content */}
      <div className="flex w-full flex-col items-start gap-[2rem] md:w-[40%]">
        <div className="hidden flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white p-[1.5rem] md:flex">
          <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
            Hot Reads for Employers
          </h2>

          <div className="flex w-full flex-col items-start gap-[1rem]">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="flex w-full flex-col items-start gap-[1rem] rounded-[0.5rem] bg-primary-98 p-[1rem] md:flex-row"
              >
                <img
                  src="/images/Imageblogsmall.svg"
                  className="h-auto w-full rounded-[0.5rem] md:h-[5rem] md:w-[5rem]"
                  alt={`Blog post ${item}`}
                />
                <div className="flex flex-col items-start gap-[0.5rem]">
                  <h3 className="text-lg text-primary-10 md:text-Semi-bold-Body-Large">
                    5 Ways to Find the Best Construction Talent
                  </h3>
                  <p className="text-Regular-Body-Large text-neutral-40">
                    Nov 15, 2024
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

const LowerBlog = () => {
  return (
    <div className="flex w-full flex-col items-start gap-[1.5rem]">
      {[1, 2].map((item) => (
        <div
          key={item}
          className="flex w-full flex-col items-start rounded-[1.5rem] bg-white p-[1.5rem] md:flex-row"
        >
          <img
            src="/images/industryTrends.svg"
            className="w-full rounded-[1.5rem] md:w-auto"
            alt={`Industry trends ${item}`}
          />
          <div className="mt-4 flex flex-col items-start gap-[1rem] px-0 md:mt-0 md:px-[1.5rem]">
            <div className="flex w-full flex-col items-start justify-between md:flex-row md:items-center">
              <p className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20">
                Industry Trends
              </p>
              <p className="mt-2 text-Regular-Body-Medium text-primary-10 md:mt-0">
                Nov 15, 2024
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-[0.5rem]">
              <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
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
      ))}

      <div className="flex w-full justify-center md:justify-end">
        <Button className="flex w-full border border-primary-40 bg-white text-center text-primary-40 md:w-[16.8125rem]">
          Load More
        </Button>
      </div>
    </div>
  );
};
