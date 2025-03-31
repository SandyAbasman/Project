/* eslint-disable react/prop-types */
import { Bookmark, Send, X } from "lucide-react";
import suitCase2icon from "../../assets/Suitcase2icon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import Button from "../../components/Button";
import { useState } from "react";
import ApplyForJob from "./ApplyForJob";

const mockJob = {
  title: "New Job Alert: Hiring for a Painter",
  company: "ABC Builders",
  location: "Lagos,Nigeria",
  date: "November 12, 2024. 10:45AM",
  description:
    "We are looking for a skilled and reliable Painter to join our construction team...",
  responsibilities:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
  requirements: "Lorem ipsum dolor sit amet consectetur adipisicing elit...",
  qualifications: [
    "Proven experience in painting for residential, commercial, or industrial construction projects.",
    "Expertise in specialty coatings, including epoxy, faux finishes, and textured coatings.",
    "Knowledge of eco-friendly and low-VOC paints, as well as sustainable painting practices",
  ],
  compensation: "N200,000 monthly with additional benefits",
};

const JobDetails = ({ setIsOverlay }) => {
  const [isApplyForJob, setIsApplyForJob] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveJob = () => {
    setIsSaved(!isSaved);
    // Add actual save functionality here
    console.log("Job saved:", !isSaved);
  };

  return (
    <div className="h-auto w-full md:p-[2rem]">
      {!isApplyForJob ? (
        <div className="flex h-full w-full flex-col gap-[1.62rem] rounded-[1rem] border border-neutral-80 bg-white p-[1rem] md:p-[2rem]">
          {/* Header Section */}
          <div className="flex w-full flex-col gap-[1rem] border-b border-b-primary-70 pb-[2rem]">
            <div className="flex w-full items-center justify-between">
              <h2 className="text-Medium-Title-Small text-primary-10 md:text-Medium-Headline-Medium">
                {mockJob.title}
              </h2>
              <X
                onClick={() => setIsOverlay(false)}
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
                  {mockJob.company}
                </p>
              </div>
              <div className="flex items-center gap-[0.1rem]">
                <img
                  src={mapPinicon}
                  alt="location"
                  className="h-[1rem] w-[1rem]"
                />
                <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                  {mockJob.location}
                </p>
              </div>
              <div className="flex items-center gap-[0.5rem]">
                <img
                  src="/images/calender.svg"
                  alt="date"
                  className="h-[1rem] w-[1rem]"
                />
                <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                  {mockJob.date}
                </p>
              </div>
            </div>
          </div>

          {/* Job Details Sections */}
          <div className="flex w-full flex-col gap-[1.62rem]">
            <JobSection title="Job Description">
              <p className="text-Regular-Body-Large text-neutral-40">
                {mockJob.description}
              </p>
            </JobSection>

            <JobSection title="Responsibilities">
              <p className="text-Regular-Body-Large text-neutral-40">
                {mockJob.responsibilities}
              </p>
            </JobSection>

            <JobSection title="Requirements">
              <p className="text-Regular-Body-Large text-neutral-40">
                {mockJob.requirements}
              </p>
            </JobSection>

            <JobSection title="Qualifications">
              <ul className="flex w-full flex-col gap-[0.5rem]">
                {mockJob.qualifications.map((item, index) => (
                  <li key={index} className="flex items-start gap-[0.5rem]">
                    <img
                      src="/images/checkbox.svg"
                      alt="check"
                      className="mt-[0.25rem] h-[1rem] w-[1rem]"
                    />
                    <span className="text-Regular-Body-Large text-neutral-40">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </JobSection>

            <JobSection title="Compensation">
              <ul className="flex w-full flex-col gap-[0.5rem]">
                <li className="flex items-start gap-[0.5rem]">
                  <img
                    src="/images/checkbox.svg"
                    alt="check"
                    className="mt-[0.25rem] h-[1rem] w-[1rem]"
                  />
                  <span className="text-Regular-Body-Large text-neutral-40">
                    {mockJob.compensation}
                  </span>
                </li>
              </ul>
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
              onClick={handleSaveJob}
              className="flex w-full items-center justify-center md:w-auto"
            >
              <Bookmark
                className={`h-[1.25rem] w-[1.25rem] ${isSaved ? "text-yellow-400" : "text-white"}`}
              />
              <span className="ml-[0.5rem]">
                {isSaved ? "Saved" : "Save for Later"}
              </span>
            </Button>
          </div>
        </div>
      ) : (
        <ApplyForJob
          setIsApplyForJob={setIsApplyForJob}
          setIsOverlay={setIsOverlay}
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
