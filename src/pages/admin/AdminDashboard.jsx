import { useState } from "react";
import Search from "../../components/Search";
import { DashboardCard } from "../employer/DashboardCard";

// Mock data for dashboard cards
const mockDashboardData = [
  {
    bg: "bg-[#DDE7C7]",
    title: "Active Jobs",
    number: "45",
    percent: "+13%",
    icon: "/images/dashboardsuitcase.svg",
    numberColor: "text-[#466804]",
    percentColor: "text-[#007128]",
    iconColor: "bg-primary-40",
  },
  {
    bg: "bg-[#D7E6E6]",
    title: "Pending Approvals",
    number: "500k",
    percent: "+22%",
    icon: "/images/trade.png",
    numberColor: "text-[#3B6768]",
    percentColor: "text-[#007128]",
    iconColor: "bg-secondary-50",
  },
  {
    bg: "bg-[#FFD8B9]",
    title: "Ongoing Projects",
    number: "5",
    percent: "+5%",
    icon: "/images/warning.png",
    numberColor: "text-[#CA5200]",
    percentColor: "text-[#007128]",
    iconColor: "bg-accent-30",
  },
  {
    bg: "bg-[#C6ECCF]",
    title: "Disputed Payments",
    number: "0",
    percent: "0%",
    icon: "/images/danger.png",
    numberColor: "text-[#008C3C]",
    percentColor: "text-[#E52A25]",
    iconColor: "bg-success-30",
  },
];

// Mock data for applications
const initialApplications = [
  { id: 1, title: "Site Engineer", company: "Buildpro Solutions" },
  { id: 2, title: "Project Manager", company: "Construx Ltd" },
  { id: 3, title: "Architect", company: "DesignHub Inc" },
  { id: 4, title: "Civil Engineer", company: "InfraWorks Co" },
];

const AdminDashboard = () => {
  const [applications, setApplications] = useState(initialApplications);
  const [notificationCount] = useState(3); // Mock notification count

  const handleApplicationAction = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  return (
    <div className="flex h-full w-full flex-col gap-4">
      {/* Header Section */}
      <div className="flex flex-col justify-between gap-4 bg-white p-4 md:flex-row md:items-center">
        <div className="w-full md:w-2/3">
          <Search />
        </div>

        <div className="flex items-center justify-between gap-6 md:w-1/3 md:justify-end">
          <p className="text-Medium-Body-Large text-primary-10 hover:cursor-pointer">
            Blog
          </p>
          <div className="relative">
            <img
              src="/images/bell.svg"
              alt="Notifications"
              className="h-6 w-6"
            />
            {notificationCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-60 text-xs text-white">
                {notificationCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockDashboardData.map((card, index) => (
          <DashboardCard
            key={index}
            bg={card.bg}
            title={card.title}
            number={card.number}
            percent={card.percent}
            icon={card.icon}
            numberColor={card.numberColor}
            percentColor={card.percentColor}
            iconColor={card.iconColor}
          />
        ))}
      </div>

      {/* Recent Applications */}
      <div className="flex w-full flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
            Recent Applications
          </h3>
          <button className="text-Regular-Body-Medium text-neutral-40 hover:text-primary-40 md:text-Regular-Body-Large">
            View All
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {applications.map((application) => (
            <ApplicationItem
              key={application.id}
              {...application}
              onAction={handleApplicationAction}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const ApplicationItem = ({ id, title, company, onAction }) => {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-lg p-4 hover:shadow-md md:flex-row md:items-center">
      <div>
        <h3 className="text-Semi-bold-Title-Small text-neutral-20 md:text-Semi-bold-Title-Medium">
          {title}
        </h3>
        <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
          {company}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => onAction(id)}
          className="w-full rounded-full bg-primary-40 px-4 py-2 text-white hover:bg-primary-50 md:w-32"
        >
          Review
        </button>
        <button
          onClick={() => onAction(id)}
          className="w-full rounded-full border border-error-50 bg-white px-4 py-2 text-error-50 hover:bg-error-10 hover:text-white md:w-32"
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
