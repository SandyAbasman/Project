/* eslint-disable react/prop-types */
import { Bookmark, Send, X } from "lucide-react";
import suitCase2icon from "../../assets/Suitcase2icon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import Button from "../../components/Button";
import { useState } from "react";
import ApplyForJob from "./ApplyForJob";

const JobDetails = ({ setIsOverlay }) => {
  const [isApplyForJob, setIsApplyForJob] = useState(false);
  return (
    <div className="h-auto w-full">
      {!isApplyForJob ? (
        <div className="flex h-full w-full flex-col items-start gap-[1.62rem] rounded-[1rem] border border-neutral-80 p-[2rem]">
          <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch border-b border-b-primary-70 pb-[2rem]">
            <div className="flex h-auto w-full flex-row items-center justify-between">
              <h2 className="text-Medium-Headline-Small text-primary-10">
                New Job Alert: Hiring for a Painter
              </h2>

              <X
                onClick={() => setIsOverlay(false)}
                className="h-[1.5rem] w-[1.5rem] cursor-pointer text-primary-10"
              />
            </div>

            <div className="flex h-auto w-full flex-row items-center justify-start gap-[1rem]">
              <div className="flex h-auto w-full flex-row">
                <div className="flex w-fit flex-row gap-[0.1rem] lg:text-Regular-Body-Large">
                  <img src={suitCase2icon} alt="star icon" />
                  <p className="text-nowrap text-Regular-Body-Large text-neutral-40">
                    ABC Builders
                  </p>
                </div>
                <div className="flex w-fit flex-row text-Regular-Body-Large">
                  <img src={mapPinicon} alt="map icon" />
                  <p className="text-neutral-40">Lagos,Nigeria</p>
                </div>
                <div className="flex flex-row gap-[0.5rem]">
                  <img src="/images/calender.svg" />
                  <p className="text-nowrap text-Regular-Body-Large text-neutral-40">
                    November 12, 2024. 10:45AM
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex h-auto w-full flex-col gap-[1.62rem]">
            {/* job description  */}
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border border-primary-30 bg-white p-[1.5rem]">
              <h2 className="text-Medium-Title-Medium text-primary-10">
                Job Description
              </h2>
              <p className="text-Regular-Body-Large text-neutral-40">
                We are looking for a skilled and reliable Painter to join our
                construction team. In this role, you will be responsible for
                applying paint, stain, and other finishes to various surfaces,
                including walls, ceilings, and exteriors of buildings.
              </p>
            </div>

            {/* responsibilities */}
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border border-primary-30 bg-white p-[1.5rem]">
              <h2 className="text-Medium-Title-Medium text-primary-10">
                Responsibilities
              </h2>
              <p className="text-Regular-Body-Large text-neutral-40">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde
                officiis neque ab sit sunt iste possimus. Asperiores quae culpa
                delectus incidunt consectetur pariatur soluta corrupti veniam,
                iste ut expedita minima ratione earum dicta libero cum impedit
                nam inventore, repellendus quaerat?
              </p>
            </div>

            {/* Requirements */}
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border border-primary-30 bg-white p-[1.5rem]">
              <h2 className="text-Medium-Title-Medium text-primary-10">
                Requirements
              </h2>
              <p className="text-Regular-Body-Large text-neutral-40">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora
                totam laudantium quam beatae tempore, nemo deserunt ex veniam a
                laborum aspernatur quasi repudiandae, debitis odit quidem eos
                nostrum? Aperiam, facilis?
              </p>
            </div>

            {/* Qualificaions */}
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border border-primary-30 bg-white p-[1.5rem]">
              <h2 className="text-Medium-Title-Medium text-primary-10">
                Qualifications
              </h2>
              <ul className="flex h-auto w-full flex-col gap-[0.5rem]">
                <li className="flex flex-row gap-[0.5rem] text-Regular-Body-Large text-neutral-40">
                  <span>
                    <img src="/images/checkbox.svg" />
                  </span>
                  Proven experience in painting for residential, commercial, or
                  industrial construction projects.
                </li>
                <li className="flex flex-row gap-[0.5rem] text-Regular-Body-Large text-neutral-40">
                  <span>
                    <img src="/images/checkbox.svg" />
                  </span>
                  Expertise in specialty coatings, including epoxy, faux
                  finishes, and textured coatings.
                </li>
                <li className="flex flex-row gap-[0.5rem] text-Regular-Body-Large text-neutral-40">
                  <span>
                    <img src="/images/checkbox.svg" />
                  </span>
                  Knowledge of eco-friendly and low-VOC paints, as well as
                  sustainable painting practices
                </li>
              </ul>
            </div>

            {/* Compesation*/}
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border border-primary-30 bg-white p-[1.5rem]">
              <h2 className="text-Medium-Title-Medium text-primary-10">
                Compensation
              </h2>
              <ul className="flex h-auto w-full flex-col gap-[0.5rem]">
                <li className="flex flex-row gap-[0.5rem] text-Regular-Body-Large text-neutral-40">
                  <span>
                    <img src="/images/checkbox.svg" />
                  </span>
                  Salary: N200,000 monthly with additional benefits
                </li>
              </ul>
            </div>
          </div>

          {/* buttons */}
          <div className="flex w-full flex-row items-center justify-between gap-[1rem]">
            <Button
              type="button"
              onClick={() => setIsApplyForJob(true)}
              className="flex w-full border border-primary-40 bg-white text-primary-40"
            >
              <Send className="h-[1.25rem] w-[1.25rem]" />
              Apply for this Job
            </Button>

            <Button
              onClick={() => setIsOverlay(false)}
              className="flex h-auto w-full"
            >
              <Bookmark className="h-[1.25rem] w-[1.25rem] text-white" />
              Save for Later
            </Button>
          </div>
        </div>
      ) : (
        <ApplyForJob setIsApplyForJob={setIsApplyForJob} />
      )}
    </div>
  );
};

export default JobDetails;
