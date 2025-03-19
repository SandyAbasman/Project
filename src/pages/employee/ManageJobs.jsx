/* eslint-disable react/prop-types */
import { CheckIcon, Dot, X } from "lucide-react";
import PageTitle from "../../components/PageTitle";

// import { EllipsisVertical, Plus } from "lucide-react";

import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Button from "../../components/Button";
import { useState } from "react";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

const ManageJobs = () => {
  const [isStatus, setIsStatus] = useState(false);
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />

      <PageTitle
        tittle="Manage Your Applications"
        subTitle="Track  your progress, follow up on job opportunities, and stay organized - all in one place."
      />

      <Tabs defaultIndex={0} className="flex h-auto w-full flex-col gap-[2rem]">
        <TabList className="flex h-auto w-[100%] flex-row items-center justify-start gap-[1rem]">
          <Tab
            selectedClassName="rounded-[6.25rem]  bg-[#466804] text-white outline-none"
            className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            All Application
          </Tab>
          <Tab
            selectedClassName="rounded-[6.25rem]  bg-[#466804] text-white outline-none"
            className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Pending
          </Tab>
          <Tab
            selectedClassName="rounded-[6.25rem]  bg-[#466804] text-white outline-none"
            className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Shortlisted
          </Tab>
          <Tab
            selectedClassName="rounded-[6.25rem]  bg-[#466804] text-white outline-none"
            className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Hired
          </Tab>
          <Tab
            selectedClassName="rounded-[6.25rem]  bg-[#466804] text-white outline-none"
            className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Rejected
          </Tab>
          <Tab
            selectedClassName="rounded-[6.25rem]  bg-[#466804] text-white outline-none"
            className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Saved Jobs
          </Tab>
        </TabList>

        {/* All applications*/}
        <TabPanel>
          {!isStatus ? (
            <div className="flex h-auto w-full flex-col gap-[2rem]">
              <JobCard setIsStatus={setIsStatus} status={"shortlisted  "} />
              <JobCard setIsStatus={setIsStatus} status={"shortlisted "} />
            </div>
          ) : (
            <SuccessOverlay setIsStatus={setIsStatus} />
          )}
        </TabPanel>

        {/*  Pending */}
        <TabPanel>
          {!isStatus ? (
            <div className="flex h-auto w-full flex-col gap-[2rem]">
              <JobCard setIsStatus={setIsStatus} status={"Pending "} />
              <JobCard setIsStatus={setIsStatus} status={"Pending "} />
            </div>
          ) : (
            <SuccessOverlay setIsStatus={setIsStatus} />
          )}
        </TabPanel>

        {/* shortlisted */}
        <TabPanel>
          {!isStatus ? (
            <div className="flex h-auto w-full flex-col gap-[2rem]">
              <JobCard setIsStatus={setIsStatus} status={"shortlisted"} />
              <JobCard setIsStatus={setIsStatus} status={"shortlisted"} />
            </div>
          ) : (
            <SuccessOverlay setIsStatus={setIsStatus} />
          )}
        </TabPanel>

        {/* hired */}
        <TabPanel>
          {!isStatus ? (
            <div className="flex h-auto w-full flex-col gap-[2rem]">
              <JobCard setIsStatus={setIsStatus} status={"Hired"} />
              <JobCard setIsStatus={setIsStatus} status={"Hired"} />
            </div>
          ) : (
            <SuccessOverlay setIsStatus={setIsStatus} />
          )}
        </TabPanel>

        {/* rejected */}
        <TabPanel>
          {!isStatus ? (
            <div className="flex h-auto w-full flex-col gap-[2rem]">
              <JobCard setIsStatus={setIsStatus} status={"rejected"} />
              <JobCard setIsStatus={setIsStatus} status={"rejected"} />
            </div>
          ) : (
            <SuccessOverlay setIsStatus={setIsStatus} />
          )}
        </TabPanel>

        {/* saved jobs */}
        <TabPanel>
          <div className="flex h-auto w-full flex-col gap-[2rem]">
            <JobCard setIsStatus={setIsStatus} status={"active"}>
              <div>
                <div className="flex h-auto w-full items-center justify-start gap-[0.44rem] text-Regular-Body-Large text-neutral-40">
                  <p>
                    Posted: <span className="text-neutral-10">1/11/2014</span>
                  </p>
                  <Dot />
                  <p>
                    Deadline:
                    <span className="text-neutral-10">12/11/2024 </span>
                  </p>
                </div>
                <div className="flex items-center justify-end gap-[1.88rem] py-[0.5rem]">
                  {/* Submit Button - Ensure type="submit" */}
                  <Button className="flex">Apply Now</Button>
                  <Button
                    type="button"
                    className="flex border border-primary-40 bg-white text-primary-40"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </JobCard>
            <JobCard setIsStatus={setIsStatus} status={"Expired"}>
              <div>
                <div className="flex h-auto w-full items-center justify-start gap-[0.44rem] text-Regular-Body-Large text-neutral-40">
                  <p>
                    Posted: <span className="text-neutral-10">1/11/2014</span>
                  </p>
                  <Dot />
                  <p>
                    Deadline:
                    <span className="text-neutral-10">12/11/2024 </span>
                  </p>
                </div>
                <div className="flex items-center justify-end gap-[1.88rem] py-[0.5rem]">
                  {/* Submit Button - Ensure type="submit" */}
                  <Button className="flex">Apply Now</Button>
                  <Button
                    type="button"
                    className="flex border border-primary-40 bg-white text-primary-40"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </JobCard>
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ManageJobs;

const JobCard = ({ status, children, setIsStatus }) => {
  return (
    <div className="flex h-auto w-full flex-col gap-[2rem] self-stretch rounded-[1rem] bg-white p-[1.5rem]">
      <div className="flex items-start justify-between self-stretch">
        <div className="flex h-auto w-[18.125rem] flex-col items-start gap-[1.125rem]">
          <div className="flex flex-col gap-[0.5rem]">
            <h3 className="text-center text-Medium-Title-Large text-primary-10">
              Structural Engineer
            </h3>
            <p className="text-Regular-Body-Large text-neutral-20">
              BuildPro Solutions
            </p>
          </div>
          <div className="flex h-auto w-full flex-col gap-[0.5rem] text-Regular-Body-Large text-neutral-40">
            <p>Location: Lagos, Nigeria</p>
            <p>Salary: N400,000-N500,000</p>
            <p>Applied: 05/11/2024</p>
          </div>
        </div>

        <div className="h-auto w-fit">
          <span className="rounded-[6.25rem] bg-accent-95 px-[1.5rem] py-[0.75rem] text-accent-20">
            {status}
          </span>
        </div>
      </div>
      <p
        onClick={() => setIsStatus(true)}
        className="cursor-pointer text-start text-Semi-bold-Title-Medium text-primary-40 underline"
      >
        View Details
      </p>
      {children}
    </div>
  );
};

const SuccessOverlay = ({ setIsStatus }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 top-0 flex h-screen w-full flex-row items-start justify-center bg-[#93939380]/40 py-[1rem]">
      <div className="my-auto flex h-auto w-[70%] shrink-0 flex-col items-start gap-[2rem] self-stretch rounded-[1rem] bg-primary-20 p-[3.75rem]">
        <div className="flex h-auto w-full flex-row items-center justify-between border-b border-primary-60 pb-[2rem] text-white">
          <h2 className="text-Medium-Headline-Small">Application Details</h2>
          <X
            onClick={() => setIsStatus(false)}
            className="h-[1.25rem] w-[1.25rem] cursor-pointer"
          />
        </div>

        <div className="flex h-auto w-full flex-col gap-[3.75rem] text-white">
          <div className="flex h-auto w-full flex-col gap-[1.88rem]">
            <div className="flex h-auto w-full flex-col gap-[0.5rem]">
              <h2 className="text-Medium-Title-Large text-neutral-70">
                Status
              </h2>
              <p className="text-Regular-Body-Large text-primary-98">
                Good news! You’ve been shortlisted for the next phase.
              </p>
            </div>

            <div className="flex h-auto w-full flex-col gap-[1rem]">
              <h3 className="text-Medium-Title-Large text-neutral-70">
                Timeline
              </h3>

              <div className="flex h-auto w-full flex-col gap-[1rem]">
                <div className="flex h-auto w-full items-center justify-between">
                  <p className="flex justify-start gap-[0.5rem]">
                    <CheckIcon /> Application successfully submitted
                  </p>
                  <p>26/10/2024</p>
                </div>
                <div className="flex h-auto w-full items-center justify-between">
                  <p className="flex justify-start gap-[0.5rem]">
                    <CheckIcon /> Application successfully submitted
                  </p>
                  <p>26/10/2024</p>
                </div>
                <div className="flex h-auto w-full items-center justify-between">
                  <p className="flex justify-start gap-[0.5rem]">
                    <CheckIcon /> Application successfully submitted
                  </p>
                  <p>26/10/2024</p>
                </div>
              </div>
            </div>
          </div>

          {/* buttton */}
          <div className="h-auto w-full">
            <Button onClick={() => setIsStatus(false)} className={"w-full"}>
              Withdraw Application
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
