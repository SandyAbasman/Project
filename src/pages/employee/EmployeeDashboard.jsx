/* eslint-disable react/prop-types */

import { useGetDashboardDataQuery } from "../../redux/profileSlice";

import Loading from "../../components/Loading";

import Button from "../../components/Button";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import JobDetails from "./JobDetails";
import { useState } from "react";

export default function EmployeeDashboard() {
  const { data: dashboardData, isLoading } = useGetDashboardDataQuery();
  const [isOverlay, setIsOverlay] = useState(false);
  // const [page, setPages] = useState("1");

  return (
    <div className="flex h-full w-full flex-col items-stretch gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />

      {!isOverlay ? (
        <div>
          {isLoading ? (
            <div className="mx-[15rem] my-auto mt-[5rem] flex h-screen w-full flex-row items-start justify-center">
              <Loading />
            </div>
          ) : (
            <div className="flex h-auto w-full flex-col gap-[1.5rem]">
              <div className="flex w-full flex-row items-center justify-between gap-[0.5rem] self-stretch">
                <DashboardCard
                  bg="bg-[#DDE7C7]"
                  title="Applied Jobs"
                  number={dashboardData?.applicants}
                  percent={dashboardData?.applicants_change}
                  icon="/images/dashboardsuitcase.svg"
                  numberColor="text-[#466804]"
                  percentColor="text-[#007128]"
                />
                <DashboardCard
                  bg="bg-[#D7E6E6]"
                  title="Profile Views"
                  number={dashboardData?.profile_views}
                  percent={dashboardData?.profile_views_change}
                  icon="/images/eyeIcon.svg"
                  numberColor="text-[#3B6768]"
                  percentColor="text-[#007128]"
                />
                <DashboardCard
                  bg="bg-[#FFD8B9]"
                  title="Shortlisted"
                  number={dashboardData?.shortlisted}
                  percent={dashboardData?.shortlisted_change}
                  icon="/images/dashboardStar.svg"
                  numberColor="text-[#CA5200]"
                  percentColor="text-[#007128]"
                />
                <DashboardCard
                  bg="bg-[#C6ECCF]"
                  title="Shortlisted"
                  number={dashboardData?.shortlisted}
                  percent={dashboardData?.shortlisted_change}
                  icon="/images/chatdashboard.png"
                  numberColor="text-[#008C3C]"
                  percentColor="text-[#E52A25]"
                />
              </div>

              <div className="flex h-auto w-full flex-col gap-[1.5rem]">
                <div className="flex h-auto w-full flex-col gap-[0.5rem]">
                  <h2 className="text-Semi-bold-Title-Medium text-secondary-10">
                    Top Job Matches
                  </h2>
                  <div className="flex h-auto w-full flex-row gap-[1rem]">
                    <JobCard setIsOverlay={setIsOverlay} />
                    <JobCard setIsOverlay={setIsOverlay} />
                  </div>
                </div>
                <div className="flex h-auto w-full flex-col gap-[0.5rem]">
                  <h2 className="text-Semi-bold-Title-Medium text-secondary-10">
                    Upcoming Interviews
                  </h2>
                  <div className="flex h-auto w-full flex-col gap-[1.5rem]">
                    <div className="flex h-auto w-full flex-row gap-[1rem]">
                      <InterviewCard />
                      <InterviewCard />
                    </div>
                    <div className="flex h-auto w-full flex-row gap-[1rem]">
                      <InterviewCard />
                      <InterviewCard />
                    </div>
                  </div>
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
    className={`flex h-[8.625rem] w-[15.0625rem] flex-row items-center justify-between rounded-[0.5rem] p-[1rem] ${bg}`}
  >
    <div className="flex w-2/3 flex-shrink-0 flex-col gap-[0.625rem]">
      <p className="text-Medium-Body-Medium text-primary-10">{title}</p>
      <p className={`${numberColor} text-[1.5rem] font-bold leading-normal`}>
        {number}
      </p>
      <p className="text-[0.875rem] font-normal leading-normal text-[#474545]">
        <span className={`${percentColor}`}>{percent} </span> vs last month
      </p>
    </div>

    <div className="flex items-start justify-center">
      <img src={icon} alt={`${title} icon`} />
    </div>
  </div>
);

const JobCard = ({ setIsOverlay }) => {
  return (
    <div className="flex h-[14.1875rem] w-1/2 flex-1 flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] bg-secondary-40 px-[1.5rem] py-[1rem]">
      {/* upper side */}
      <div className="flex h-auto w-full flex-row items-center justify-between">
        <div className="flex flex-col gap-[0.5rem]">
          <h3 className="text-Medium-Title-Medium text-white">
            Senior Constructions Manager
          </h3>
          <p className="text-Regular-Body-Large text-neutral-80">
            Zenith Corporations Ltd
          </p>
        </div>
        <button className="flex w-[7.5rem] items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-secondary-95 p-[0.625rem]">
          95% Match
        </button>
      </div>
      <div className="flex flex-row gap-[0.5rem]">
        <img src="/images/locationicon.svg" />
        <p className="text-Regular-Body-Large text-neutral-70">
          Lagos, Nigeria
        </p>
      </div>
      <p className="text-Regular-Body-Medium text-neutral-95">
        posted 2 days ago
      </p>

      <Button
        onClick={() => setIsOverlay(true)}
        className="bg-white text-Medium-Body-Large text-secondary-40"
      >
        Apply Now
      </Button>
    </div>
  );
};

const InterviewCard = () => {
  return (
    <div className="flex h-[14.1875rem] w-1/2 flex-1 flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border-l-[8px] border-secondary-40 bg-secondary-95 px-[1.5rem] py-[1rem]">
      {/* upper side */}
      <div className="flex h-auto w-full flex-row items-center justify-between">
        <div className="flex flex-col gap-[0.5rem]">
          <h3 className="text-Medium-Title-Medium text-secondary-10">
            Senior Constructions Manager
          </h3>
          <p className="text-Regular-Body-Large text-neutral-40">
            Zenith Corporations Ltd
          </p>
        </div>
        <button className="flex w-[7.5rem] items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-secondary-80 p-[0.625rem]">
          Upcoming
        </button>
      </div>
      <div className="flex flex-col gap-[0.75rem] text-Regular-Body-Large text-neutral-40">
        <div className="flex flex-row gap-[0.5rem]">
          <img src="/images/calender.svg" />
          <p className="text-Regular-Body-Large text-neutral-40">
            November 26th, 2024
          </p>
        </div>
        <div className="flex flex-row gap-[0.5rem]">
          <img src="/images/clock.svg" />
          <p className="text-Regular-Body-Large text-neutral-40">2:00PM WAT</p>
        </div>
        <div className="flex flex-row gap-[0.5rem]">
          <img src="/images/video.svg" />
          <p className="text-Regular-Body-Large text-neutral-40">
            Virtual Interview
          </p>
        </div>
      </div>
    </div>
  );
};
