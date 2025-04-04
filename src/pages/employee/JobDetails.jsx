/* eslint-disable react/prop-types */
import { useParams, useNavigate } from "react-router";
import { Bookmark, Send, X } from "lucide-react";
import suitCase2icon from "../../assets/Suitcase2icon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import Button from "../../components/Button";
import { useState } from "react";
import ApplyForJob from "./ApplyForJob";
import {
  useGetEmployeeJobByIdQuery,
  useLazySaveEmployeeJobsQuery,
} from "../../redux/employeeSlice";
import Loading from "../../components/Loading";
import { formatDate } from "../../utils/date-formatter";

const JobDetails = ({ setIsOverlay }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: job, isLoading, error } = useGetEmployeeJobByIdQuery(id);
  const [isApplyForJob, setIsApplyForJob] = useState(false);
  const [triggerSaveJob, { data, isLoading: isSaving }] =
    useLazySaveEmployeeJobsQuery();
  const isSaved = data?.saved || job?.saved || false;

  // const [submitApplication, { isLoading }] useSubmitEmployeeJobApplicationMutation()

  const handleSaveJob = async (id) => {
    try {
      const result = await triggerSaveJob(id).unwrap();
      console.log(result.saved);
      console.log("Job saved:", result.saved);
    } catch (err) {
      console.error("Failed to save job:", err);
    }
  };

  if (isLoading)
    return (
      <div className="flex justify-center p-8">
        <Loading />
      </div>
    );
  if (error)
    return (
      <p className="text-center text-red-500">Error loading job details.</p>
    );

  return (
    <div className="h-auto w-full md:p-[2rem]">
      {!isApplyForJob ? (
        <div className="flex h-full w-full flex-col gap-[1.62rem] rounded-[1rem] border border-neutral-80 bg-white p-[1rem] md:p-[2rem]">
          {/* Header Section */}
          <div className="flex w-full flex-col gap-[1rem] border-b border-b-primary-70 pb-[2rem]">
            <div className="flex w-full items-center justify-between">
              <h2 className="text-Medium-Title-Small text-primary-10 md:text-Medium-Headline-Medium">
                {job.title}
              </h2>
              <X
                onClick={() => {
                  navigate(`/employee/dashboard`);
                }}
                className="h-[1.5rem] w-[1.5rem] cursor-pointer text-primary-10"
              />
            </div>

            {/* Meta Information */}
            <div className="flex w-full flex-wrap items-center gap-[1rem] md:gap-[2rem]">
              <div className="flex items-center gap-[0.1rem]">
                <img
                  src={suitCase2icon}
                  alt="company"
                  className="h-[1rem] w-[1rem]"
                />
                <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                  {job.user?.company_name || "Unknown Company"}
                </p>
              </div>
              <div className="flex items-center gap-[0.1rem]">
                <img
                  src={mapPinicon}
                  alt="location"
                  className="h-[1rem] w-[1rem]"
                />
                <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                  {job.location}
                </p>
              </div>
              <div className="flex items-center gap-[0.5rem]">
                <img
                  src="/images/calender.svg"
                  alt="date"
                  className="h-[1rem] w-[1rem]"
                />
                <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                  {formatDate(job.created_at)}
                </p>
              </div>
            </div>
          </div>

          {/* Job Details Sections */}
          <div className="flex w-full flex-col gap-[1.62rem]">
            <JobSection title="Job Description">
              <p className="text-Regular-Body-Large text-neutral-40">
                {job.description}
              </p>
            </JobSection>

            <JobSection title="Responsibilities">
              <p className="text-Regular-Body-Large text-neutral-40">
                {job.responsibilities}
              </p>
            </JobSection>

            <JobSection title="Requirements">
              <p className="text-Regular-Body-Large text-neutral-40">
                {job.requirements}
              </p>
            </JobSection>

            <JobSection title="Qualifications">
              <ul className="flex w-full flex-col gap-[0.5rem]">
                {(job.qualifications?.split(",") || []).map((item, index) => (
                  <li key={index} className="flex items-start gap-[0.5rem]">
                    <img
                      src="/images/checkbox.svg"
                      alt="check"
                      className="mt-[0.25rem] h-[1rem] w-[1rem]"
                    />
                    <span className="text-Regular-Body-Large text-neutral-40">
                      {item.trim()}
                    </span>
                  </li>
                ))}
              </ul>
            </JobSection>

            <JobSection title="Skills Required">
              <ul className="flex w-full flex-col gap-[0.5rem]">
                {(job.skills?.split(",") || []).map((skill, index) => (
                  <li key={index} className="flex items-start gap-[0.5rem]">
                    <img
                      src="/images/checkbox.svg"
                      alt="check"
                      className="mt-[0.25rem] h-[1rem] w-[1rem]"
                    />
                    <span className="text-Regular-Body-Large text-neutral-40">
                      {skill.trim()}
                    </span>
                  </li>
                ))}
              </ul>
            </JobSection>

            <JobSection title="Compensation">
              <p className="text-Regular-Body-Large text-neutral-40">
                {`₦${job.salary_range_min.toLocaleString()} - ₦${job.salary_range_max.toLocaleString()} monthly`}
              </p>
            </JobSection>
          </div>

          {/* Action Buttons */}
          <div className="flex w-full flex-col gap-[1rem] md:flex-row md:justify-between">
            <Button
              onClick={() => setIsApplyForJob(true)}
              className="flex w-full items-center justify-center border border-primary-40 bg-white text-primary-40 md:w-auto"
            >
              <Send className="h-[1.25rem] w-[1.25rem]" />
              <span className="ml-[0.5rem]">Apply for this Job</span>
            </Button>
            <Button
              onClick={() => handleSaveJob(job?.id)}
              className="flex w-full items-center justify-center md:w-auto"
            >
              <Bookmark
                disabled={isSaving}
                className={`h-[1.25rem] w-[1.25rem] ${isSaved ? "text-yellow-400" : "text-white"}`}
              />
              <span className="ml-[0.5rem]">
                {isSaved ? "Unsave Job" : "Save for later"}
              </span>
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

const JobSection = ({ title, children }) => (
  <div className="flex w-full flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border border-primary-30 bg-white p-[1.5rem]">
    <h2 className="text-Medium-Title-Medium text-primary-10">{title}</h2>
    {children}
  </div>
);

export default JobDetails;
