import Loading from "../../components/Loading";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import JobDetails from "./JobDetails";
import { useEffect, useState } from "react";
import {
  useGetEmployeeDashboardQuery,
  useGetEmployeeUserJobsMutation,
  useGetUpcomingInterviewQuery,
} from "../../redux/employeeSlice";
import { DashboardCard } from "../employer/DashboardCard";
import { Link } from "react-router";
import { formatDate, formatNigeriaTime } from "../../utils/date-formatter";

// const mockInterviews = [
//   {
//     title: "Senior Constructions Manager",
//     company: "Zenith Corporations Ltd",
//     date: "November 26th, 2024",
//     time: "2:00PM WAT",
//     type: "Virtual Interview",
//   },
//   {
//     title: "Site Supervisor",
//     company: "Urban Development Inc",
//     date: "December 1st, 2024",
//     time: "10:00AM WAT",
//     type: "In-person Interview",
//   },
// ];

export default function EmployeeDashboard() {
  const { data: dashboardData, isLoading } = useGetEmployeeDashboardQuery();
  const [isOverlay, setIsOverlay] = useState(false);
  const [getUserJobsData, { data: userJobs, isLoading: isUserJobsLoading }] =
    useGetEmployeeUserJobsMutation();
  const [page] = useState(0);

  const { data: interview } = useGetUpcomingInterviewQuery(0);

  console.log(interview);

  // [
  //   {
  //     status: "shortlisted",
  //     cover_letter: "ijsns",
  //     can_relocate: true,
  //     location: "ojsoj",
  //     id: "7e82aee9-498d-4b25-bef0-9b799fa2222c",
  //     reference: null,
  //     created_at: "2025-04-23T05:33:21.171559Z",
  //     updated_at: "2025-04-23T13:49:16.182742Z",
  //     interview_date: "2025-06-19T15:53:00Z",
  //     interview_link: "",
  //     message:
  //       "Hello!\n\nI'd like to invite you for an interview for the position of A fighter pilot.",
  //     job: {
  //       title: "A fighter pilot",
  //       location: "string",
  //       type: "full_time",
  //       status: "active",
  //       salary: 1000,
  //       description: "string",
  //       responsibilities: "string",
  //       requirements: "string",
  //       qualifications: "string",
  //       compensation: "string",
  //       skills: "string",
  //       id: "5ad23d9f-844f-415a-aae7-16e0c09d3ae7",
  //       reference: null,
  //       created_at: "2025-04-22T20:15:44.871933Z",
  //       updated_at: "2025-04-23T13:44:33.627541Z",
  //       user: {
  //         id: "caaa4ee1-7f1a-440c-9513-2dcca4f68bb5",
  //         reference: "MsuMSWPxJL",
  //         created_at: "2025-04-22T20:13:47.662413Z",
  //         updated_at: "2025-04-22T20:14:37.493510Z",
  //         photo: null,
  //         name: "Unyime Etim",
  //         last_name: null,
  //         company_name: null,
  //         email: "lordunyime@gmail.com",
  //         phone: null,
  //         years_of_experience: null,
  //       },
  //       applicants_count: 1,
  //       shortlisted_count: 0,
  //       saved: false,
  //       payment_complete: true,
  //       candidate_hired: false,
  //     },
  //     logs: [
  //       {
  //         id: "f5e48aa3-189c-4b1b-9c36-2dadc1edf5bf",
  //         reference: null,
  //         created_at: "2025-04-23T05:33:21.184092Z",
  //         updated_at: "2025-04-23T05:33:21.184111Z",
  //         text: "Application successfully submitted.",
  //       },
  //     ],
  //     user: {
  //       id: "4c8cf403-9b24-4809-8e27-c2609e2ab995",
  //       reference: "qbZaHseM4v",
  //       created_at: "2025-04-22T01:28:13.842658Z",
  //       updated_at: "2025-04-23T13:49:43.586112Z",
  //       photo:
  //         "https://file.uwa.ng/profile_photo/56d75f4a-f1f6-446d-b0ca-ccc03bb0e5f7_Screenshot 2024-10-25 145731.png",
  //       name: "Abasman",
  //       last_name: "Sandy",
  //       company_name: "",
  //       email: "abasmansandy3@gmail.com",
  //       phone: "08028316677",
  //       years_of_experience: 10,
  //     },
  //   },
  // ];

  useEffect(() => {
    const getUserJobs = async () => {
      try {
        await getUserJobsData({
          page: page,
        }).unwrap();
      } catch (error) {
        console.log(error);
      }
    };
    getUserJobs();
  }, [getUserJobsData, page]);

  const transformedJobs =
    userJobs
      ?.filter((job) => job?.user !== null)
      .map((job) => ({
        id: job?.id,
        title: job?.title,
        company: job?.user?.company_name,
        location: job?.location,
        match: calculateMatchPercentage(job),
        posted: formatTimeSinceCreation(job?.created_at),
        jobData: job,
      })) || [];

  const transformedInterviews = interview;

  return (
    <div className="flex h-full w-full flex-col items-stretch gap-[1.69rem] bg-inherit md:px-[1rem]">
      <EmployeeUpperLayout />

      {!isOverlay ? (
        <div>
          {isLoading || isUserJobsLoading ? (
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
                  number={dashboardData?.applied_jobs}
                  percent={`${dashboardData?.applicants_change >= 0 ? "+" : ""}${dashboardData?.applicants_change}%`}
                  icon="/images/dashboardsuitcase.svg"
                  numberColor="text-[#466804]"
                  percentColor={
                    dashboardData?.applicants_change >= 0
                      ? "text-[#007128]"
                      : "text-[#E52A25]"
                  }
                />
                <DashboardCard
                  bg="bg-[#D7E6E6]"
                  title="Profile Views"
                  number={dashboardData?.profile_views}
                  percent={`${dashboardData?.profile_views_change >= 0 ? "+" : ""}${dashboardData?.profile_views_change}%`}
                  icon="/images/eyeIcon.svg"
                  numberColor="text-[#3B6768]"
                  percentColor={
                    dashboardData?.profile_views_change >= 0
                      ? "text-[#007128]"
                      : "text-[#E52A25]"
                  }
                />
                <DashboardCard
                  bg="bg-[#FFD8B9]"
                  title="Shortlisted"
                  number={dashboardData?.shortlisted}
                  percent={`${dashboardData?.shortlisted_change >= 0 ? "+" : ""}${dashboardData?.shortlisted_change}%`}
                  icon="/images/dashboardStar.svg"
                  numberColor="text-[#CA5200]"
                  percentColor={
                    dashboardData?.shortlisted_change >= 0
                      ? "text-[#007128]"
                      : "text-[#E52A25]"
                  }
                />
                <DashboardCard
                  bg="bg-[#C6ECCF]"
                  title="Messages"
                  number={dashboardData?.review || 0}
                  percent={`${dashboardData?.review_change >= 0 ? "+" : ""}${dashboardData?.review_change}%`}
                  icon="/images/chatdashboard.png"
                  numberColor="text-[#008C3C]"
                  percentColor={
                    dashboardData?.review_change >= 0
                      ? "text-[#007128]"
                      : "text-[#E52A25]"
                  }
                />
              </div>

              {/* Job Matches */}
              <div className="flex flex-col gap-[0.5rem]">
                <div className="flex justify-between">
                  <h2 className="text-Semi-bold-Title-Medium text-secondary-10">
                    Top Job Matches
                  </h2>
                  <Link
                    className="text-neutral-40 hover:text-primary-40 hover:underline"
                    to={"/employee/searchjobs"}
                  >
                    See more
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {transformedJobs.slice(0, 4).map((job, index) => {
                    return (
                      <JobCard
                        key={index}
                        {...job}
                        setIsOverlay={setIsOverlay}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Upcoming Interviews */}
              <div className="flex flex-col gap-[0.5rem]">
                <h2 className="text-Semi-bold-Title-Medium text-secondary-10">
                  Upcoming Interviews
                </h2>

                {transformedInterviews && (
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {transformedInterviews.map((interview, index) => (
                      <InterviewCard key={index} interview={interview} />
                    ))}
                  </div>
                )}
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

export const JobCard = ({ title, company, location, match, posted, id }) => {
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
      <Link
        className="items-center justify-center gap-[0.2rem] text-nowrap rounded-[6.25rem] bg-white px-[2rem] py-[0.375rem] text-Medium-Body-Medium text-secondary-40 hover:bg-secondary-95 md:py-[0.75rem] md:text-Medium-Body-Large lg:py-[0.625rem]"
        to={`/employee/jobs/${id}`}
      >
        Apply Now
      </Link>
    </div>
  );
};

const InterviewCard = ({ interview }) => {
  return (
    <div className="flex h-auto w-full flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border-l-[8px] border-secondary-40 bg-secondary-95 px-[0.5rem] py-[1rem] md:h-auto md:px-[1rem]">
      <div className="flex w-full flex-row items-center justify-between gap-[0.5rem]">
        <div className="flex flex-col gap-[0.5rem]">
          <h3 className="text-Medium-Title-Small text-secondary-10 md:text-Medium-Title-Medium">
            {interview?.job?.title || "N/B"}
          </h3>
          <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
            {interview?.job?.company_name || "N/B"}
          </p>
        </div>
        <p className="flex h-[1.75rem] w-[5.4375rem] items-center justify-center text-nowrap rounded-[6.25rem] bg-secondary-80 p-[0.625rem] px-[2rem] text-Regular-Body-Small text-secondary-30">
          Upcoming
        </p>
      </div>
      <div className="flex h-auto w-full items-center justify-center rounded-[0.5rem] border border-secondary-70 px-[1rem] py-[1.5rem]">
        <p className="text-Regular-Body-Large text-neutral-40">
          {interview?.message}
        </p>
      </div>
      <div className="flex flex-col gap-[0.75rem] text-Regular-Body-Large text-neutral-40">
        <div className="flex flex-row gap-[0.5rem]">
          <img src="/images/calender.svg" className="h-5 w-5" />
          <p>{formatDate(interview?.interview_date)}</p>
        </div>
        <div className="flex flex-row gap-[0.5rem]">
          <img src="/images/clock.svg" className="h-5 w-5" />
          <p>{formatNigeriaTime(interview?.interview_date)}</p>
        </div>
        <div className="flex flex-row gap-[0.5rem]">
          <img src="/images/video.svg" className="h-5 w-5" />
          <a
            target="_blank"
            className="hover:underline"
            href={interview?.interview_link}
          >
            <p>{interview?.interview_link || "Not Specified"}</p>
          </a>
        </div>
      </div>
    </div>
  );
};

// eslint-disable-next-line no-unused-vars
function calculateMatchPercentage(job) {
  // For now, returning a random value between 80-95
  return Math.floor(Math.random() * 16) + 80;
}

function formatTimeSinceCreation(createdAt) {
  const createdDate = new Date(createdAt);
  const now = new Date();
  const diffInDays = Math.floor((now - createdDate) / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) {
    const diffInHours = Math.floor((now - createdDate) / (1000 * 60 * 60));
    return `${diffInHours} hour${diffInHours !== 1 ? "s" : ""} ago`;
  }
  return `${diffInDays} day${diffInDays !== 1 ? "s" : ""} ago`;
}
