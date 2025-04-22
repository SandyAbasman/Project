/* eslint-disable react/prop-types */
import { useState } from "react"; // Added useEffect for potential future use
import { useParams, useNavigate } from "react-router"; // Use react-router-dom
import { Send, X } from "lucide-react";

// Import Assets & Components
import suitCase2icon from "../../assets/Suitcase2icon.svg"; // Assuming path is correct
import mapPinicon from "../../assets/MapPinicon.svg"; // Assuming path is correct
// Assuming custom image paths are relative to public or handled by build process
const calendarIcon = "/images/calender.svg";
const checkIcon = "/images/checkbox.svg";
import Button from "../../components/Button"; // Assuming path is correct
import Loading from "../../components/Loading"; // Assuming path is correct
// Assuming path is correct

// Import RTK Query Hooks & Utils
import { useGetEmployeeJobByIdQuery } from "../../redux/employeeSlice";
import { formatDate } from "../../utils/date-formatter";
import {
  useGetJobsAllMutation,
  useUpdateJobsMutation,
} from "../../redux/adminSlice";
import { toast } from "react-toastify";

const ReviewJob = ({ setIsOverlay }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: job, isLoading, error } = useGetEmployeeJobByIdQuery(id);
  const [updateJobs] = useUpdateJobsMutation();

  const [getAllJobs, { data: allJobs }] = useGetJobsAllMutation(0);
  console.log(allJobs);
  const [isApplyForJob] = useState(false);

  const handleReject = async (job) => {
    try {
      await updateJobs({
        job_id: job.id,
        status: "closed",
      }).unwrap();
      toast.success("Job application rejected successfully!");
      await getAllJobs(0).unwrap();
      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Error deactivating job application:", error);
      toast.error("Error rejecting job application!");
    }
  };

  const handleAccept = async (job) => {
    try {
      await updateJobs({
        job_id: job.id,
        status: "active",
      }).unwrap();
      await getAllJobs(0).unwrap();
      toast.success("Job application acceepted successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Error activating job application:", error);
      toast.error("Error accepting job application!");
    }
  };

  //   const handleSaveJob = async (jobId) => {
  //     if (!jobId || isSaving) return;
  //     try {
  //       await triggerSaveJob(jobId).unwrap();
  //       toast.success(`Job ${isSaved ? "unsaved " : "saved "} successfully`);
  //     } catch (err) {
  //       console.error("Failed to save/unsave job:", err);
  //       toast.error(`Failed to ${isSaved ? "unsave " : "save "} job`);
  //     }
  //   };

  const handleClose = () => {
    navigate(`/admin/dashboard`);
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
      <div className="flex min-h-[50vh] w-full items-center justify-center p-8">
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
    <div className="h-auto w-full p-4 sm:p-6 lg:p-8">
      {!isApplyForJob ? (
        <div className="flex h-full w-full flex-col gap-6 rounded-lg border border-neutral-200 bg-white p-4 shadow-md sm:gap-8 sm:rounded-xl sm:p-6 lg:p-8">
          {/* Header Section */}
          <div className="flex w-full flex-col gap-3 border-b border-neutral-200 pb-4 sm:gap-4 sm:pb-6">
            <div className="flex w-full items-start justify-between gap-4">
              <h1 className="text-xl font-semibold text-primary-10 sm:text-2xl lg:text-3xl">
                {job.title || "Job Title Unavailable"}
              </h1>
              <button
                onClick={handleClose}
                className="rounded-full p-1 text-neutral-500 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-40 focus:ring-offset-2"
                aria-label="Close job details"
              >
                <X className="h-6 w-6 sm:h-7 sm:w-7" />
              </button>
            </div>

            <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6">
              <MetaItem
                icon={suitCase2icon}
                text={job.user?.company_name || "Unknown Company"}
                alt="Company"
              />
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
            <JobSection
              title="Responsibilities"
              content={job.responsibilities}
            />
            <JobSection title="Requirements" content={job.requirements} />

            {job.qualifications && (
              <ListSection
                title="Qualifications"
                items={job.qualifications.split(",")}
              />
            )}

            {job.skills && (
              <ListSection
                title="Skills Required"
                items={job.skills.split(",")}
              />
            )}

            {(job.salary_range_min > 0 || job.salary_range_max > 0) && (
              <JobSection title="Compensation">
                <p className="text-wrap text-sm font-medium text-neutral-700 sm:text-base">
                  {`₦${(job.salary_range_min || 0).toLocaleString()} - ₦${(
                    job.salary_range_max || 0
                  ).toLocaleString()} monthly`}
                </p>
              </JobSection>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex w-full flex-col gap-3 border-t border-neutral-200 pt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
            <Button
              onClick={() => handleAccept(job)}
              className="flex w-full items-center justify-center gap-2 border border-primary-40 bg-white px-4 py-2.5 text-sm text-primary-40 hover:bg-primary-50 sm:w-auto sm:text-base"
            >
              <Send className="h-5 w-5" />
              Accept Job
            </Button>
            <Button
              onClick={() => handleReject(job)}
              className="flex w-full items-center justify-center gap-2 border border-primary-40 bg-white px-4 py-2.5 text-sm text-primary-40 hover:bg-primary-50 sm:w-auto sm:text-base"
            >
              <Send className="h-5 w-5" />
              Reject
            </Button>
          </div>
        </div>
      ) : null}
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
    <p className="text-sm text-neutral-600 sm:text-base">{text}</p>
  </div>
);

const JobSection = ({ title, children, content }) => (
  <div className="flex w-full flex-col gap-2 rounded-md border border-primary-30 p-4 shadow-sm sm:gap-3 sm:rounded-lg sm:p-5">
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

const ListSection = ({ title, items }) => (
  <JobSection title={title}>
    <ul className="flex w-full flex-col gap-2">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <img
            src={checkIcon}
            alt="check"
            className="mt-1 h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5"
          />
          <span className="text-sm text-neutral-600 sm:text-base">
            {item.trim()}
          </span>
        </li>
      ))}
    </ul>
  </JobSection>
);

export default ReviewJob;
