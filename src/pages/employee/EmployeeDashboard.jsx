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
import {
  useGetEducationQuery,
  useGetJobExperienceQuery,
  useGetProfileQuery,
} from "../../redux/profileSlice";
import { DashboardCard } from "../employer/DashboardCard";
import { Link } from "react-router";
import { formatDate, formatNigeriaTime } from "../../utils/date-formatter";

// Identity verification (ID) — disabled
// import { VerificationBanner } from "../../components/verification-banner";
// import { useGetProfileQuery } from "../../redux/profileSlice";
import UpcomingStyleEmptyState from "../../components/employee/UpcomingStyleEmptyState";
import { useEmployeeTour } from "../../components/tour/useEmployeeTour";
import { employeeTourDataAttrs } from "../../components/tour/tour-targets";

/** Normalize upcoming-interviews API payload to an array of interview objects. */
function normalizeUpcomingInterviews(data) {
  if (data == null) return [];
  if (Array.isArray(data)) return data.filter(Boolean);
  if (Array.isArray(data?.results)) return data.results.filter(Boolean);
  if (Array.isArray(data?.data)) return data.data.filter(Boolean);
  if (typeof data === "object" && data.job) return [data];
  return [];
}

function normalizeListResponse(raw) {
  if (Array.isArray(raw)) return raw.filter(Boolean);
  if (Array.isArray(raw?.results)) return raw.results.filter(Boolean);
  if (Array.isArray(raw?.data)) return raw.data.filter(Boolean);
  return [];
}

function getProfileSkills(profile) {
  if (Array.isArray(profile?.skills)) return profile.skills;
  if (Array.isArray(profile?.skill_items)) return profile.skill_items;
  return [];
}

const PROFILE_COMPLETION_CHECKS = [
  (profile) => String(profile?.name ?? "").trim() !== "",
  (profile) => String(profile?.last_name ?? "").trim() !== "",
  (profile) => String(profile?.email ?? "").trim() !== "",
  (profile) =>
    String(profile?.phone ?? profile?.phone_number ?? "").trim() !== "",
  (profile) => String(profile?.current_role ?? "").trim() !== "",
  (profile) =>
    profile?.years_of_experience !== null &&
    profile?.years_of_experience !== undefined &&
    String(profile?.years_of_experience ?? "").trim() !== "",
  (profile) => typeof profile?.can_start_immediately === "boolean",
  (profile) => getProfileSkills(profile).length > 0,
  (profile) =>
    Array.isArray(profile?.certifications) && profile.certifications.length > 0,
  (profile) => String(profile?.photo ?? "").trim() !== "",
];

const RESUME_COMPLETION_CHECKS = [
  (profile) => String(profile?.name ?? "").trim() !== "",
  (profile) => String(profile?.last_name ?? "").trim() !== "",
  (profile) => String(profile?.current_role ?? "").trim() !== "",
  (profile) => String(profile?.bio ?? "").trim() !== "",
  (profile) => String(profile?.email ?? "").trim() !== "",
  (profile) =>
    String(profile?.phone ?? profile?.phone_number ?? "").trim() !== "",
  (profile) => getProfileSkills(profile).length > 0,
  (profile) => String(profile?.cv ?? "").trim() !== "",
  (_profile, experience) => normalizeListResponse(experience).length > 0,
  (_profile, _experience, education) =>
    normalizeListResponse(education).length > 0,
];

function computeCompletionPercent(checks, profile, experience, education) {
  const total = checks.length;
  const completed = checks.filter((check) =>
    check(profile, experience, education),
  ).length;
  return Math.round((completed / total) * 100);
}
export default function EmployeeDashboard() {
  const { data: dashboardData, isLoading } = useGetEmployeeDashboardQuery();
  const { data: profileData } = useGetProfileQuery();
  const { data: experienceData } = useGetJobExperienceQuery();
  const { data: educationData } = useGetEducationQuery();
  const { requestInitialWelcomeIfNeeded } = useEmployeeTour();
  const [isOverlay, setIsOverlay] = useState(false);
  const [getUserJobsData, { data: userJobs, isLoading: isUserJobsLoading }] =
    useGetEmployeeUserJobsMutation();
  const [page] = useState(0);

  // if(isLoading){

  // }

  const { data: interview } = useGetUpcomingInterviewQuery(0);
  const { data: appliedJobs } = useGetAppliedJobsQuery();

  // const { data: profileData } = useGetProfileQuery();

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

  useEffect(() => {
    if (!isLoading && !isOverlay) {
      requestInitialWelcomeIfNeeded();
    }
  }, [isLoading, isOverlay, requestInitialWelcomeIfNeeded]);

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
  const profileCompletion = computeCompletionPercent(
    PROFILE_COMPLETION_CHECKS,
    profileData,
    experienceData,
    educationData,
  );
  const resumeCompletion = computeCompletionPercent(
    RESUME_COMPLETION_CHECKS,
    profileData,
    experienceData,
    educationData,
  );

  return (
    <div className="flex h-full w-full flex-col items-stretch gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />
      {/* Identity verification banner — disabled
      <div className="flex items-center gap-16">
        {(profileData?.id_verification_status === "pending" ||
          profileData?.id_verification_status === "failed") && (
          <VerificationBanner status={profileData?.id_verification_status} />
        )}
      </div>
      */}
      {!isOverlay ? (
        <div>
          {isLoading || isUserJobsLoading ? (
            <div className="flex h-screen w-full items-center justify-center">
              <Loading />
            </div>
          ) : (
            <div className="flex w-full flex-col gap-[1.5rem]">
              {/* Dashboard Cards */}
              <div
                className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
                data-tour={employeeTourDataAttrs.dashboardCards}
              >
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
              <CompletionProgressCard
                profileCompletion={profileCompletion}
                resumeCompletion={resumeCompletion}
              />

              {/* Job Matches */}
              <div
                className="flex flex-col gap-[0.5rem]"
                data-tour={employeeTourDataAttrs.topJobMatches}
              >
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
              <div
                className="flex flex-col gap-[0.5rem]"
                data-tour={employeeTourDataAttrs.upcomingInterviews}
              >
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
                  <UpcomingStyleEmptyState
                    title="No Upcoming Interviews Yet"
                    description="You do not have any upcoming interviews yet. When you do, it will appear here."
                  />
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

function CompletionProgressCard({ profileCompletion, resumeCompletion }) {
  if (profileCompletion >= 100 && resumeCompletion >= 100) {
    return null;
  }

  return (
    <div className="w-full rounded-xl border border-neutral-80 bg-white p-4 md:p-5">
      <h3 className="text-Semi-bold-Title-Medium text-primary-10">
        Completion Progress
      </h3>
      <div className="mt-4 flex flex-col gap-4">
        <ProgressRow label="Profile completion" value={profileCompletion} />
        <ProgressRow label="Resume completion" value={resumeCompletion} />
      </div>
    </div>
  );
}

function ProgressRow({ label, value }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <p className="text-Regular-Body-Medium text-neutral-60">{label}</p>
        <p className="text-Medium-Body-Medium text-primary-20">{value}%</p>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-90">
        <div
          className="h-full rounded-full bg-primary-40 transition-[width] duration-500"
          style={{ width: `${value}%` }}
          aria-hidden
        />
      </div>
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
