import { Outlet, useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import { useLocation } from "react-router";
import { useEffect } from "react";

export default function Index() {
  let location = useLocation();
  let currentroute = location.pathname.split("/")[1];

  const navigate = useNavigate();

  // console.log(currentroute);

  const userRole = localStorage.getItem("userData");

  useEffect(() => {
    if (userRole) {
      const { user_class: userClass } = JSON.parse(userRole);
      console.log(userClass);
      if (currentroute !== userClass) {
        navigate("/login");
      }
    }
  }, [userRole, currentroute, navigate]);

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
      name: "Profile",
      link: "/employee/profile",
      icon: "/images/profile.svg",
    },
    {
      name: "Payment",
      link: "/employee/payment",
      icon: "/images/payments.svg",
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
      icon: "/images/employerStar.svg",
    },
    {
      name: "Employees",
      link: "/admin/employees",
      icon: "/images/usersdash.svg",
    },
    {
      name: "Blog",
      link: "/admin/blog",
      icon: "/images/projects.svg",
    },
    {
      name: "Project",
      link: "admin/project-management",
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
  ];

  return (
    <div className="relative flex h-full w-full bg-[#FAFAFA]">
      <div className="relative z-40 hidden h-auto w-[17.9375rem] md:block">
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

      <div className="relative mx-auto h-auto w-full bg-[#FAFAFA] pb-10 md:w-[90%]">
        <div className="relative px-[1rem] md:px-[1.2rem] md:pt-[1.31rem]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
