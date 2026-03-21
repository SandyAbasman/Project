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
import { toast } from "react-toastify";
import {
  getApiErrorMessage,
  getApiSuccessMessage,
} from "../../utils/actOnJobOfferErrorToast";
import { HiredModal } from "../../components/hired-modal";
import UpcomingStyleEmptyState from "../../components/employee/UpcomingStyleEmptyState";
import PageTitle from "../../components/PageTitle";

const APPLICATIONS_PAGE_SIZE = 10;

const MANAGE_JOBS_EMPTY_COPY = {
  all: {
    title: "No Applications Yet",
    description:
      "You don't have any job applications yet. Browse jobs and apply — they'll show up here.",
  },
  pending: {
    title: "No Pending Applications",
    description:
      "You don't have any applications awaiting a response. New submissions will appear here.",
  },
  shortlisted: {
    title: "No Shortlisted Applications",
    description:
      "You're not shortlisted for any roles yet. Keep applying to see updates here.",
  },
  hired: {
    title: "No Hired Roles Yet",
    description:
      "When an employer hires you, those roles will be listed in this tab.",
  },
  rejected: {
    title: "No Rejected Applications",
    description:
      "You don't have any rejected applications in this view.",
  },
  saved: {
    title: "No Saved Jobs Yet",
    description:
      "Jobs you save from search will show up here so you can review them anytime.",
  },
};
const SAVED_JOBS_PAGE_SIZE = 10;

const normalizeAcceptanceStatus = (status) =>
  String(status ?? "").toLowerCase().trim();

/** Offer already accepted or rejected — no “Take action” */
const isHireOfferResolved = (acceptanceStatus) => {
  const s = normalizeAcceptanceStatus(acceptanceStatus);
  return s === "accepted" || s === "rejected";
};

const ManageJobs = () => {
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const [hiredModalApplication, setHiredModalApplication] = useState(null);
  const [applicationsPage, setApplicationsPage] = useState(0);
  const [savedJobsPage, setSavedJobsPage] = useState(0);

  const [getManageJobsData, { data: userJobsResponse, isLoading }] =
    useManageEmployeeJobsMutation();

  const userJobs = Array.isArray(userJobsResponse)
    ? userJobsResponse
    : (userJobsResponse?.results ?? userJobsResponse?.data ?? []);

  const applicationsTotal =
    typeof userJobsResponse?.count === "number"
      ? userJobsResponse.count
      : typeof userJobsResponse?.total === "number"
        ? userJobsResponse.total
        : null;
  const applicationsTotalPages =
    applicationsTotal != null
      ? Math.max(1, Math.ceil(applicationsTotal / APPLICATIONS_PAGE_SIZE))
      : null;
  const applicationsHasNext =
    applicationsTotalPages != null
      ? applicationsPage < applicationsTotalPages - 1
      : (userJobs?.length ?? 0) >= APPLICATIONS_PAGE_SIZE;
  const applicationsHasPrev = applicationsPage > 0;

  const { data: savedJobsResponse, refetch: refetchSavedJobs } =
    useGetSavedJobsQuery(selectedTab === 5 ? savedJobsPage : 0);
  const savedJobs = Array.isArray(savedJobsResponse)
    ? savedJobsResponse
    : (savedJobsResponse?.results ?? savedJobsResponse?.data ?? []);

  const savedJobsTotal =
    typeof savedJobsResponse?.count === "number"
      ? savedJobsResponse.count
      : typeof savedJobsResponse?.total === "number"
        ? savedJobsResponse.total
        : null;
  const savedJobsTotalPages =
    savedJobsTotal != null
      ? Math.max(1, Math.ceil(savedJobsTotal / SAVED_JOBS_PAGE_SIZE))
      : null;
  const savedJobsHasNext =
    savedJobsTotalPages != null
      ? savedJobsPage < savedJobsTotalPages - 1
      : (savedJobs?.length ?? 0) >= SAVED_JOBS_PAGE_SIZE;
  const savedJobsHasPrev = savedJobsPage > 0;

  const [
    triggerSaveJob,
    { data: savedJobsState, isLoading: loadingSavedJobs },
  ] = useLazySaveEmployeeJobsQuery();

  useEffect(() => {
    if (selectedTab !== 5) {
      getManageJobsData(applicationsPage).unwrap().catch(() => {});
    }
  }, [selectedTab, applicationsPage, getManageJobsData]);

  const handleTabSelect = (index) => {
    setSelectedTab(index);
    if (index === 5) setSavedJobsPage(0);
    else setApplicationsPage(0);
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit p-[0.5rem]">
      <EmployeeUpperLayout />

      <PageTitle
        tittle="Manage Your Applications"
        subTitle="Track your progress, follow up on job opportunities, and stay organized - all in one place."
      />

      <Tabs
        selectedIndex={selectedTab}
        onSelect={handleTabSelect}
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
              className="mx-1 flex min-w-[120px] items-center justify-center rounded-full border border-primary-40 px-[1.5rem] py-[0.375rem] text-Medium-Body-Small text-primary-40 outline-none ring-0 transition-colors duration-200 hover:cursor-pointer hover:bg-primary-40 hover:text-white md:text-Medium-Body-Large"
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
                        onOpenHiredOffer={setHiredModalApplication}
                      />
                    ))
                  : (
                      <UpcomingStyleEmptyState
                        title={MANAGE_JOBS_EMPTY_COPY.all.title}
                        description={MANAGE_JOBS_EMPTY_COPY.all.description}
                      />
                    )}
              </div>
              {selectedTab < 5 && (applicationsHasNext || applicationsHasPrev) && (
                <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                  <Button
                    type="button"
                    disabled={!applicationsHasPrev}
                    onClick={() => setApplicationsPage((p) => Math.max(0, p - 1))}
                    variant="outline"
                  >
                    Previous
                  </Button>
                  <span className="font-inter text-Regular-Body-Small text-neutral-40">
                    Page {applicationsPage + 1}
                    {applicationsTotalPages != null ? ` of ${applicationsTotalPages}` : ""}
                  </span>
                  <Button
                    type="button"
                    disabled={!applicationsHasNext}
                    onClick={() => setApplicationsPage((p) => p + 1)}
                    variant="outline"
                  >
                    Next
                  </Button>
                </div>
              )}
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
                  : (
                      <UpcomingStyleEmptyState
                        title={MANAGE_JOBS_EMPTY_COPY.pending.title}
                        description={MANAGE_JOBS_EMPTY_COPY.pending.description}
                      />
                    )}
              </div>
              {selectedTab < 5 && (applicationsHasNext || applicationsHasPrev) && (
                <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                  <Button
                    type="button"
                    disabled={!applicationsHasPrev}
                    onClick={() => setApplicationsPage((p) => Math.max(0, p - 1))}
                    variant="outline"
                  >
                    Previous
                  </Button>
                  <span className="font-inter text-Regular-Body-Small text-neutral-40">
                    Page {applicationsPage + 1}
                    {applicationsTotalPages != null ? ` of ${applicationsTotalPages}` : ""}
                  </span>
                  <Button
                    type="button"
                    disabled={!applicationsHasNext}
                    onClick={() => setApplicationsPage((p) => p + 1)}
                    variant="outline"
                  >
                    Next
                  </Button>
                </div>
              )}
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
                          onOpenHiredOffer={setHiredModalApplication}
                        />
                      ))
                  : (
                      <UpcomingStyleEmptyState
                        title={MANAGE_JOBS_EMPTY_COPY.shortlisted.title}
                        description={
                          MANAGE_JOBS_EMPTY_COPY.shortlisted.description
                        }
                      />
                    )}
              </div>
              {selectedTab < 5 && (applicationsHasNext || applicationsHasPrev) && (
                <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                  <Button
                    type="button"
                    disabled={!applicationsHasPrev}
                    onClick={() => setApplicationsPage((p) => Math.max(0, p - 1))}
                    variant="outline"
                  >
                    Previous
                  </Button>
                  <span className="font-inter text-Regular-Body-Small text-neutral-40">
                    Page {applicationsPage + 1}
                    {applicationsTotalPages != null ? ` of ${applicationsTotalPages}` : ""}
                  </span>
                  <Button
                    type="button"
                    disabled={!applicationsHasNext}
                    onClick={() => setApplicationsPage((p) => p + 1)}
                    variant="outline"
                  >
                    Next
                  </Button>
                </div>
              )}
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
                          onOpenHiredOffer={setHiredModalApplication}
                        />
                      ))
                  : (
                      <UpcomingStyleEmptyState
                        title={MANAGE_JOBS_EMPTY_COPY.hired.title}
                        description={MANAGE_JOBS_EMPTY_COPY.hired.description}
                      />
                    )}
              </div>
              {selectedTab < 5 && (applicationsHasNext || applicationsHasPrev) && (
                <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                  <Button
                    type="button"
                    disabled={!applicationsHasPrev}
                    onClick={() => setApplicationsPage((p) => Math.max(0, p - 1))}
                    variant="outline"
                  >
                    Previous
                  </Button>
                  <span className="font-inter text-Regular-Body-Small text-neutral-40">
                    Page {applicationsPage + 1}
                    {applicationsTotalPages != null ? ` of ${applicationsTotalPages}` : ""}
                  </span>
                  <Button
                    type="button"
                    disabled={!applicationsHasNext}
                    onClick={() => setApplicationsPage((p) => p + 1)}
                    variant="outline"
                  >
                    Next
                  </Button>
                </div>
              )}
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
                  : (
                      <UpcomingStyleEmptyState
                        title={MANAGE_JOBS_EMPTY_COPY.rejected.title}
                        description={
                          MANAGE_JOBS_EMPTY_COPY.rejected.description
                        }
                      />
                    )}
              </div>
              {selectedTab < 5 && (applicationsHasNext || applicationsHasPrev) && (
                <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                  <Button
                    type="button"
                    disabled={!applicationsHasPrev}
                    onClick={() => setApplicationsPage((p) => Math.max(0, p - 1))}
                    variant="outline"
                  >
                    Previous
                  </Button>
                  <span className="font-inter text-Regular-Body-Small text-neutral-40">
                    Page {applicationsPage + 1}
                    {applicationsTotalPages != null ? ` of ${applicationsTotalPages}` : ""}
                  </span>
                  <Button
                    type="button"
                    disabled={!applicationsHasNext}
                    onClick={() => setApplicationsPage((p) => p + 1)}
                    variant="outline"
                  >
                    Next
                  </Button>
                </div>
              )}
            </TabPanel>

            {/* saved jobs */}
            <TabPanel className="mb-2 mt-4 flex w-full flex-col space-y-[2rem]">
              {savedJobs?.length > 0 ? (
                <>
                  {savedJobs.map((job) => (
                    <JobCard
                      savedJobsState={savedJobsState}
                      triggerSaveJob={triggerSaveJob}
                      key={job?.id}
                      job={job}
                      loadingSavedJobs={loadingSavedJobs}
                      refetchSavedJobs={refetchSavedJobs}
                    />
                  ))}
                  {(savedJobsHasNext || savedJobsHasPrev) && (
                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                      <Button
                        type="button"
                        disabled={!savedJobsHasPrev}
                        onClick={() => setSavedJobsPage((p) => Math.max(0, p - 1))}
                        variant="outline"
                      >
                        Previous
                      </Button>
                      <span className="font-inter text-Regular-Body-Small text-neutral-40">
                        Page {savedJobsPage + 1}
                        {savedJobsTotalPages != null ? ` of ${savedJobsTotalPages}` : ""}
                      </span>
                      <Button
                        type="button"
                        disabled={!savedJobsHasNext}
                        onClick={() => setSavedJobsPage((p) => p + 1)}
                        variant="outline"
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              ) : loadingSavedJobs ? (
                <Loading />
              ) : (
                <UpcomingStyleEmptyState
                  title={MANAGE_JOBS_EMPTY_COPY.saved.title}
                  description={MANAGE_JOBS_EMPTY_COPY.saved.description}
                />
              )}
            </TabPanel>
          </>
        )}
      </Tabs>

      {selectedApplication && (
        <ApplicationDetailsOverlay
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
          refetchManageJobs={() => getManageJobsData(applicationsPage).unwrap().catch(() => {})}
        />
      )}

      {hiredModalApplication && (
        <HiredModal
          application={hiredModalApplication}
          closeModal={() => setHiredModalApplication(null)}
          setShowModal={(open) => {
            if (!open) setHiredModalApplication(null);
          }}
        />
      )}
    </div>
  );
};

const ApplicationCard = ({ application, onClick, onOpenHiredOffer }) => {
  return (
    <div className="flex w-full flex-col gap-4 rounded-[1rem] bg-white p-[1rem] shadow-md md:p-6">
      <div className="flex flex-row items-start justify-between">
        <div className="flex-1">
          <h3 className="text-Medium-Title-Medium normal-case text-primary-10 md:text-Medium-Title-Large">
            {application.job.title}
          </h3>
          <p className="text-Regular-Body-Small text-neutral-20 md:text-Regular-Body-Large">
            {application.job.user.company_name}
          </p>
          <div className="mt-2 space-y-1 text-Regular-Body-Small capitalize text-neutral-40 md:text-Regular-Body-Large">
            <p>Location: {application.job.location}</p>
            <p>Salary: {`₦${application.job?.salary.toLocaleString()}`}</p>
            <p>
              Applied: {new Date(application.created_at).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="mt-4 md:mt-0">
          <span
            className={`rounded-full px-2 py-1 text-Medium-Body-Small capitalize md:px-4 md:py-2 md:text-Medium-Body-Medium ${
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

      {application.status === "hired" ? (
        isHireOfferResolved(application.acceptance_status) ? null : (
          <button
            type="button"
            onClick={() => onOpenHiredOffer?.(application)}
            className="self-start cursor-pointer text-Semi-bold-Title-Small text-primary-40 underline md:text-Semi-bold-Title-Medium"
          >
            Take action
          </button>
        )
      ) : (
        <button
          onClick={onClick}
          className="self-start text-Semi-bold-Title-Small text-primary-40 underline md:text-Semi-bold-Title-Medium"
        >
          View Details
        </button>
      )}
    </div>
  );
};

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
      const msg = getApiSuccessMessage(response);
      toast.success(
        msg || "Application withdrawn successfully.",
      );
      await onClose();
      await refetchManageJobs();
    } catch (error) {
      console.error("Failed to withdraw application:", error);
      const errMsg = getApiErrorMessage(error);
      toast.error(
        errMsg || "Failed to withdraw application. Please try again.",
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
            <h3 className="text-Medium-Title-Large text-neutral-70">Update</h3>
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

          {application.status === "shortlisted" ||
          application.status === "pending" ? (
            <Button
              onClick={handleWithdraw}
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? "Withdrawing..." : "Withdraw Application"}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ManageJobs;
