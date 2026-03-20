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

// Main AdminDashboard component that brings everything together
const AdminDashboard = () => {
  const [page] = useState(0);
  const [updateJobs] = useUpdateJobsMutation();

  // Fetch dashboard statistics (like active jobs, applicants, etc.)
  const { data: dashboardData, isLoading } = useGetDashboardStatsQuery();

  // Mutation to fetch all jobs with the current page info
  const [getAllJobs, { data: allJobs }] = useGetJobsAllMutation({ page });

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

  const handleReview = async (job) => {
    try {
      await updateJobs({
        job_id: job.id,
        status: "review",
      }).unwrap();
      await getAllJobs({ page, status: "review" }).unwrap();
      // await getAllJobs({ page, status: "closed" }).unwrap();
      toast.success("Job application reviewed successfully!");
    } catch (error) {
      console.error("Error activating job application:", error);
      toast.error("Error reviewing job application!");
    }
  };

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
        allJobs={allJobs}
        handleReject={handleReject}
        handleReview={handleReview}
      />
    </div>
  );
};

const DashboardStatsCards = ({ dashboardData }) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <DashboardCard
        bg="bg-[#DDE7C7]"
        title="Active Jobs"
        number={`${dashboardData?.active_jobs}`}
        percent={`${dashboardData?.active_jobs_change >= 0 ? "+" : ""}${dashboardData?.active_jobs_change}%`}
        icon="/images/dashboardsuitcase.svg"
        numberColor="text-[#466804]"
        percentColor={
          dashboardData?.active_jobs_change >= 0
            ? "text-[#007128]"
            : "text-[#E52A25]"
        }
        iconColor="bg-primary-40"
      />
      <DashboardCard
        bg="bg-[#D7E6E6]"
        title="Total Applicants"
        number={`${dashboardData?.applicants}`}
        percent={`${dashboardData?.applicants_change >= 0 ? "+" : ""}${dashboardData?.applicants_change}%`}
        icon="/images/trade.png"
        numberColor="text-[#3B6768]"
        percentColor={
          dashboardData?.applicants_change >= 0
            ? "text-[#007128]"
            : "text-[#E52A25]"
        }
        iconColor="bg-secondary-50"
      />
      <DashboardCard
        bg="bg-[#8DD7A3]"
        title="Active Projects"
        titleColor="text-[#00230C]"
        number={`${dashboardData?.projects}`}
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
        bg="bg-[#DDE7C7]"
        title="Registered Users"
        number={`${dashboardData?.users}`}
        percent={`${dashboardData?.users_change >= 0 ? "+" : ""}${dashboardData?.users_change}%`}
        icon="/images/danger.png"
        numberColor="text-[#008C3C]"
        percentColor={
          dashboardData?.users_change >= 0 ? "text-[#007128]" : "text-[#E52A25]"
        }
        iconColor="bg-success-30"
      />
    </div>
  );
};

const RecentApplications = ({ allJobs, handleReject, handleReview }) => {
  return (
    <div className="flex w-full flex-col gap-4">
      {/* Header with title and a "View All" button */}
      <div className="flex items-center justify-between px-[1rem]">
        <h3 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
          Recent Applications
        </h3>
      </div>

      {/* If jobs data exists, map each job to an ApplicationItem */}
      {allJobs && (
        <div className="flex flex-col gap-4">
          {allJobs
            .filter((n) => n.user)
            .map((application) => (
              <ApplicationItem
                key={application.id}
                application={application}
                handleReject={handleReject}
                handleReview={handleReview}
              />
            ))}
        </div>
      )}
    </div>
  );
};

const ApplicationItem = ({ application, handleReject }) => {
  return (
    <div className="flex justify-between gap-3 rounded-lg p-4 hover:shadow-md md:flex-row md:items-center">
      <div>
        <h3 className="text-Semi-bold-Title-Small text-neutral-20 md:text-Semi-bold-Title-Medium">
          {application.title}
        </h3>

        <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
          {application?.user?.company_name}
        </p>
      </div>

      <div className="flex gap-1 md:gap-3">
        <Link to={`/admin/reviewJob/${application.id}`}>
          <button className="rounded-full bg-primary-40 px-3 py-2 text-white hover:bg-primary-50 md:w-32 md:px-4">
            Review
          </button>
        </Link>

        <button
          onClick={() => handleReject(application)}
          className="rounded-full border border-error-50 bg-white px-3 py-2 text-error-50 hover:bg-error-10 hover:text-white md:w-32 md:px-4"
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
