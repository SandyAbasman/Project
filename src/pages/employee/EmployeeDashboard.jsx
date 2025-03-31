import { useGetDashboardDataQuery } from "../../redux/profileSlice";
import Loading from "../../components/Loading";
import Button from "../../components/Button";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import JobDetails from "./JobDetails";
import { useState } from "react";

// Mock data
const mockJobs = [
  {
    title: "Senior Constructions Manager",
    company: "Zenith Corporations Ltd",
    location: "Lagos, Nigeria",
    match: 95,
    posted: "2 days ago",
  },
  {
    title: "Project Engineer",
    company: "Skyline Builders",
    location: "Abuja, Nigeria",
    match: 88,
    posted: "5 days ago",
  },
];

const mockInterviews = [
  {
    title: "Senior Constructions Manager",
    company: "Zenith Corporations Ltd",
    date: "November 26th, 2024",
    time: "2:00PM WAT",
    type: "Virtual Interview",
  },
  {
    title: "Site Supervisor",
    company: "Urban Development Inc",
    date: "December 1st, 2024",
    time: "10:00AM WAT",
    type: "In-person Interview",
  },
];

export default function EmployeeDashboard() {
  const { data: dashboardData, isLoading } = useGetDashboardDataQuery();
  const [isOverlay, setIsOverlay] = useState(false);

  return (
    <div className="flex h-full w-full flex-col items-stretch gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />

      {!isOverlay ? (
        <div>
          {isLoading ? (
            <div className="flex h-screen w-full items-center justify-center">
              <Loading />
            </div>
          ) : (
            <div className="flex w-full flex-col gap-[1.5rem]">
              {/* Dashboard Cards */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <DashboardCard
                  bg="bg-[#DDE7C7]"
                  title="Applied Jobs"
                  number={dashboardData?.applicants || 24}
                  percent={dashboardData?.applicants_change || "+12.5%"}
                  icon="/images/dashboardsuitcase.svg"
                  numberColor="text-[#466804]"
                  percentColor="text-[#007128]"
                />
                <DashboardCard
                  bg="bg-[#D7E6E6]"
                  title="Profile Views"
                  number={dashboardData?.profile_views || 150}
                  percent={dashboardData?.profile_views_change || "+20%"}
                  icon="/images/eyeIcon.svg"
                  numberColor="text-[#3B6768]"
                  percentColor="text-[#007128]"
                />
                <DashboardCard
                  bg="bg-[#FFD8B9]"
                  title="Shortlisted"
                  number={dashboardData?.shortlisted || 8}
                  percent={dashboardData?.shortlisted_change || "+5%"}
                  icon="/images/dashboardStar.svg"
                  numberColor="text-[#CA5200]"
                  percentColor="text-[#007128]"
                />
                <DashboardCard
                  bg="bg-[#C6ECCF]"
                  title="Shortlisted"
                  number={dashboardData?.shortlisted || 8}
                  percent={dashboardData?.shortlisted_change || "+5%"}
                  icon="/images/chatdashboard.png"
                  numberColor="text-[#008C3C]"
                  percentColor="text-[#E52A25]"
                />
              </div>

              {/* Job Matches */}
              <div className="flex flex-col gap-[0.5rem]">
                <h2 className="text-Semi-bold-Title-Medium text-secondary-10">
                  Top Job Matches
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {mockJobs.map((job, index) => (
                    <JobCard key={index} {...job} setIsOverlay={setIsOverlay} />
                  ))}
                </div>
              </div>

              {/* Upcoming Interviews */}
              <div className="flex flex-col gap-[0.5rem]">
                <h2 className="text-Semi-bold-Title-Medium text-secondary-10">
                  Upcoming Interviews
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {mockInterviews.map((interview, index) => (
                    <InterviewCard key={index} {...interview} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <JobDetails setIsOverlay={setIsOverlay} />
      )}
    </div>
  );
}

const DashboardCard = ({
  bg,
  title,
  number,
  percent,
  icon,
  numberColor,
  percentColor,
}) => (
  <div
    className={`flex min-h-[8.625rem] w-full flex-row items-center justify-between rounded-[0.5rem] p-[1rem] ${bg}`}
  >
    <div className="flex w-2/3 flex-col gap-[0.625rem]">
      <p className="text-Medium-Body-Medium text-primary-10">{title}</p>
      <p className={`${numberColor} text-[1.5rem] font-bold leading-normal`}>
        {number}
      </p>
      <p className="text-[0.675rem] font-normal leading-normal text-[#474545]">
        <span className={`${percentColor}`}>{percent} </span> vs last month
      </p>
    </div>
    <img src={icon} alt={`${title} icon`} className="h-12 w-12" />
  </div>
);

const JobCard = ({ title, company, location, match, posted, setIsOverlay }) => {
  return (
    <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.5rem] rounded-[0.5rem] bg-secondary-40 px-[1rem] py-[1rem] md:h-[14.1875rem] md:gap-[1rem] md:px-[1.5rem]">
      <div className="flex w-full flex-row items-center justify-between gap-[0.5rem]">
        <div className="flex w-1/2 flex-col gap-[0.5rem] md:w-auto">
          <h3 className="text-nowrap text-Medium-Title-Small text-white md:text-Medium-Title-Medium">
            {title}
          </h3>
          <p className="text-nowrap text-Regular-Body-Medium text-neutral-80 md:text-Regular-Body-Large">
            {company}
          </p>
        </div>
        <p className="flex h-[1.75rem] w-[5.4375rem] items-center justify-center text-nowrap rounded-[6.25rem] bg-secondary-95 p-[0.625rem] text-Regular-Body-Small md:w-[7.5rem]">
          {match}% Match
        </p>
      </div>
      <div className="flex flex-row gap-[0.5rem]">
        <img src="/images/locationicon.svg" className="h-5 w-5" />
        <p className="text-Regular-Body-Small text-neutral-70 md:text-Regular-Body-Large">
          {location}
        </p>
      </div>
      <p className="text-Regular-Body-Small text-neutral-95 md:text-Regular-Body-Medium">
        posted {posted}
      </p>
      <Button
        onClick={() => setIsOverlay(true)}
        className="bg-white px-[2rem] text-Medium-Body-Medium text-secondary-40 hover:bg-secondary-95 md:text-Medium-Body-Large"
      >
        Apply Now
      </Button>
    </div>
  );
};

const InterviewCard = ({ title, company, date, time, type }) => {
  return (
    <div className="flex h-auto w-full flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border-l-[8px] border-secondary-40 bg-secondary-95 px-[0.5rem] py-[1rem] md:h-[14.1875rem] md:px-[1.5rem]">
      <div className="flex w-full flex-row items-center justify-between gap-[0.5rem]">
        <div className="flex flex-col gap-[0.5rem]">
          <h3 className="text-Medium-Title-Small text-secondary-10 md:text-Medium-Title-Medium">
            {title}
          </h3>
          <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
            {company}
          </p>
        </div>
        <p className="flex h-[1.75rem] w-[5.4375rem] items-center justify-center text-nowrap rounded-[6.25rem] bg-secondary-80 p-[0.625rem] text-Regular-Body-Small text-secondary-30 md:w-[7.5rem]">
          Upcoming
        </p>
      </div>
      <div className="flex flex-col gap-[0.75rem] text-Regular-Body-Large text-neutral-40">
        <div className="flex flex-row gap-[0.5rem]">
          <img src="/images/calender.svg" className="h-5 w-5" />
          <p>{date}</p>
        </div>
        <div className="flex flex-row gap-[0.5rem]">
          <img src="/images/clock.svg" className="h-5 w-5" />
          <p>{time}</p>
        </div>
        <div className="flex flex-row gap-[0.5rem]">
          <img src="/images/video.svg" className="h-5 w-5" />
          <p>{type}</p>
        </div>
      </div>
    </div>
  );
};
