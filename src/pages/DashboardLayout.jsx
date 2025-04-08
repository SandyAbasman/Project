import { Outlet, useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import { useLocation } from "react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Profile from "../components/Profile";

export default function Index() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  let location = useLocation();
  let currentroute = location.pathname.split("/")[1];


  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(false)
  }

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
  const navItems =
    currentroute === "employee"
      ? employeeNav
      : currentroute === "employer"
        ? employerNav
        : adminNav;

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#FAFAFA]">

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-40 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}


      <div
        className={`fixed z-40 h-full w-64 transform transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } md:block`}
      >
        <Sidebar closeSidebar={toggleSidebar} Navcontent={navItems} />
      </div>


      <div className="flex flex-col flex-1 h-full overflow-hidden">

        <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-primary-10 px-4 py-3 shadow-md">
          <Profile />
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-md hover:bg-gray-100 hover:text-primary-10 transition text-primary-100"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>


        <div className="flex-1 overflow-y-auto bg-[#FAFAFA] pt-[6rem] md:pt-[1.31rem] px-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
