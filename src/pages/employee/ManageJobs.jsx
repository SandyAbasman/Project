/* eslint-disable react/prop-types */
import { Clock, CircleCheck, CheckCircle, X } from "lucide-react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Button from "../../components/Button";
import { useEffect, useState } from "react";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import {
  useManageEmployeeJobsMutation,
  useGetSavedJobsQuery,
  useLazySaveEmployeeJobsQuery,
  useWithdrawApplicationMutation,
} from "../../redux/employeeSlice";
import JobCard from "../../components/employee/saved-jobs-card";
import Loading from "../../components/Loading";

import { toast, ToastContainer } from "react-toastify";

const ManageJobs = () => {
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const [
    getManageJobsData,
    { data: userJobs, isLoading, refetch: refetchManageJobs },
  ] = useManageEmployeeJobsMutation();

  const { data: savedJobs, refetch: refetchSavedJobs } = useGetSavedJobsQuery();

  const [
    triggerSaveJob,
    { data: savedJobsState, isLoading: loadingSavedJobs },
  ] = useLazySaveEmployeeJobsQuery();

  useEffect(() => {
    if (selectedTab === 5) {
      refetchSavedJobs(0);
    } else {
      getManageJobsData(0).unwrap();
    }
  }, [selectedTab, getManageJobsData, refetchSavedJobs, triggerSaveJob]);

  // console.log(savedJobs);

  const renderNoApplicationsMessage = (title) => (
    <div className="h-full w-full py-10 text-center text-lg text-neutral-50">
      <p className="mb-4">
        You have no {title} {title === "saved" ? "jobs" : "job applications"}
      </p>
      <a
        href="/employee/dashboard"
        className="rounded-full bg-primary-40 px-6 py-2 text-lg text-white transition-colors hover:bg-primary-30"
      >
        Browse Jobs
      </a>
    </div>
  );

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

      <Tabs
        selectedIndex={selectedTab}
        onSelect={setSelectedTab}
        defaultIndex={0}
        className="w-full"
      >
        <TabList className="scrollbar-hide flex w-full overflow-x-auto text-nowrap pb-2">
          {[
            "All Applications",
            "Pending",
            "Shortlisted",
            "Hired",
            "Rejected",
            "Saved Jobs",
          ].map((tab) => (
            <Tab
              key={tab}
              selectedClassName="rounded-full bg-[#466804] text-white"
              className="mx-1 flex min-w-[120px] items-center justify-center rounded-full border border-primary-40 px-[1.5rem] py-[0.375rem] text-Medium-Body-Small text-primary-40 outline-none ring-0 hover:cursor-pointer md:text-Medium-Body-Large"
            >
              {tab}
            </Tab>
          ))}
        </TabList>
        {isLoading ? (
          <div className="mt-12 flex justify-center">
            <Loading />
          </div>
        ) : (
          <>
            {/* All Applications */}
            <TabPanel>
              <div className="mt-4 flex w-full flex-col gap-4">
                {userJobs?.length > 0
                  ? userJobs.map((application) => (
                      <ApplicationCard
                        key={application.id}
                        application={application}
                        onClick={() => setSelectedApplication(application)}
                      />
                    ))
                  : renderNoApplicationsMessage("")}
              </div>
            </TabPanel>

            {/* Pending */}
            <TabPanel>
              <div className="mt-4 flex w-full flex-col gap-4">
                {userJobs?.filter((app) => app.status === "pending").length > 0
                  ? userJobs
                      .filter((app) => app.status === "pending")
                      .map((application) => (
                        <ApplicationCard
                          key={application.id}
                          application={application}
                          onClick={() => setSelectedApplication(application)}
                        />
                      ))
                  : renderNoApplicationsMessage("pending")}
              </div>
            </TabPanel>

            {/* Shortlisted */}
            <TabPanel>
              <div className="mt-4 flex w-full flex-col gap-4">
                {userJobs?.filter((app) => app.status === "shortlisted")
                  .length > 0
                  ? userJobs
                      .filter((app) => app.status === "shortlisted")
                      .map((application) => (
                        <ApplicationCard
                          key={application.id}
                          application={application}
                          onClick={() => setSelectedApplication(application)}
                        />
                      ))
                  : renderNoApplicationsMessage("shortlisted")}
              </div>
            </TabPanel>

            {/* Hired */}
            <TabPanel>
              <div className="mt-4 flex w-full flex-col gap-4">
                {userJobs?.filter((app) => app.status === "hired").length > 0
                  ? userJobs
                      .filter((app) => app.status === "hired")
                      .map((application) => (
                        <ApplicationCard
                          key={application.id}
                          application={application}
                          onClick={() => setSelectedApplication(application)}
                        />
                      ))
                  : renderNoApplicationsMessage("hired")}
              </div>
            </TabPanel>

            {/* Rejected */}
            <TabPanel>
              <div className="mt-4 flex w-full flex-col gap-4">
                {userJobs?.filter((app) => app.status === "rejected").length > 0
                  ? userJobs
                      .filter((app) => app.status === "rejected")
                      .map((application) => (
                        <ApplicationCard
                          key={application.id}
                          application={application}
                          onClick={() => setSelectedApplication(application)}
                        />
                      ))
                  : renderNoApplicationsMessage("rejected")}
              </div>
            </TabPanel>

            {/* saved jobs */}
            <TabPanel className="mt-4 grid gap-6">
              {savedJobs?.length > 0 ? (
                savedJobs.map((job) => (
                  <JobCard
                    savedJobsState={savedJobsState}
                    triggerSaveJob={triggerSaveJob}
                    key={job?.id}
                    job={job}
                    loadingSavedJobs={loadingSavedJobs}
                    refetchSavedJobs={refetchSavedJobs}
                  />
                ))
              ) : loadingSavedJobs ? (
                <Loading />
              ) : (
                renderNoApplicationsMessage("saved")
              )}
            </TabPanel>
          </>
        )}
      </Tabs>

      {selectedApplication && (
        <ApplicationDetailsOverlay
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
          refetchManageJobs={refetchManageJobs}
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
            {application.job.title}
          </h3>
          <p className="text-Regular-Body-Small text-neutral-20 md:text-Regular-Body-Large">
            {application.job.user.company_name}
          </p>
          <div className="mt-2 space-y-1 text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
            <p>Location: {application.job.location}</p>
            <p>
              Salary: {application.job.salary_range_min} -{" "}
              {application.job.salary_range_max}
            </p>
            <p>
              Applied: {new Date(application.created_at).toLocaleDateString()}
            </p>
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

// const ApplicationDetailsOverlay = ({
//   application,
//   onClose,
//   refetchManageJobs,
// }) => {
//   // console.log(application);

//   const [withdrawApplication, { isLoading }] = useWithdrawApplicationMutation();
//   const notify = () => toast("Application withdrawn successfully");

//   const handleWithdraw = async () => {
//     try {
//       const response = await withdrawApplication({
//         application_id: application.id,
//       }).unwrap();

//       console.log(response);
//       refetchManageJobs;
//       notify();
//     } catch (error) {
//       // Optional: Add error handling (e.g., show error message)
//       console.error("Failed to withdraw application:", error);
//     }
//   };

//   const close = () => {
//     onClose();
//     // refetchManageJobs(0);
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 p-4">
//       <div className="flex w-full max-w-2xl flex-col rounded-[1rem] bg-primary-20 p-6 text-white md:p-8">
//         <div className="flex items-center justify-between border-b border-primary-60 pb-4">
//           <h2 className="text-Medium-Headline-Small">Application Details</h2>
//           <X onClick={() => close()} className="h-6 w-6 cursor-pointer" />
//         </div>

//         <div className="space-y-6 pt-4">
//           <div>
//             <h3 className="text-Medium-Title-Large text-neutral-70">Status</h3>
//             <p className="text-Regular-Body-Large text-primary-98">
//               {application.status === "shortlisted"
//                 ? "Good news! You've been shortlisted for the next phase."
//                 : application.status === "hired"
//                   ? "Good news! You've been hired for the next phase."
//                   : "Your application is yet to be reviewed"}
//             </p>
//           </div>

//           <div>
//             <h3 className="text-Medium-Title-Large text-neutral-70">
//               Timeline
//             </h3>
//             <div className="space-y-3 pt-2">
//               {application.logs.map((item, index) => {
//                 const formattedDate = new Date(
//                   item.created_at,
//                 ).toLocaleDateString("en-GB", {
//                   day: "2-digit",
//                   month: "2-digit",
//                   year: "numeric",
//                 });

//                 let StatusIndicator;
//                 if (item.text.includes("pending")) {
//                   StatusIndicator = CircleCheck;
//                 } else if (item.text.includes("reviewed")) {
//                   StatusIndicator = Clock;
//                 } else if (item.text.includes("shortlisted")) {
//                   StatusIndicator = CheckCircle;
//                 } else {
//                   StatusIndicator = CircleCheck;
//                 }

//                 return (
//                   <div key={item.id} className="flex items-center gap-2">
//                     <div className="flex flex-col items-center pt-1">
//                       <StatusIndicator className="h-5 w-5 text-neutral-70" />
//                     </div>
//                     <div className="flex-1">
//                       <div className="flex items-center justify-between">
//                         <span className="text-neutral-70">{item.text}</span>
//                         <span className="text-neutral-70">{formattedDate}</span>
//                       </div>
//                       {index < application.logs.length - 1 && (
//                         <div className="ml-2 mt-1 h-4 border-l border-neutral-30"></div>
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//           <ToastContainer />
//           <Button onClick={handleWithdraw} className="w-full">
//             {isLoading ? "Withdrawing..." : "Withdraw Application"}
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// };

const ApplicationDetailsOverlay = ({
  application,
  onClose,
  refetchManageJobs,
}) => {
  const [withdrawApplication, { isLoading }] = useWithdrawApplicationMutation();

  const handleWithdraw = async () => {
    try {
      const response = await withdrawApplication({
        application_id: application.id,
      }).unwrap();
      console.log(response);

      toast.success("Application withdrawn successfully", {
        onClose: () => {
          refetchManageJobs();
          onClose();
        },
        autoClose: 2000,
        hideProgressBar: true,
      });
    } catch (error) {
      console.error("Failed to withdraw application:", error);
      toast.error(
        error.data?.message ||
          "Failed to withdraw application. Please try again.",
        {
          autoClose: 3000,
          hideProgressBar: true,
        },
      );
    }
  };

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
                  : "Your application is yet to be reviewed"}
            </p>
          </div>

          <div>
            <h3 className="text-Medium-Title-Large text-neutral-70">
              Timeline
            </h3>
            <div className="space-y-3 pt-2">
              {application.logs.map((item, index) => {
                const formattedDate = new Date(
                  item.created_at,
                ).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                });

                let StatusIndicator;
                if (item.text.includes("pending")) {
                  StatusIndicator = CircleCheck;
                } else if (item.text.includes("reviewed")) {
                  StatusIndicator = Clock;
                } else if (item.text.includes("shortlisted")) {
                  StatusIndicator = CheckCircle;
                } else {
                  StatusIndicator = CircleCheck;
                }

                return (
                  <div key={item.id} className="flex items-center gap-2">
                    <div className="flex flex-col items-center pt-1">
                      <StatusIndicator className="h-5 w-5 text-neutral-70" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-neutral-70">{item.text}</span>
                        <span className="text-neutral-70">{formattedDate}</span>
                      </div>
                      {index < application.logs.length - 1 && (
                        <div className="ml-2 mt-1 h-4 border-l border-neutral-30"></div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <ToastContainer />
          <Button
            onClick={handleWithdraw}
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? "Withdrawing..." : "Withdraw Application"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ManageJobs;
