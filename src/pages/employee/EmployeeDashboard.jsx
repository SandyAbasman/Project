import Loading from "../../components/Loading";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import JobDetails from "./JobDetails";
import { useEffect, useState } from "react";
import {
  useGetAppliedJobsQuery,
  useGetEmployeeDashboardQuery,
  // useGetEmployeeNotificationsQuery,
  useGetEmployeeUserJobsMutation,
  useGetUpcomingInterviewQuery,
} from "../../redux/employeeSlice";
import { DashboardCard } from "../employer/DashboardCard";
import { Link } from "react-router";
import { Plus } from "lucide-react";
import { formatDate, formatNigeriaTime } from "../../utils/date-formatter";

import { VerificationBanner } from "../../components/verification-banner";
import { useGetProfileQuery } from "../../redux/profileSlice";

/** Public asset: `public/images/upcoming _interviews.png` (space in filename). */
const UPCOMING_INTERVIEWS_EMPTY_IMAGE = "/images/upcoming%20_interviews.png";

/** Normalize upcoming-interviews API payload to an array of interview objects. */
function normalizeUpcomingInterviews(data) {
  if (data == null) return [];
  if (Array.isArray(data)) return data.filter(Boolean);
  if (Array.isArray(data?.results)) return data.results.filter(Boolean);
  if (Array.isArray(data?.data)) return data.data.filter(Boolean);
  if (typeof data === "object" && data.job) return [data];
  return [];
}
export default function EmployeeDashboard() {
  const { data: dashboardData, isLoading } = useGetEmployeeDashboardQuery();
  const [isOverlay, setIsOverlay] = useState(false);
  const [getUserJobsData, { data: userJobs, isLoading: isUserJobsLoading }] =
    useGetEmployeeUserJobsMutation();
  const [page] = useState(0);

  // if(isLoading){

  // }

  const { data: interview } = useGetUpcomingInterviewQuery(0);
  const { data: appliedJobs } = useGetAppliedJobsQuery();

  const { data: profileData } = useGetProfileQuery();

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

  const upcomingInterviewsList = normalizeUpcomingInterviews(interview);

  return (
    <div className="flex h-full w-full flex-col items-stretch gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />
      <div className="flex items-center gap-16">
        {profileData?.id_verification_status === "pending" ||
          (profileData?.id_verification_status === "failed" && (
            <VerificationBanner status={profileData?.id_verification_status} />
          ))}

        {/* {profileData?.id_verification_status === "pending" ||
          (profileData?.id_verification_status === "failed" && (
            <AcceptJobToast />
          ))} */}
      </div>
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
                  bg="bg-[#8DD7A3]"
                  title="Shortlisted"
                  titleColor="text-[#00230C]"
                  number={dashboardData?.shortlisted}
                  percent={`${dashboardData?.shortlisted_change >= 0 ? "+" : ""}${dashboardData?.shortlisted_change}%`}
                  icon="/images/dashboardStar.svg"
                  numberColor="text-[#003B12]"
                  percentColor={
                    dashboardData?.shortlisted_change >= 0
                      ? "text-[#007128]"
                      : "text-[#E52A25]"
                  }
                />
                <DashboardCard
                  bg="bg-[#C6ECCF]"
                  title="Hired"
                  number={dashboardData?.review || 0}
                  percent={`${dashboardData?.review_change >= 0 ? "+" : ""}${dashboardData?.review_change}%`}
                  icon="/images/HiredCheck.png"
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
                  {transformedJobs.slice(0, 4).map((job, index) => (
                    <JobCard
                      key={index}
                      job={job}
                      setIsOverlay={setIsOverlay}
                      appliedJobs={appliedJobs} // Pass appliedJobs as prop
                    />
                  ))}
                </div>
              </div>

              {/* Upcoming Interviews */}
              <div className="flex flex-col gap-[0.5rem]">
                <h2 className="text-Semi-bold-Title-Medium text-secondary-10">
                  Upcoming Interviews
                </h2>

                {upcomingInterviewsList.length > 0 ? (
                  <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {upcomingInterviewsList.map((item, index) => (
                      <InterviewCard key={index} interview={item} />
                    ))}
                  </div>
                ) : (
                  <UpcomingInterviewsEmptyState />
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

export const JobCard = ({ job, appliedJobs }) => {
  // Check if current job is in applied jobs list
  const hasApplied = appliedJobs?.some((appliedJob) => appliedJob === job.id);

  function truncateTitle(title) {
    if (!title) return "";
    const words = title.split(" ");
    if (words.length <= 6) return title;
    return words.slice(0, 6).join(" ") + "....";
  }

  return (
    <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.5rem] rounded-[0.5rem] bg-secondary-40 px-[1rem] py-[1rem] md:h-[14.1875rem] md:gap-[0.5rem] md:px-[1.5rem]">
      <div className="flex w-full flex-row items-center justify-between gap-[0.5rem]">
        <div className="flex w-full flex-col gap-[0.5rem]">
          <div className="flex items-center justify-between">
            <h3 className="text-nowrap text-Medium-Title-Small capitalize text-white md:text-Medium-Title-Medium">
              {truncateTitle(job?.title)}
              {/* show the first three words */}
            </h3>
            <p className="flex h-[1.75rem] w-[5.4375rem] items-center justify-center text-nowrap rounded-[6.25rem] bg-secondary-95 p-[0.625rem] text-Regular-Body-Small md:w-[7.5rem]">
              {job?.match}% Match
            </p>
          </div>

          <p className="text-nowrap text-Regular-Body-Medium text-neutral-80 md:text-Regular-Body-Large">
            {job?.company}
          </p>
        </div>
      </div>
      <div className="flex flex-row items-center gap-[0.2rem]">
        <img src="/images/locationicon.svg" className="h-5 w-5" />
        <p className="text-Regular-Body-Small capitalize text-neutral-70 md:text-Regular-Body-Large">
          {job?.location}
        </p>
      </div>
      <p className="text-Regular-Body-Small text-neutral-95 md:text-Regular-Body-Medium">
        posted {job?.posted}
      </p>
      <div className="mt-4">
        <button
          disabled={hasApplied}
          className={`items-center justify-center gap-[0.2rem] text-nowrap rounded-[6.25rem] px-[2rem] py-[0.375rem] md:py-[0.75rem] lg:py-[0.625rem] ${
            hasApplied
              ? "cursor-not-allowed bg-secondary-80 text-neutral-60"
              : "bg-white text-secondary-40 hover:bg-secondary-95"
          }`}
        >
          <Link
            to={hasApplied ? "#" : `/employee/jobs/${job?.id}`}
            className="text-Medium-Body-Medium md:text-Medium-Body-Large"
          >
            {hasApplied ? "Applied" : "Apply Now"}
          </Link>
        </button>
      </div>
    </div>
  );
};

/**
 * Empty state for Upcoming Interviews.
 * Figma: https://www.figma.com/design/crPWGkeRtJThpVKvaioToL/webapp-for-UWA?node-id=6085-33597&m=dev
 */
function UpcomingInterviewsEmptyState() {
  return (
    <div className="mb-8 flex w-full flex-col items-center justify-center gap-8 px-2 py-4 md:gap-5 md:py-1">
      <img
        src={UPCOMING_INTERVIEWS_EMPTY_IMAGE}
        alt=""
        className="h-auto w-full max-w-[220px] object-contain md:max-w-[220px]"
        width={280}
        height={200}
        decoding="async"
      />
      <div className="flex max-w-[28rem] flex-col items-center gap-1 text-center md:gap-1.5">
        <h3 className="text-Semi-bold-Title-Medium text-secondary-10 md:text-Semi-bold-Title-Large">
          No Upcoming Interviews Yet
        </h3>
        <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
          You do not have any upcoming interviews yet. When you do, it will
          appear here.
        </p>
      </div>
      <Link
        to="/employee/searchjobs"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-40 px-6 py-3 text-Medium-Body-Large text-white transition-colors hover:bg-primary-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2"
      >
        <Plus className="size-5 shrink-0" strokeWidth={2.5} aria-hidden />
        Find Jobs
      </Link>
    </div>
  );
}

const InterviewCard = ({ interview }) => {
  return (
    <div className="flex h-auto w-full flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border-l-[8px] border-secondary-40 bg-secondary-95 px-[0.5rem] py-[1rem] md:h-auto md:px-[1rem]">
      <div className="flex w-full flex-row items-center justify-between gap-[0.5rem]">
        <div className="flex flex-col gap-[0.5rem]">
          <h3 className="text-Medium-Title-Small text-secondary-10 md:text-Medium-Title-Medium">
            {interview?.job?.title}
          </h3>
          <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
            {interview?.job?.company_name}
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

// function AcceptJobToast() {
//   const [isVerified] = useState(false);

//   const navigate = useNavigate();

//   return (
//     <>
//       <div
//         className={`flex w-full items-center justify-between rounded-md border px-4 py-3 ${isVerified ? "border-[#008000] !bg-success-90" : "border-yellow-200 bg-yellow-100/50"}`}
//       >
//         <div className="flex items-center gap-2">
//           <div
//             className={`${isVerified ? "bg-[#008000]" : "bg-yellow-400"} grid size-12 place-items-center rounded-full p-2`}
//           >
//             {isVerified ? (
//               <Check className="h-6 w-6 text-white" />
//             ) : (
//               <TriangleAlert className="h-6 w-6 text-white" />
//             )}
//           </div>
//           {isVerified ? (
//             <p className="text-[#008000]">
//               Your account has been verified successfully!
//             </p>
//           ) : (
//             <p className="text-yellow-600">{`You've been hired for a Job.`}</p>
//           )}
//         </div>
//         {!isVerified && (
//           <button
//             onClick={() => navigate("/employee/managejobs")}
//             className="rounded-md px-2 py-3 text-center text-Regular-Body-Medium text-success-50 underline"
//           >
//             Continue to manange jobs
//           </button>
//         )}
//       </div>
//     </>
//   );
// }
