/* eslint-disable react/prop-types */
import { Bookmark } from "lucide-react";
import { useNavigate } from "react-router";
import Button from "../../../components/Button";
import {
  useGetAppliedJobsQuery,
  useLazySaveEmployeeJobsQuery,
} from "../../../redux/employeeSlice";
import { toast } from "react-toastify";
import { timeAgo } from "./formatters";
import suitCase2icon from "../../../assets/Suitcase2icon.svg";
import dotIcon from "../../../assets/dotIcon.svg";
import mapPinicon from "../../../assets/MapPinicon.svg";
import cock2icon from "../../../assets/Clock2icon.svg";

const JobCard = ({ job }) => {
  const [triggerSaveJob, { data, isLoading: isSaving }] =
    useLazySaveEmployeeJobsQuery();
  const { data: appliedJobs } = useGetAppliedJobsQuery();
  const hasApplied = appliedJobs?.some((appliedJob) => appliedJob === job.id);
  const isSaved = data?.saved || job?.saved || false;

  const handleSaveJob = async (id) => {
    const wasSaved = data?.saved || job?.saved || false;
    try {
      await triggerSaveJob(id).unwrap();
      toast.success(
        wasSaved ? "Job removed from bookmark" : "Job bookmarked",
      );
    } catch (err) {
      console.error("Failed to bookmark job:", err);
      toast.error(
        wasSaved
          ? "Failed to remove from bookmark"
          : "Failed to bookmark job",
      );
    }
  };

  const companyName = job?.user?.company_name;
  const jobLocation = job?.location || "Location not specified";
  const jobDesc = job?.description || "No description provided.";
  const salary = job?.salary || "Salary not specified";
  const applicants = job?.applicants_count ?? 0;
  const navigate = useNavigate();

  return (
    <div className="flex w-full flex-col gap-4 rounded-xl bg-white p-4 shadow-sm md:p-6">
      <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-start md:gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold capitalize text-primary-10 md:text-xl">
            {job?.title || "Job Title Missing"}
          </h3>
          {companyName && (
            <div className="mt-1 flex items-center gap-2 text-sm text-neutral-500 md:mt-2 md:text-base">
              <img
                src={suitCase2icon}
                alt="company"
                className="h-4 w-4 flex-shrink-0 md:h-5 md:w-5"
              />
              <span>{companyName}</span>
            </div>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-400 md:gap-x-4 md:text-sm">
            <span className="flex items-center gap-1">
              <img
                src={mapPinicon}
                alt="location"
                className="h-4 w-4 flex-shrink-0"
              />
              <span className="capitalize">{jobLocation}</span>
            </span>
            <span className="flex items-center gap-1">
              <img
                src={dotIcon}
                alt="dot"
                className="h-1.5 w-1.5 flex-shrink-0"
              />
            </span>
            <span className="flex items-center gap-1">
              <img
                src={cock2icon}
                alt="type"
                className="h-4 w-4 flex-shrink-0"
              />
              <span>{`₦${Number(salary).toLocaleString()}`}</span>
            </span>
          </div>
        </div>
        <p className="mt-1 flex-shrink-0 whitespace-nowrap text-xs text-neutral-400 md:mt-0 md:pt-1">
          {timeAgo(job?.created_at)}
        </p>
      </div>

      <div className="flex h-auto w-full flex-col pt-2 md:gap-1">
        <h4 className="text-sm font-semibold text-neutral-600 md:text-base">
          Description:
        </h4>
        <p className="mt-1 line-clamp-3 text-sm text-neutral-500 md:mt-0">
          {jobDesc}
        </p>
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-neutral-100 pt-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:gap-x-4">
          <p className="text-sm font-medium text-primary-10 md:text-base">
            {`₦${Number(salary).toLocaleString()}`}/month
          </p>
          <img
            src={dotIcon}
            alt="dot"
            className="hidden h-1.5 w-1.5 flex-shrink-0 md:block"
          />
          <p className="text-xs text-neutral-400 md:text-sm">
            Applicant : {applicants}
          </p>
        </div>
        <div className="flex flex-col gap-2 md:flex-row">
          <Button
            onClick={() => navigate(`/employee/jobs/${job?.id}`)}
            disabled={hasApplied}
            className={`${hasApplied ? "cursor-not-allowed bg-neutral-40/50 text-white" : ""} outline-none ring-0`}
          >
            {hasApplied ? "Applied" : "Apply Now"}
          </Button>
          <Button
            onClick={() => handleSaveJob(job?.id)}
            disabled={isSaving}
            className="flex w-full items-center justify-center border border-primary-40 !bg-white !text-primary-40 hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white md:w-auto disabled:cursor-not-allowed disabled:opacity-60 outline-none ring-0 disabled:hover:!border-primary-40 disabled:hover:!bg-white disabled:hover:!text-primary-40"
          >
            <Bookmark
              className={`h-[1.25rem] w-[1.25rem] ${isSaved ? "fill-current" : ""}`}
            />
            <span className="ml-[0.5rem]">
              {isSaved ? "Remove from bookmark" : "Bookmark"}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
