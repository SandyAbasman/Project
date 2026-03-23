/* eslint-disable react/prop-types */
import { useState } from "react"; // Added useEffect for potential future use
import { useParams, useNavigate } from "react-router"; // Use react-router-dom
import { X } from "lucide-react";

// Import Assets & Components
import suitCase2icon from "../../assets/Suitcase2icon.svg"; // Assuming path is correct
import mapPinicon from "../../assets/MapPinicon.svg"; // Assuming path is correct
// Assuming custom image paths are relative to public or handled by build process
const calendarIcon = "/images/calender.svg";

import Button from "../../components/Button"; // Assuming path is correct
import Loading from "../../components/Loading"; // Assuming path is correct
// Assuming path is correct

// Import RTK Query Hooks & Utils
import { useGetEmployeeJobByIdQuery } from "../../redux/employeeSlice";
import { formatDate, formatToNaira } from "../../utils/date-formatter";
import { useUpdateJobsMutation } from "../../redux/adminSlice";
import { toast } from "react-toastify";

const ReviewJob = ({ setIsOverlay }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: job, isLoading, error } = useGetEmployeeJobByIdQuery(id);
  const [updateJobs] = useUpdateJobsMutation();

  const [isApplyForJob] = useState(false);

  const handleReject = async (job) => {
    try {
      await updateJobs({
        job_id: job.id,
        status: "closed",
      }).unwrap();
      toast.success("Job application rejected successfully!");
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
      toast.success("Job application acceepted successfully!");
      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Error activating job application:", error);
      toast.error("Error accepting job application!");
    }
  };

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
    <div className="h-auto w-full sm:p-1 md:p-4 lg:p-8">
      {!isApplyForJob ? (
        <div className="flex h-full w-full flex-col gap-6 rounded-lg border border-neutral-200 bg-white p-4 shadow-md sm:gap-8 sm:rounded-xl sm:p-3 lg:p-8">
          {/* Header Section — mobile: close row first (top-right), like MobileModalStackedCloseHeader */}
          <div className="flex w-full flex-col gap-2 border-b border-neutral-200 pb-3 sm:gap-4 sm:pb-6">
            <div className="flex w-full shrink-0 justify-end md:hidden">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-md p-1 text-neutral-60 hover:bg-neutral-95 hover:text-neutral-20 focus:outline-none focus:ring-2 focus:ring-primary-40 focus:ring-offset-2"
                aria-label="Close job details"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="flex w-full items-start justify-between gap-4">
              <h1 className="min-w-0 flex-1 text-xl font-semibold text-primary-10 sm:text-2xl lg:text-3xl">
                {job.title || "Job Title Unavailable"}
              </h1>
              <button
                type="button"
                onClick={handleClose}
                className="hidden shrink-0 rounded-full p-1 text-neutral-500 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-40 focus:ring-offset-2 md:block"
                aria-label="Close job details"
              >
                <X className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden />
              </button>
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
              <JobSection
                title="Responsibilities"
                content={job.responsibilities}
              />
            )}

            {job.requirements && (
              <JobSection title="Requirements" content={job.requirements} />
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

          {/* Action Buttons — Reject left, Accept right; equal wider flex */}
          <div className="flex w-full flex-row items-stretch gap-3 border-t border-neutral-200 pt-3 sm:gap-4 sm:pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleReject(job)}
              className="min-w-0 flex-1 basis-0 !whitespace-normal !px-5 !py-1.5 text-center transition-colors sm:!px-6 sm:!py-2 md:!px-8 md:!py-2 md:min-w-[12rem] hover:!border-primary-40 hover:!bg-primary-40 hover:!text-OnPrimaryColor active:!border-primary-40 active:!bg-primary-30 active:!text-OnPrimaryColor"
            >
              Reject Job Post
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={() => handleAccept(job)}
              className="min-w-0 flex-1 basis-0 !whitespace-normal !px-5 !py-1.5 text-center sm:!px-6 sm:!py-2 md:!px-8 md:!py-2 lg:!py-2 md:min-w-[12rem]"
            >
              Accept Job Post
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

export default ReviewJob;
