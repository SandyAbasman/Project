import Layout from "./Layout";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import ArrowRight from "../../assets/ArrowRight.svg";
import { Link } from "react-router";

/* eslint-disable react/prop-types */
function DiscoverNewJobs({ jobs: userJobs }) {
  const settings = {
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };
  return (
    userJobs?.length >= 2 && (
      <Layout
        shellClassName="relative z-20 -mt-48 h-auto w-full border-[0.5px] border-primary-40 bg-primary-40 sm:-mt-56 md:-mt-72 lg:-mt-[22rem]"
        constrainContent={false}
        className="!px-0 items-center justify-center gap-[3rem] pb-[1.5rem] pt-[0.1rem] md:gap-[0rem]"
      >
        <div className="flex h-auto w-full flex-row justify-center py-[1rem]">
          <h1 className="text-center text-Semi-bold-Headline-Small font-semibold leading-[2rem] text-neutral-100">
            Discover New Jobs
          </h1>
        </div>
        <Slider
          className="w-full min-[2560px]:max-w-[1040px] min-[2560px]:mx-auto"
          {...settings}
        >
          {userJobs.map((job) => {
            return <Jobcard key={job.id} job={job} />;
          })}
        </Slider>
        <div className="flex h-auto w-full flex-row justify-center py-[0.5rem]">
          <Link to={"/login"}>
            <p className="flex cursor-pointer items-center justify-center gap-[0.5rem] text-center text-Semi-bold-Headline-Small font-semibold leading-[2rem] text-neutral-100 hover:underline">
              View More Jobs
              <span>
                <img
                  src={ArrowRight}
                  alt="arrow forward"
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </p>
          </Link>
        </div>
      </Layout>
    )
  );
}

const Jobcard = ({ job }) => {
  /**
   * Utility function to format a date string into a relative time string (e.g., "2 days ago").
   * @param {string} dateString - An ISO 8601 date string.
   * @returns {string} A relative time string.
   */
  const timeAgo = (dateString) => {
    // ... (timeAgo function remains the same)
    if (!dateString) return "Date unavailable";
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "Invalid date";
      const now = new Date();
      const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
      if (diffInSeconds < 0) return "In the future";
      if (diffInSeconds < 5) return "Just now";
      const intervals = [
        { label: "year", seconds: 31536000 },
        { label: "month", seconds: 2592000 },
        { label: "week", seconds: 604800 },
        { label: "day", seconds: 86400 },
        { label: "hour", seconds: 3600 },
        { label: "minute", seconds: 60 },
      ];
      for (const interval of intervals) {
        const count = Math.floor(diffInSeconds / interval.seconds);
        if (count >= 1)
          return `${count} ${interval.label}${count !== 1 ? "s" : ""} ago`;
      }
      return `${diffInSeconds} second${diffInSeconds !== 1 ? "s" : ""} ago`;
    } catch (error) {
      console.error("Error parsing date in timeAgo:", error);
      return "Date error";
    }
  };

  const shortTitle = job.title.split(" ").slice(0, 3).join(" ");
  return (
    <div className="item-center my-[0.5rem] flex h-[12rem] min-h-[12rem] w-[min(100%,90%)] max-w-full cursor-pointer flex-row justify-between gap-3 overflow-hidden rounded-[1rem] border-[0.5px] bg-white px-4 py-6 sm:px-[1.8rem] sm:py-8 md:py-[3rem]">
      <div className="flex h-full min-w-0 flex-1 flex-col items-start justify-between gap-2 sm:gap-[1rem]">
        <h2 className="break-words text-left text-Semi-bold-Title-Small text-primary-10">
          {shortTitle.toUpperCase()}
        </h2>
        <p className="break-words text-Regular-Body-Medium text-neutral-40">
          {job?.user?.company_name}
        </p>
        <p className="break-words text-Regular-Body-Medium capitalize text-neutral-40">
          {job.location} |{" "}
          {job.type === "part_time"
            ? "Part time"
            : job.type === "full_time"
              ? "Full time"
              : "Contract"}
        </p>
        <p className="text-Regular-Body-Medium text-neutral-40">
          {timeAgo(job?.created_at)}
        </p>
      </div>

      <div className="flex h-full shrink-0 flex-col justify-center pl-2 sm:w-[40%] sm:pl-0">
        <Link to={"/login"}>
          <p className="cursor-pointer text-right text-Semi-bold-Title-Medium text-primary-40 sm:text-nowrap">
            Apply Now
          </p>
        </Link>
      </div>
    </div>
  );
};

export default DiscoverNewJobs;
