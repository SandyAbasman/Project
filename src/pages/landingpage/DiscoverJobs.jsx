import Layout from "./Layout";
import Title from "./Title";
import suitCase2icon from "../../assets/Suitcase2icon.svg";
import dotIcon from "../../assets/dotIcon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import cock2icon from "../../assets/Clock2icon.svg";
import Button from "../../components/Button";
import { useGetLandingPageJobsMutation } from "../../redux/authSlice";
import { useEffect } from "react";
import { Link } from "react-router";

const DiscoverJobs = () => {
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

  return (
    userJobs && (
      <Layout
        shellClassName="lg:mt-16"
        className="my-[3rem] flex flex-col items-center justify-start gap-[2.25rem] lg:my-0 lg:gap-[3rem] lg:py-16"
      >
        <Title
          title1="Discover Top"
          title2="Opportunities"
          subTitle="Explore jobs that match your skills and passion"
        />
        <div className="flex h-auto w-full flex-col items-center justify-start gap-[1.5rem] lg:gap-[1.5rem]">
          {userJobs?.slice(0, 2).map((job) => (
            <JobCard key={job.id} job={job} />
          ))}

          <Link
            to={"/login"}
            className="flex h-auto w-full flex-row items-start justify-end lg:justify-center"
          >
            <Button
              variant="outline"
              className="h-auto w-full shrink-0 px-[1.5rem] py-[0.75rem] max-lg:hover:!bg-primary-40 max-lg:hover:!text-white lg:w-[22.25rem] lg:justify-center lg:!border-transparent lg:!bg-primary-40 lg:!text-OnPrimaryColor lg:hover:!bg-primary-50 lg:hover:!text-OnPrimaryColor"
            >
              See More
            </Button>
          </Link>
        </div>
      </Layout>
    )
  );
};

const JobCard = ({ job }) => {
  const formatJobType = (type) => {
    if (!type) return "";
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // const formatSalary = (min, max) => {
  //   const salary = salary?.toLocaleString() || "---";
  // };

  const timeAgo = (dateString) => {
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
        if (count >= 1) {
          return `${count} ${interval.label}${count !== 1 ? "s" : ""} ago`;
        }
      }
      return `${diffInSeconds} second${diffInSeconds !== 1 ? "s" : ""} ago`;
    } catch (error) {
      console.error("Error parsing date in timeAgo:", error);
      return "Date error";
    }
  };

  // Helper function to return first 3 sentences of job.description
  const getShortDescription = (text) => {
    if (!text) return "No description provided";
    // Split description based on period and a space to get sentences.
    const sentences = text.split(". ");
    if (sentences.length <= 3) return text;
    return sentences.slice(0, 3).join(". ") + " ........";
  };

  return (
    <div className="flex h-auto w-full flex-col items-center justify-center gap-[1.5rem] self-stretch rounded-[1.5rem] border border-secondary-60 bg-secondary-98 p-[1.5rem] lg:gap-[1.5rem]">
      <div className="flex h-auto w-full flex-col-reverse items-center justify-start gap-[1rem] lg:flex-row lg:items-start lg:justify-between">
        <div className="flex w-full flex-col gap-[0.25rem]">
          <h2 className="text-Semi-bold-Title-Medium text-primary-10 lg:text-Semi-bold-Title-Large">
            {job?.title || "Job Title"}
          </h2>
          <div className="flex flex-row items-center justify-start gap-[0.5rem]">
            {job?.user?.company_name && (
              <div className="flex flex-row gap-[0.1rem] text-Regular-Body-Medium lg:text-Regular-Body-Large">
                <img
                  src={suitCase2icon}
                  alt="company icon"
                  loading="lazy"
                  decoding="async"
                />
                <p className="text-neutral-40">{job?.user?.company_name}</p>
              </div>
            )}
          </div>
          <div className="flex flex-row items-center justify-start gap-[0.5rem]">
            <div className="flex flex-row text-[1rem] font-normal leading-[1.75rem]">
              <img
                src={mapPinicon}
                alt="location icon"
                loading="lazy"
                decoding="async"
              />
              <p className="capitalize text-neutral-30">
                {job?.location || "Location not specified"}
              </p>
            </div>
            <img
              src={dotIcon}
              alt="separator dot"
              loading="lazy"
              decoding="async"
            />
            <span className="flex flex-row items-center justify-start gap-[0.1rem]">
              <img
                src={cock2icon}
                alt="job type icon"
                loading="lazy"
                decoding="async"
              />
              <p className="text-neutral-30">
                {formatJobType(job?.type) || "Employment Type"}
              </p>
            </span>
          </div>
        </div>

        <div className="flex h-auto w-full flex-row items-start justify-end lg:w-1/2 lg:flex-col lg:items-end lg:justify-start">
          <p className="text-Regular-Body-Small text-neutral-40 lg:text-Regular-Body-Large">
            {timeAgo(job?.created_at)}
          </p>
        </div>
      </div>

      <div className="flex h-auto w-full flex-shrink-0 items-center justify-between gap-[1rem] lg:gap-0">
        <h2 className="w-[90%] text-Semi-bold-Title-Medium text-primary-10 lg:w-full lg:text-Semi-bold-Title-Large">
          Description:
          <p className="w-full text-Regular-Body-Medium text-neutral-40 lg:w-4/5 lg:text-Regular-Body-Large">
            {getShortDescription(job?.description)}
          </p>
        </h2>
      </div>

      <div className="flex h-auto w-full flex-col gap-[1rem] md:justify-between lg:flex-row lg:items-start lg:gap-0">
        <div className="flex flex-col gap-[0.25rem]">
          <div className="flex flex-col gap-[0.5rem] lg:flex-row lg:items-center lg:justify-start">
            <div className="flex flex-row gap-[0.1rem] text-Semi-bold-Body-Medium text-primary-10 lg:text-Semi-bold-Body-Large">
              <p className="">₦{job.salary.toLocaleString() || "---"}</p>
            </div>
            <img
              className="hidden md:block"
              src={dotIcon}
              alt="separator dot"
              loading="lazy"
              decoding="async"
            />
            <span className="flex flex-row items-center justify-start gap-[0.1rem]">
              <p className="text-Regular-Body-Medium lg:text-Regular-Body-Large">
                {job?.applicants_count ?? 0} applicants
              </p>
            </span>
          </div>
        </div>

        <Link
          to={"/login"}
          className="flex h-auto w-full flex-col justify-start lg:w-1/2 lg:items-end"
        >
          <Button className="lg:w-[30%]">Apply Now</Button>
        </Link>
      </div>
    </div>
  );
};

export default DiscoverJobs;
