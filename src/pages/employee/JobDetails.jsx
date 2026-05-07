/* eslint-disable react/prop-types */
import { useState } from "react"; // Added useEffect for potential future use
import { useParams, useNavigate } from "react-router"; // Use react-router-dom
import { Bookmark, Send, X } from "lucide-react";

// Import Assets & Components
import suitCase2icon from "../../assets/Suitcase2icon.svg"; // Assuming path is correct
import mapPinicon from "../../assets/MapPinicon.svg"; // Assuming path is correct
// Assuming custom image paths are relative to public or handled by build process
const calendarIcon = "/images/calender.svg";
// const checkIcon = "/images/checkbox.svg";
import Button from "../../components/Button"; // Assuming path is correct
import Loading from "../../components/Loading"; // Assuming path is correct
import ApplyForJob from "./ApplyForJob"; // Assuming path is correct

// Import RTK Query Hooks & Utils
import {
  useGetEmployeeJobByIdQuery,
  useLazySaveEmployeeJobsQuery,
} from "../../redux/employeeSlice";
import {
  useGetEducationQuery,
  useGetJobExperienceQuery,
  useGetProfileQuery,
} from "../../redux/profileSlice";
import { formatDate, formatToNaira } from "../../utils/date-formatter";
import { toast } from "react-toastify";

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

const APPLY_MINIMUM_COMPLETION_PERCENT = 75;

function computeCompletionPercent(checks, { profile, experience, education }) {
  const total = checks.length;
  const completed = checks.filter((check) =>
    check(profile, experience, education),
  ).length;
  const rawPercent = (completed / total) * 100;
  const percent = Math.round(rawPercent);
  return { percent, rawPercent, completed, total };
}

const JobDetails = ({ setIsOverlay }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: job, isLoading, error } = useGetEmployeeJobByIdQuery(id);
  const [triggerSaveJob, { data: savedData, isLoading: isSaving }] =
    useLazySaveEmployeeJobsQuery();
  const { data: profileData, refetch: refetchProfile, isFetching: profileBusy } =
    useGetProfileQuery();
  const {
    data: experienceData,
    refetch: refetchExperience,
    isFetching: experienceBusy,
  } = useGetJobExperienceQuery();
  const {
    data: educationData,
    refetch: refetchEducation,
    isFetching: educationBusy,
  } = useGetEducationQuery();

  const [isApplyForJob, setIsApplyForJob] = useState(false);
  const isSaved = savedData?.saved ?? job?.saved ?? false;

  const handleStartApply = async () => {
    if (profileBusy || experienceBusy || educationBusy) return;
    try {
      const [p, e, ed] = await Promise.all([
        refetchProfile(),
        refetchExperience(),
        refetchEducation(),
      ]);
      const profile = p.data ?? profileData;
      const experience = e.data ?? experienceData;
      const education = ed.data ?? educationData;

      if (!profile) {
        toast.error("Unable to verify your profile right now. Please try again.");
        return;
      }

      const profileCompletion = computeCompletionPercent(
        PROFILE_COMPLETION_CHECKS,
        { profile, experience, education },
      );
      const resumeCompletion = computeCompletionPercent(RESUME_COMPLETION_CHECKS, {
        profile,
        experience,
        education,
      });
      if (
        profileCompletion.rawPercent < APPLY_MINIMUM_COMPLETION_PERCENT ||
        resumeCompletion.rawPercent < APPLY_MINIMUM_COMPLETION_PERCENT
      ) {
        toast.error(
          "Complete at least 75 percent of your resume and profile to apply for a job",
        );
        return;
      }

      setIsApplyForJob(true);
    } catch (err) {
      console.error("Failed to verify apply readiness:", err);
      toast.error("Unable to verify your profile right now. Please try again.");
    }
  };

  const handleSaveJob = async (jobId) => {
    if (!jobId || isSaving) return;
    try {
      await triggerSaveJob(jobId).unwrap();
      toast.success(
        isSaved ? "Job removed from bookmark" : "Job bookmarked",
      );
    } catch (err) {
      console.error("Failed to bookmark job:", err);
      toast.error(
        isSaved
          ? "Failed to remove from bookmark"
          : "Failed to bookmark job",
      );
    }
  };

  const handleClose = () => {
    navigate(`/employee/dashboard`);
    setIsOverlay?.(false);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] w-full items-center justify-center p-8">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex w-full items-center justify-center md:min-h-[50vh] md:p-8">
        <p className="text-center text-red-500">
          Error loading job details. Please try again later.
        </p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="flex min-h-[50vh] w-full items-center justify-center p-8">
        <p className="text-center text-neutral-500">Job details not found.</p>
      </div>
    );
  }

  return (
    <div className="h-auto w-full p-0 md:p-2 lg:p-8">
      {!isApplyForJob ? (
        <div className="flex h-full w-full flex-col gap-6 rounded-lg border border-neutral-200 bg-white p-4 shadow-md sm:gap-8 sm:rounded-xl lg:p-8">
          {/* Header Section */}
          <div className="flex w-full flex-col gap-3 border-b border-neutral-200 pb-4 sm:gap-4 sm:pb-6">
            <div className="flex w-full flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-4">
              <button
                type="button"
                onClick={handleClose}
                className="order-1 flex shrink-0 justify-end self-stretch rounded-full p-1 text-neutral-500 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-40 focus:ring-offset-2 md:order-2 md:self-auto"
                aria-label="Close job details"
              >
                <X className="h-6 w-6 sm:h-7 sm:w-7" />
              </button>
              <h1 className="order-2 min-w-0 w-full text-xl font-semibold text-primary-10 sm:text-2xl md:order-1 md:flex-1 lg:text-3xl">
                {job.title || "Job Title Unavailable"}
              </h1>
            </div>

            <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6">
              {job.user?.company_name && (
                <MetaItem
                  icon={suitCase2icon}
                  text={job.user?.company_name || "Unknown Company"}
                  alt="Company"
                />
              )}

              <MetaItem
                icon={mapPinicon}
                text={job.location || "Location not specified"}
                alt="Location"
              />
              <MetaItem
                icon={calendarIcon}
                text={
                  job.created_at
                    ? formatDate(job.created_at)
                    : "Date unavailable"
                }
                alt="Date posted"
              />
            </div>
          </div>

          {/* Job Details Sections */}
          <div className="flex w-full flex-col gap-4 sm:gap-6">
            <JobSection title="Job Description" content={job.description} />

            {job.responsibilities && (
              <CheckListSection
                title="Responsibilities"
                content={job.responsibilities}
              />
            )}
            {job.requirements && (
              <CheckListSection
                title="Requirements"
                content={job.requirements}
              />
            )}

            {job.qualifications && (
              <CheckListSection
                title="Qualifications"
                items={job.qualifications}
              />
            )}

            {job.skills && (
              <CheckListSection title="Skills Required" items={job.skills} />
            )}

            {job.compensation && (
              <JobSection title="Compensation">
                <p className="text-wrap text-sm font-medium text-neutral-700 sm:text-base">
                  {formatToNaira(job.salary)}/monthly
                </p>
              </JobSection>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex w-full flex-col gap-3 border-t border-neutral-200 pt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
            <Button
              variant="outline"
              onClick={handleStartApply}
              className="w-full gap-2 py-2.5 sm:w-auto sm:text-base md:py-[0.75rem] hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white active:!border-primary-30 active:!bg-primary-30 active:!text-white"
            >
              <Send className="h-5 w-5 shrink-0 text-inherit" aria-hidden />
              Apply for this Job
            </Button>
            <Button
              onClick={() => handleSaveJob(job?.id)}
              disabled={isSaving}
              className={`flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm text-white sm:w-auto sm:text-base ${
                isSaving
                  ? "bg-primary-200 cursor-not-allowed"
                  : "hover:bg-primary-500 bg-primary-40"
              }`}
            >
              <Bookmark
                className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`}
              />
              {isSaving
                ? isSaved
                  ? "Removing..."
                  : "Bookmarking..."
                : isSaved
                  ? "Remove from bookmark"
                  : "Bookmark"}
            </Button>
          </div>
        </div>
      ) : (
        <ApplyForJob
          setIsApplyForJob={setIsApplyForJob}
          setIsOverlay={setIsOverlay}
          jobData={job}
        />
      )}
    </div>
  );
};

const MetaItem = ({ icon, text, alt }) => (
  <div className="flex items-center gap-2">
    <img
      src={icon}
      alt={alt}
      className="h-5 w-5 flex-shrink-0 text-neutral-500 sm:h-6 sm:w-6"
    />
    <p className="text-sm capitalize text-neutral-600 sm:text-base">{text}</p>
  </div>
);

const JobSection = ({ title, children, content }) => (
  <div className="flex w-full flex-col gap-2 rounded-md border-[0.5px] border-primary-90 p-4 shadow-sm sm:gap-3 sm:rounded-lg sm:p-5">
    <h2 className="text-lg font-semibold text-primary-10 sm:text-xl">
      {title}
    </h2>
    {content ? (
      <p className="whitespace-pre-line text-wrap text-sm text-neutral-600 sm:text-base">
        {content}
      </p>
    ) : (
      children
    )}
  </div>
);

// const ListSection = ({ title, items }) => (
//   <JobSection title={title}>
//     <ul className="flex w-full flex-col gap-2">
//       {items.map((item, index) => (
//         <li key={index} className="flex items-start gap-3">
//           <img
//             src={checkIcon}
//             alt="check"
//             className="mt-1 h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5"
//           />
//           <span className="text-sm text-neutral-600 sm:text-base">
//             {item.trim()}
//           </span>
//         </li>
//       ))}
//     </ul>
//   </JobSection>
// );

const CheckListSection = ({ title, items }) => {
  // Determine list items: if it's a string then split on newline,
  // otherwise if it's already an array, use it directly.
  let listItems = [];
  if (!items) {
    return null;
  } else if (typeof items === "string") {
    listItems = items.split("\n").filter((line) => line.trim() !== "");
  } else if (Array.isArray(items)) {
    listItems = items;
  }

  return (
    <section className="flex w-full flex-col gap-2 rounded-md border-[0.5px] border-primary-90 p-4 shadow-sm sm:gap-3 sm:rounded-lg sm:p-5">
      <h3 className="text-Semi-bold-Title-Medium text-primary-10 sm:text-xl">
        {title}
      </h3>
      <ul className="ml-6 list-disc space-y-1">
        {listItems.map((item, index) => (
          <li
            key={index}
            className="checkListItem text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default JobDetails;
