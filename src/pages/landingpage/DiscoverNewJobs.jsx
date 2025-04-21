import Layout from "./Layout";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import ArrowRight from "../../assets/ArrowRight.svg";
import { useEffect } from "react";
import { useGetLandingPageJobsMutation } from "../../redux/authSlice";
import { Link } from "react-router";

// Todo
// remove arrow from carosel

function DiscoverNewJobs() {
  const [getJobsData, { data: userJobs }] = useGetLandingPageJobsMutation();

  useEffect(() => {
    const getUserJobs = async () => {
      try {
        await getJobsData(0).unwrap();
      } catch (error) {
        console.log(error);
      }
    };
    getUserJobs();
  }, [getJobsData]);

  // console.log(userJobs);

  const settings = {
    // dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
  };
  return (
    userJobs && (
      <Layout
        // Dynamically apply the background class based on current slide
        //
        className="hidden h-auto w-full items-center justify-center gap-[3rem] border-[0.5px] border-primary-40 bg-primary-40 pb-[1.5rem] pt-[0.1rem] lg:mb-[9rem] lg:block lg:gap-[0rem] lg:px-[0]"
      >
        <div className="flex h-auto w-full flex-row justify-center py-[1rem]">
          <h1 className="text-center text-Semi-bold-Headline-Small font-semibold leading-[2rem] text-neutral-100">
            Discover New Jobs
          </h1>
        </div>
        <Slider className="w-full" {...settings}>
          {userJobs.map((job) => {
            return <Jobcard key={job.id} job={job} />;
          })}
        </Slider>
        <div className="flex h-auto w-full flex-row justify-center py-[0.5rem]">
          <Link to={"/login"}>
            <p className="flex cursor-pointer items-center justify-center gap-[0.5rem] text-center text-Semi-bold-Headline-Small font-semibold leading-[2rem] text-neutral-100 hover:underline">
              View More Jobs
              <span>
                <img src={ArrowRight} alt="arrow forward" />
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
    <div className="item-center my-[0.5rem] flex h-[12rem] w-[90%] cursor-pointer flex-row justify-between gap-[1rem] rounded-[1rem] border-[0.5px] bg-white px-[1.8rem] py-[3rem]">
      <div className="flex h-auto w-[80%] flex-col items-start justify-start gap-[1rem]">
        <h2 className="text-nowrap text-Semi-bold-Title-Medium text-primary-10">
          {shortTitle.toUpperCase()}
        </h2>
        <p className="text-nowrap text-Regular-Body-Medium text-neutral-40">
          {job?.user?.company_name}
        </p>
        <p className="text-nowrap text-Regular-Body-Medium text-neutral-40">
          {job.location} |{" "}
          {job.type === "part_time"
            ? "Part time"
            : job.type === "full_time"
              ? "Full time"
              : "Contract"}
        </p>
        <p className="text-nowrap text-Regular-Body-Medium text-neutral-40">
          {timeAgo(job?.created_at)}
        </p>
      </div>

      <div className="items-right flex h-auto w-[40%] flex-col justify-center">
        <Link to={"/login"}>
          <p className="cursor-pointer text-nowrap text-right text-Semi-bold-Title-Medium text-primary-40">
            Apply Now
          </p>
        </Link>
      </div>
    </div>
  );
};

export default DiscoverNewJobs;
