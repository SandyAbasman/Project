/* eslint-disable react/prop-types */
import { CheckIcon, X } from "lucide-react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Button from "../../components/Button";
import { useState } from "react";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

// Mock data for applications
const mockApplications = [
  {
    id: 1,
    title: "Structural Engineer",
    company: "BuildPro Solutions",
    location: "Lagos, Nigeria",
    salary: "N400,000-N500,000",
    appliedDate: "05/11/2024",
    status: "shortlisted",
    timeline: [
      { date: "26/10/2024", event: "Application submitted" },
      { date: "28/10/2024", event: "Under review" },
      { date: "01/11/2024", event: "Shortlisted" },
    ],
  },
  {
    id: 2,
    title: "Construction Manager",
    company: "City Builders Ltd",
    location: "Abuja, Nigeria",
    salary: "N500,000-N600,000",
    appliedDate: "04/11/2024",
    status: "pending",
    timeline: [
      { date: "24/10/2024", event: "Application submitted" },
      { date: "26/10/2024", event: "Under initial review" },
    ],
  },
  {
    id: 2,
    title: "Construction Manager",
    company: "City Builders Ltd",
    location: "Abuja, Nigeria",
    salary: "N500,000-N600,000",
    appliedDate: "04/11/2024",
    status: "pending",
    timeline: [
      { date: "24/10/2024", event: "Application submitted" },
      { date: "26/10/2024", event: "Under initial review" },
    ],
  },
  {
    id: 2,
    title: "Construction Manager",
    company: "City Builders Ltd",
    location: "Abuja, Nigeria",
    salary: "N500,000-N600,000",
    appliedDate: "04/11/2024",
    status: "shortlisted",
    timeline: [
      { date: "24/10/2024", event: "Application submitted" },
      { date: "26/10/2024", event: "Under initial review" },
    ],
  },
  {
    id: 2,
    title: "Construction Manager",
    company: "City Builders Ltd",
    location: "Abuja, Nigeria",
    salary: "N500,000-N600,000",
    appliedDate: "04/11/2024",
    status: "hired",
    timeline: [
      { date: "24/10/2024", event: "Application submitted" },
      { date: "26/10/2024", event: "Under initial review" },
    ],
  },
  {
    id: 2,
    title: "Construction Manager",
    company: "City Builders Ltd",
    location: "Abuja, Nigeria",
    salary: "N500,000-N600,000",
    appliedDate: "04/11/2024",
    status: "rejected",
    timeline: [
      { date: "24/10/2024", event: "Application submitted" },
      { date: "26/10/2024", event: "Under initial review" },
    ],
  },
];

const ManageJobs = () => {
  const [selectedApplication, setSelectedApplication] = useState(null);

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit p-[0.5rem] md:p-6">
      <EmployeeUpperLayout />

      <div className="item-start flex w-full flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
        <h2
          className={`text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large`}
        >
          Manage Your Applications
        </h2>
        <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
          Track your progress, follow up on job opportunities, and stay
          organized - all in one place.
        </p>
      </div>

      <Tabs defaultIndex={0} className="w-full">
        <TabList className="scrollbar-hide flex w-full overflow-x-auto text-nowrap pb-2">
          {[
            "All Application",
            "Pending",
            "Shortlisted",
            "Hired",
            "Rejected",
            " Saved Jobs",
          ].map((tab) => (
            <Tab
              key={tab}
              selectedClassName="rounded-full bg-[#466804] text-white"
              className="mx-1 flex min-w-[120px] items-center justify-center rounded-full border border-primary-40 px-[1.5rem] py-[0.375rem] text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:text-Medium-Body-Large"
            >
              {tab}
            </Tab>
          ))}
        </TabList>

        {/* All Applications */}
        <TabPanel>
          <div className="mt-4 flex w-full flex-col gap-4">
            {mockApplications.map((application) => (
              <ApplicationCard
                key={application.id}
                application={application}
                onClick={() => setSelectedApplication(application)}
              />
            ))}
          </div>
        </TabPanel>

        {/* Other status panels */}
        <TabPanel>
          <div className="mt-4 flex w-full flex-col gap-4">
            {mockApplications
              .filter((app) => app.status === "pending")
              .map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onClick={() => setSelectedApplication(application)}
                />
              ))}
          </div>
        </TabPanel>
        <TabPanel>
          {" "}
          <div className="mt-4 flex w-full flex-col gap-4">
            {mockApplications
              .filter((app) => app.status === "shortlisted")
              .map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onClick={() => setSelectedApplication(application)}
                />
              ))}
          </div>
        </TabPanel>
        <TabPanel>
          {" "}
          <div className="mt-4 flex w-full flex-col gap-4">
            {mockApplications
              .filter((app) => app.status === "hired")
              .map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onClick={() => setSelectedApplication(application)}
                />
              ))}
          </div>
        </TabPanel>
        <TabPanel>
          <div className="mt-4 flex w-full flex-col gap-4">
            {mockApplications
              .filter((app) => app.status === "rejected")
              .map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onClick={() => setSelectedApplication(application)}
                />
              ))}
          </div>
        </TabPanel>
      </Tabs>

      {selectedApplication && (
        <ApplicationDetailsOverlay
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
        />
      )}
    </div>
  );
};

const ApplicationCard = ({ application, onClick }) => {
  return (
    <div className="flex w-full flex-col gap-4 rounded-[1rem] bg-white p-[1rem] md:p-6">
      <div className="flex flex-row items-start justify-between">
        <div className="flex-1">
          <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
            {application.title}
          </h3>
          <p className="text-Regular-Body-Small text-neutral-20 md:text-Regular-Body-Large">
            {application.company}
          </p>
          <div className="mt-2 space-y-1 text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
            <p>Location: {application.location}</p>
            <p>Salary: {application.salary}</p>
            <p>Applied: {application.appliedDate}</p>
          </div>
        </div>

        <div className="mt-4 md:mt-0">
          <span
            className={`rounded-full px-2 py-1 text-Medium-Body-Small md:px-4 md:py-2 md:text-Medium-Body-Medium ${
              application.status === "shortlisted"
                ? "bg-[#B0CCCC] text-[#131F1F]"
                : application.status === "pending"
                  ? "text-[#5B1C00)] bg-[#FFEBDB]"
                  : application.status === "rejected"
                    ? "bg-[#FFEAE4] text-[#990009]"
                    : application.status === "hired"
                      ? "bg-[#C6ECCF] text-[#00230C]"
                      : " "
            }`}
          >
            {application.status}
          </span>
        </div>
      </div>

      <button
        onClick={onClick}
        className="self-start text-Semi-bold-Title-Small text-primary-40 underline md:text-Semi-bold-Title-Medium"
      >
        View Details
      </button>
    </div>
  );
};

const ApplicationDetailsOverlay = ({ application, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 p-4">
      <div className="flex w-full max-w-2xl flex-col rounded-[1rem] bg-primary-20 p-6 text-white md:p-8">
        <div className="flex items-center justify-between border-b border-primary-60 pb-4">
          <h2 className="text-Medium-Headline-Small">Application Details</h2>
          <X onClick={onClose} className="h-6 w-6 cursor-pointer" />
        </div>

        <div className="space-y-6 pt-4">
          <div>
            <h3 className="text-Medium-Title-Large text-neutral-70">Status</h3>
            <p className="text-Regular-Body-Large text-primary-98">
              {application.status === "shortlisted"
                ? "Good news! You've been shortlisted for the next phase."
                : application.status === "hired"
                  ? "Good news! You've been hired for the next phase."
                  : " Sorry you have been rejected for this role "}
            </p>
          </div>

          <div>
            <h3 className="text-Medium-Title-Large text-neutral-70">
              Timeline
            </h3>
            <div className="space-y-3 pt-2">
              {application.timeline.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckIcon className="h-5 w-5" />
                    <span>{item.event}</span>
                  </div>
                  <span>{item.date}</span>
                </div>
              ))}
            </div>
          </div>

          <Button onClick={onClose} className="w-full">
            Withdraw Application
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ManageJobs;
