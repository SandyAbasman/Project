import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import { useLocation } from "react-router";

export default function Index() {
  let location = useLocation();
  let currentroute = location.pathname.split("/")[1];

  const employerNav = [
    {
      name: "Dashboard",
      link: "/employer/dashboard",
      icon: "/images/dashboard.svg",
    },
    {
      name: "Create Jobs",
      link: "/employer/createjobs",
      icon: "/images/dashboardplus.svg",
    },
    {
      name: "My Jobs",
      link: "/employer/jobs",
      icon: "/images/suitcase.svg",
    },
    {
      name: "Notifications",
      link: "/employer/notifications",
      icon: "/images/notifications.svg",
    },
    {
      name: "Projects",
      link: "/employer/projects",
      icon: "/images/projects.svg",
    },
    {
      name: "Payments",
      link: "/employer/payments",
      icon: "/images/payments.svg",
    },
    {
      name: "Profile",
      link: "/employer/profile",
      icon: "/images/profile.svg",
    },
    {
      name: "Support",
      link: "/employer/support",
      icon: "/images/support.svg",
    },
    {
      name: "Settings",
      link: "/employer/settings",
      icon: "/images/settings.svg",
    },
  ];

  const employeeNav = [
    {
      name: "Dashboard",
      link: "/employee/dashboard",
      icon: "/images/dashboard.svg",
    },
    {
      name: "Resume",
      link: "/employee/resume",
      icon: "/images/fileText.svg",
    },
    {
      name: "Notification",
      link: "employee/notification",
      icon: "/images/notifications.svg",
    },
    {
      name: "Manage Jobs",
      link: "/employee/managejobs",
      icon: "/images/targetIcon.svg",
    },
    {
      name: "UWA Portfolio",
      link: "/employee/portfolio",
      icon: "/images/briefcase.svg",
    },
    {
      name: "Payment",
      link: "/employee/payment",
      icon: "/images/payments.svg",
    },
    {
      name: "Profile",
      link: "/employee/profile",
      icon: "/images/profile.svg",
    },
    {
      name: "Support",
      link: "/employee/support",
      icon: "/images/support.svg",
    },
    {
      name: "Settings",
      link: "/employee/settings",
      icon: "/images/settings.svg",
    },
  ];
  const adminNav = [
    {
      name: "Dashboard",
      link: "/admin/dashboard",
      icon: "/images/dashboard.svg",
    },
    {
      name: "Job Management",
      link: "/admin/jobmanagement",
      icon: "/images/briefcase.svg",
    },
    {
      name: "Notification",
      link: "/admin/notification",
      icon: "/images/notifications.svg",
    },
    {
      name: "Employers",
      link: "/admin/employers",
      icon: "/images/notifications.svg",
    },
    {
      name: "Employees",
      link: "/admin/employees",
      icon: "/images/notifications.svg",
    },
    {
      name: "Blog",
      link: "/admin/blog",
      icon: "/images/projects.svg",
    },
    {
      name: "Payment",
      link: "/admin/payment",
      icon: "/images/payments.svg",
    },
    {
      name: "Support",
      link: "/admin/support",
      icon: "/images/support.svg",
    },
    {
      name: "Settings",
      link: "/admin/settings",
      icon: "/images/settings.svg",
    },
  ];

  return (
    <div className="relative flex h-full w-full bg-[#FAFAFA]">
      <div className="relative hidden h-auto w-[17.9375rem] border md:block">
        <Sidebar
          Navcontent={
            currentroute === "employee"
              ? employeeNav
              : currentroute === "employer"
                ? employerNav
                : adminNav
          }
        />
      </div>

      <div className="relative h-auto w-full bg-[#FAFAFA] md:w-[80%]">
        <div className="relative bg-[#FAFAFA] px-[1rem] md:px-[3rem] md:pt-[1.31rem]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
