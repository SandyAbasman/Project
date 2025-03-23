import { useState } from "react";
import PageTitle from "../../components/PageTitle";
import Search from "../../components/Search";
import Upperlayout from "../../components/Upperlayout";
import { ArrowRight, ChevronDown } from "lucide-react";

const Blog = () => {
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />
      <PageTitle
        tittle="Stay Ahead with Expert Insights"
        subTitle={`Explore our curated articles on hiring, managing construction projects, and industry updates tailored for you.`}
      />
      <Filter />
      <UpperBlog />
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
        <img
          src="/images/blogImage.svg"
          className="h-[27.75rem] rounded-t-[1.5rem]"
        />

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
      <div className="flex h-auto w-[40%] flex-col items-start gap-[3rem]">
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
        <div></div>
      </div>
    </div>
  );
};
