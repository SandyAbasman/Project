import Layout from "./Layout";
import Title from "./Title";
import starIcon from "../../assets/starIcon.svg";
import suitCase2icon from "../../assets/Suitcase2icon.svg";
import dotIcon from "../../assets/dotIcon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import cock2icon from "../../assets/Clock2icon.svg";
import Button from "../../components/Button";

const JobCard = () => (
  <div className="flex h-auto w-full flex-col items-center justify-center gap-[1.5rem] self-stretch rounded-[1.5rem] border border-secondary-60 bg-secondary-98 p-[1.5rem] lg:gap-[1.5rem]">
    <div className="flex h-auto w-full flex-col-reverse items-center justify-start gap-[1rem] lg:flex-row lg:items-start lg:justify-between">
      <div className="flex w-full flex-col gap-[0.25rem]">
        <h2 className="text-Semi-bold-Title-Medium text-primary-10 lg:text-Semi-bold-Title-Large">
          Senior Structural Engineer
        </h2>

        <div className="flex flex-row items-center justify-start gap-[0.5rem]">
          <div className="flex flex-row gap-[0.1rem] text-Regular-Body-Medium lg:text-Regular-Body-Large">
            <img src={suitCase2icon} alt="star icon" />
            <p className="text-neutral-40">Zenith Constructions Ltd</p>
          </div>
          <img src={dotIcon} alt="dot icon" />
          <span className="flex flex-row items-center justify-start gap-[0.1rem]">
            <img src={starIcon} alt="star icon" />
            <p className="text-neutral-40">4.8</p>
          </span>
        </div>
        <div className="flex flex-row items-center justify-start gap-[0.5rem]">
          <div className="flex flex-row text-[1rem] font-normal leading-[1.75rem]">
            <img src={mapPinicon} alt="map icon" />
            <p className="text-neutral-30">Lagos,Nigeria</p>
          </div>
          <img src={dotIcon} alt="dot icon" />
          <span className="flex flex-row items-center justify-start gap-[0.1rem]">
            <img src={cock2icon} alt="clock icon" />
            <p className="text-neutral-30">Full-time</p>
          </span>
        </div>
      </div>

      <div className="flex h-auto w-full flex-row items-start justify-end lg:w-1/2 lg:flex-col lg:items-end lg:justify-start">
        <p className="text-Regular-Body-Small text-neutral-40 lg:text-Regular-Body-Large">
          Posted 2 days ago
        </p>
      </div>
    </div>

    <div className="flex h-auto w-full flex-shrink-0 items-center justify-between gap-[1rem] lg:gap-0">
      <h2 className="w-[90%] text-Semi-bold-Title-Medium text-primary-10 lg:w-full lg:text-Semi-bold-Title-Large">
        Description:
        <p className="w-full text-Regular-Body-Medium text-neutral-40 lg:w-4/5 lg:text-Regular-Body-Large">
          {`We are seeking a skilled Structural Engineer with 5+ years of
          experience. Must have expertise in AutoCAD and project management.
          Bachelor's degree required.`}
        </p>
      </h2>
    </div>

    <div className="flex h-auto w-full flex-col gap-[1rem] md:justify-between lg:flex-row lg:items-start lg:gap-0">
      <div className="flex flex-col gap-[0.25rem]">
        <div className="flex flex-col gap-[0.5rem] lg:flex-row lg:items-center lg:justify-start">
          <div className="flex flex-row gap-[0.1rem] text-Semi-bold-Body-Medium text-primary-10 lg:text-Semi-bold-Body-Large">
            <p className="">
              N250,000 - N300,000 <span className="font-normal">/month</span>
            </p>
          </div>

          <img className="hidden lg:block" src={dotIcon} alt="dot icon" />
          <span className="flex flex-row items-center justify-start gap-[0.1rem]">
            <p className="text-Regular-Body-Medium lg:text-Regular-Body-Large">
              32 People Applied
            </p>
          </span>
        </div>
      </div>

      <div className="flex h-auto w-full flex-col justify-start lg:w-1/2 lg:items-end">
        <Button className="lg:w-[30%]">Apply Now</Button>
      </div>
    </div>
  </div>
);

const DiscoverJobs = () => {
  return (
    <Layout className="my-[3rem] flex flex-col items-center justify-start gap-[2.25rem] lg:my-[0rem] lg:gap-[3rem] lg:py-[3rem]">
      <Title
        title1="Discover Top"
        title2="Opportunities"
        subTitle="Explore jobs that match your skills and passon"
      />
      <div className="flex h-auto w-full flex-col items-center justify-start gap-[1.5rem] lg:gap-[1.5rem]">
        <JobCard />
        <JobCard />
        <div className="flex h-auto w-full flex-row items-start justify-end lg:justify-center">
          <Button className="h-auto shrink-0 border border-primary-40 bg-white px-[1.5rem] py-[0.75rem] text-primary-40 lg:w-[22.25rem] lg:items-center lg:justify-center lg:border-none lg:bg-primary-40 lg:text-white">
            See More
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default DiscoverJobs;
