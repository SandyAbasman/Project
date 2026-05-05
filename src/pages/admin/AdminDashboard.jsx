import { useEffect, useState } from "react";
import { DashboardCard } from "../employer/DashboardCard";
import {
  useGetDashboardStatsQuery,
  useGetJobsAllMutation,
  useUpdateJobsMutation,
} from "../../redux/adminSlice";
import DashboardBarChart from "./admin-dashboard-graph";
import { toast } from "react-toastify";
import Loading from "../../components/Loading";
import { Link } from "react-router";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import Button from "../../components/Button";
import { AdminEmptyState } from "../../components/admin-empty-state";
import { useAdminTour } from "../../components/tour/useAdminTour";
import { adminTourDataAttrs } from "../../components/tour/tour-targets";

const RECENT_APPLICATIONS_PAGE_SIZE = 10;

function normalizeJobsListResponse(raw) {
  if (raw == null) return { list: [], total: undefined };
  if (Array.isArray(raw)) return { list: raw, total: undefined };
  if (Array.isArray(raw.results))
    return { list: raw.results, total: raw.count ?? raw.total };
  if (Array.isArray(raw.data)) return { list: raw.data, total: raw.count ?? raw.total };
  return { list: [], total: undefined };
}

// Main AdminDashboard component that brings everything together
const AdminDashboard = () => {
  const [page, setPage] = useState(0);
  const [updateJobs] = useUpdateJobsMutation();
  const { requestInitialWelcomeIfNeeded } = useAdminTour();

  // Fetch dashboard statistics (like active jobs, applicants, etc.)
  const { data: dashboardData, isLoading } = useGetDashboardStatsQuery();

  // Mutation to fetch all jobs with the current page info
  const [getAllJobs, { data: allJobsRaw }] = useGetJobsAllMutation();

  // Call the API to fetch jobs as soon as the component is mounted
  useEffect(() => {
    const getUserJobs = async () => {
      try {
        await getAllJobs({ page, status: "review" }).unwrap();
        // await getAllJobs({ page, status: "closed" }).unwrap();
      } catch (error) {
        console.log(error);
      }
    };
    getUserJobs();
  }, [getAllJobs, page]);

  const handleReject = async (job) => {
    try {
      await updateJobs({
        job_id: job.id,
        status: "closed",
      }).unwrap();
      toast.success("Job application rejected successfully!");
      await getAllJobs({ page, status: "review" }).unwrap();
      // await getAllJobs({ page, status: "closed" }).unwrap();
    } catch (error) {
      console.error("Error deactivating job application:", error);
      toast.error("Error rejecting job application!");
    }
  };

  const { list: jobsFromApi, total: totalFromApi } = normalizeJobsListResponse(allJobsRaw);
  const jobsList = jobsFromApi.filter((n) => n.user);
  const hasTotalCount = typeof totalFromApi === "number" && totalFromApi > 0;
  const totalPages = hasTotalCount
    ? Math.max(1, Math.ceil(totalFromApi / RECENT_APPLICATIONS_PAGE_SIZE))
    : null;
  const hasNextPage = hasTotalCount
    ? page + 1 < totalPages
    : jobsFromApi.length >= RECENT_APPLICATIONS_PAGE_SIZE;
  const hasPrevPage = page > 0;
  const showApplicationsPagination = hasTotalCount
    ? totalPages > 1
    : hasNextPage || hasPrevPage;

  useEffect(() => {
    if (!isLoading) {
      requestInitialWelcomeIfNeeded();
    }
  }, [isLoading, requestInitialWelcomeIfNeeded]);

  if (isLoading) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }
  return (
    <div className="relative mb-8 flex h-auto w-full flex-col items-center gap-[1.69rem] bg-inherit">
      <AdminUpperLayout />
      {/* Dashboard Cards Section */}
      {dashboardData && <DashboardStatsCards dashboardData={dashboardData} />}

      <DashboardBarChart percent={dashboardData?.applicants_change} />
      {/* Recent Applications Section */}
      <RecentApplications
        jobsList={jobsList}
        pagination={
          showApplicationsPagination
            ? {
                page,
                totalPages: hasTotalCount ? totalPages : undefined,
                onPrev: () => setPage((p) => Math.max(0, p - 1)),
                onNext: () => setPage((p) => p + 1),
                hasPrev: hasPrevPage,
                hasNext: hasNextPage,
              }
            : null
        }
        handleReject={handleReject}
      />
    </div>
  );
};

const DashboardStatsCards = ({ dashboardData }) => {
  return (
    <div
      className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
      data-tour={adminTourDataAttrs.dashboardCards}
    >
      <DashboardCard
        bg="bg-[#DDE7C7]"
        title="Active Jobs"
        number={dashboardData?.active_jobs}
        percent={`${dashboardData?.active_jobs_change >= 0 ? "+" : ""}${dashboardData?.active_jobs_change}%`}
        icon="/images/dashboardsuitcase.svg"
        numberColor="text-[#466804]"
        percentColor={
          dashboardData?.active_jobs_change >= 0
            ? "text-[#007128]"
            : "text-[#E52A25]"
        }
      />
      <DashboardCard
        bg="bg-[#D7E6E6]"
        title="Total Applicants"
        number={dashboardData?.applicants}
        percent={`${dashboardData?.applicants_change >= 0 ? "+" : ""}${dashboardData?.applicants_change}%`}
        icon="/images/userIcon.svg"
        numberColor="text-[#3B6768]"
        percentColor={
          dashboardData?.applicants_change >= 0
            ? "text-[#007128]"
            : "text-[#E52A25]"
        }
      />
      <DashboardCard
        bg="bg-[#8DD7A3]"
        title="Active Projects"
        titleColor="text-[#00230C]"
        number={dashboardData?.projects}
        percent={`${dashboardData?.projects_change >= 0 ? "+" : ""}${dashboardData?.projects_change}%`}
        icon="/images/dashboardStar.svg"
        numberColor="text-[#003B12]"
        percentColor={
          dashboardData?.projects_change >= 0
            ? "text-[#007128]"
            : "text-[#E52A25]"
        }
      />

      <DashboardCard
        bg="bg-[#C6ECCF]"
        title="Registered Users"
        number={dashboardData?.users}
        percent={`${dashboardData?.users_change >= 0 ? "+" : ""}${dashboardData?.users_change}%`}
        icon="/images/user-plus.svg"
        numberColor="text-[#008C3C]"
        percentColor={
          dashboardData?.users_change >= 0 ? "text-[#007128]" : "text-[#E52A25]"
        }
      />
    </div>
  );
};

const RecentApplications = ({ jobsList, handleReject, pagination }) => {
  return (
    <div
      className="flex w-full max-w-full flex-col gap-4 px-3 sm:px-[1rem]"
      data-tour={adminTourDataAttrs.recentApplications}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
          Recent Applications
        </h3>
      </div>

      {jobsList.length === 0 ? (
        <AdminEmptyState
          hideTitle
          img="/images/emptyJob.svg"
          description="No job applications awaiting review right now. New submissions will appear here."
        />
      ) : (
        <div className="flex flex-col gap-4 rounded-lg bg-white p-3 py-2 shadow-md sm:p-4 md:p-5 md:py-4">
          {jobsList.map((application) => (
            <ApplicationItem
              key={application.id}
              application={application}
              handleReject={handleReject}
            />
          ))}
        </div>
      )}
      {pagination && (
        <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-2 sm:justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={!pagination.hasPrev}
            onClick={pagination.onPrev}
          >
            Previous
          </Button>
          <span className="text-Regular-Body-Small text-neutral-40">
            Page {pagination.page + 1}
            {pagination.totalPages != null ? ` of ${pagination.totalPages}` : ""}
          </span>
          <Button
            type="button"
            variant="outline"
            disabled={!pagination.hasNext}
            onClick={pagination.onNext}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};

const ApplicationItem = ({ application, handleReject }) => {
  return (
    <div className="flex flex-row items-center justify-between gap-3 rounded-lg px-3 py-3 transition-shadow hover:bg-neutral-95/50 max-md:hover:shadow-sm sm:gap-4 sm:px-4 md:gap-4 md:px-5 md:py-4 md:hover:bg-transparent md:hover:shadow-md">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 md:gap-1">
        <h3 className="break-words text-Semi-bold-Title-Small text-neutral-30 md:text-Semi-bold-Title-Medium">
          {application.title}
        </h3>

        <p className="break-words text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
          {application?.user?.company_name}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Link to={`/admin/reviewJob/${application.id}`} className="shrink-0">
          <button
            type="button"
            className="w-[90px] rounded-full bg-primary-40 px-6 py-1.5 text-center text-Medium-Body-Small font-medium leading-4 tracking-[0.4px] text-white hover:bg-primary-50 md:w-[125px]"
          >
            Review
          </button>
        </Link>

        <button
          type="button"
          onClick={() => handleReject(application)}
          className="w-[92px] shrink-0 rounded-full border border-error-50 bg-white px-6 py-1.5 text-center text-Medium-Body-Small font-medium leading-4 tracking-[0.4px] text-error-50 hover:bg-error-10 hover:text-white md:w-[125px]"
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
