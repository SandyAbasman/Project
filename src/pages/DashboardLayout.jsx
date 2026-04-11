import { Outlet, useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import { useLocation } from "react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Profile from "../components/Profile";

const SIDEBAR_COLLAPSED_KEY = "dashboard-sidebar-collapsed";

export default function Index() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "1";
    } catch {
      return false;
    }
  });
  let location = useLocation();
  let currentroute = location.pathname.split("/")[1];

  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(false);
  };

  const userRole = localStorage.getItem("userData");

  useEffect(() => {
    if (!userRole) return;
    try {
      const data = JSON.parse(userRole);
      const userClass = data?.user_class?.toLowerCase?.() ?? "";
      const routeRole = currentroute?.toLowerCase?.() ?? "";
      const allowedRoles = ["employer", "employee", "admin"];
      const isAllowedRole = allowedRoles.includes(routeRole);
      const isUserRole = allowedRoles.includes(userClass);
      if (isAllowedRole && isUserRole && routeRole !== userClass) {
        navigate("/login", { replace: true });
      }
    } catch {
      // invalid userData – don’t block navigation
    }
  }, [userRole, currentroute, navigate]);

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, sidebarCollapsed ? "1" : "0");
    } catch {
      // ignore quota / private mode
    }
  }, [sidebarCollapsed]);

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
      name: "Bulk Labor Requests",
      link: "/employer/bulk-labor-requests",
      icon: "/images/UsersThree.svg",
    },
    {
      name: "Notifications",
      link: "/employer/notifications",
      icon: "/images/notifications.svg",
    },
    // {
    //   name: "Blog",
    //   link: "/employer/blog",
    //   icon: "/images/newspaper.svg",
    // },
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
      name: "Find Jobs",
      link: "/employee/searchjobs",
      icon: "/images/MagnifyingGlass.svg",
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
      name: "Blog",
      link: "/employee/blog",
      icon: "/images/newspaper.svg",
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
      name: "Bulk Labor Requests",
      link: "/admin/bulk-labor-requests",
      icon: "/images/UsersThree.svg",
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
      icon: "/images/newspaper.svg",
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
    <div className="flex min-h-0 h-dvh max-h-dvh w-full bg-[#FAFAFA] md:overflow-x-visible">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-40 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <div
        className={`fixed z-40 h-full min-h-0 w-72 shrink-0 overflow-hidden transition-[width,transform] duration-300 ease-in-out md:relative md:translate-x-0 md:overflow-x-visible md:overflow-y-clip ${
          sidebarCollapsed ? "md:z-50" : "md:z-30"
        } ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:block ${
          sidebarCollapsed
            ? "md:w-[4.5rem] md:min-w-[4.5rem] md:max-w-[4.5rem]"
            : "md:w-72 md:min-w-[18rem] md:max-w-[18rem]"
        }`}
      >
        <Sidebar
          closeSidebar={toggleSidebar}
          Navcontent={navItems}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        />
      </div>

      <div className="relative z-0 flex min-h-0 flex-1 flex-col overflow-hidden md:z-10">
        <div className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between bg-primary-10 px-2 py-3 shadow-md md:hidden">
          <Profile />

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-md p-2 text-primary-100 transition hover:bg-gray-100 hover:text-primary-10"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="mx-auto min-h-0 min-w-0 flex-1 w-full overflow-y-auto overflow-x-hidden overscroll-y-contain bg-[#fafafa] px-1 pt-[6rem] md:px-[4rem] md:pt-[1.31rem]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
