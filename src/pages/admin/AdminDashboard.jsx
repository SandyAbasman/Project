import { useEffect, useState } from "react";
import { DashboardCard } from "../employer/DashboardCard";
import {
  useGetDashboardStatsQuery,
  useGetJobsAllMutation,
} from "../../redux/adminSlice";
import DashboardBarChart from "./admin-dashboard-graph";

// Main AdminDashboard component that brings everything together
const AdminDashboard = () => {
  const [page] = useState(0);

  // Fetch dashboard statistics (like active jobs, applicants, etc.)
  const { data: dashboardData } = useGetDashboardStatsQuery();
  

  // Mutation to fetch all jobs with the current page info
  const [getAllJobs, { data: allJobs }] = useGetJobsAllMutation({ page });

  // Call the API to fetch jobs as soon as the component is mounted
  useEffect(() => {
    const getUserJobs = async () => {
      try {
        await getAllJobs(page).unwrap();
      } catch (error) {
        console.log(error);
      }
    };
    getUserJobs();
  }, [getAllJobs, page]);

  return (
    <div className="flex h-screen w-full flex-col gap-4">
      {/* Dashboard Cards Section */}
      {dashboardData && (
        <DashboardStatsCards dashboardData={dashboardData} />
      )}

      <DashboardBarChart percent={dashboardData.applicants_change} />
      {/* Recent Applications Section */}
      <RecentApplications allJobs={allJobs} />
    </div>
  );
};

// Component for rendering the dashboard statistics cards
const DashboardStatsCards = ({ dashboardData }) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <DashboardCard
        bg="bg-[#DDE7C7]"
        title="Active Jobs"
        number={`${dashboardData.active_jobs}`}
        percent={`${dashboardData.active_jobs_change}`}
        icon="/images/dashboardsuitcase.svg"
        numberColor="text-[#466804]"
        percentColor="text-[#007128]"
        iconColor="bg-primary-40"
      />
      <DashboardCard
        bg="bg-[#D7E6E6]"
        title="Total Applicants"
        number={`${dashboardData.applicants}`}
        percent={`${dashboardData.applicants_change}`}
        icon="/images/trade.png"
        numberColor="text-[#3B6768]"
        percentColor="text-[#007128]"
        iconColor="bg-secondary-50"
      />
      <DashboardCard
        bg="bg-[#FFD8B9]"
        title="Active Projects"
        number={`${dashboardData.projects}`}
        percent={`${dashboardData.projects_change}`}
        icon="/images/warning.png"
        numberColor="text-[#CA5200]"
        percentColor="text-[#007128]"
        iconColor="bg-accent-30"
      />
      <DashboardCard
        bg="bg-[#DDE7C7]"
        title="Registered Users"
        number={`${dashboardData.users}`}
        percent={`${dashboardData.users_change}`}
        icon="/images/danger.png"
        numberColor="text-[#008C3C]"
        percentColor="text-[#E52A25]"
        iconColor="bg-success-30"
      />
    </div>
  );
};

// Component for rendering the recent applications section
const RecentApplications = ({ allJobs }) => {
  return (
    <div className="flex w-full flex-col gap-4">
      {/* Header with title and a "View All" button */}
      <div className="flex items-center justify-between">
        <h3 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
          Recent Applications
        </h3>
        <button className="text-Regular-Body-Medium text-neutral-40 hover:text-primary-40 md:text-Regular-Body-Large">
          View All
        </button>
      </div>

      {/* If jobs data exists, map each job to an ApplicationItem */}
      {allJobs && (
        <div className="flex flex-col gap-4">
          {allJobs.map((application) => (
            <ApplicationItem key={application.id} application={application} />
          ))}
        </div>
      )}
    </div>
  );
};

// Component for each individual application item with review/reject buttons
const ApplicationItem = ({ application }) => {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-lg p-4 hover:shadow-md md:flex-row md:items-center">
      <div>
        {/* Application title */}
        <h3 className="text-Semi-bold-Title-Small text-neutral-20 md:text-Semi-bold-Title-Medium">
          {application.title}
        </h3>
        {/* Company name from the user object */}
        <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
          {application?.user?.company_name}
        </p>
      </div>

      {/* Review and Reject action buttons */}
      <div className="flex gap-3">
        <button className="w-full rounded-full bg-primary-40 px-4 py-2 text-white hover:bg-primary-50 md:w-32">
          Review
        </button>
        <button className="w-full rounded-full border border-error-50 bg-white px-4 py-2 text-error-50 hover:bg-error-10 hover:text-white md:w-32">
          Reject
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
