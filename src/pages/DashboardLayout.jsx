import { Outlet, useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import { useLocation } from "react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Profile from "../components/Profile";
import { EmployerTourProvider } from "../components/tour/useEmployerTour";
import { EmployeeTourProvider } from "../components/tour/useEmployeeTour";
import { AdminTourProvider } from "../components/tour/useAdminTour";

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
      dataTour: "sidebar-dashboard",
    },
    {
      name: "Create Jobs",
      link: "/employer/createjobs",
      icon: "/images/dashboardplus.svg",
      dataTour: "sidebar-create-jobs",
    },
    {
      name: "My Jobs",
      link: "/employer/jobs",
      icon: "/images/suitcase.svg",
      dataTour: "sidebar-my-jobs",
    },
    {
      name: "Bulk Labor Requests",
      link: "/employer/bulk-labor-requests",
      icon: "/images/UsersThree.svg",
      dataTour: "sidebar-bulk-labor-requests",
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
      dataTour: "sidebar-projects",
    },
    {
      name: "Payments",
      link: "/employer/payments",
      icon: "/images/payments.svg",
      dataTour: "sidebar-payments",
    },
    {
      name: "Profile",
      link: "/employer/profile",
      icon: "/images/profile.svg",
      dataTour: "sidebar-profile",
    },
    {
      name: "Support",
      link: "/employer/support",
      icon: "/images/support.svg",
      dataTour: "sidebar-support",
    },
    {
      name: "Settings",
      link: "/employer/settings",
      icon: "/images/settings.svg",
      dataTour: "sidebar-settings",
    },
   
  ];

  const employeeNav = [
    {
      name: "Dashboard",
      link: "/employee/dashboard",
      icon: "/images/dashboard.svg",
      dataTour: "employee-sidebar-dashboard",
    },
    {
      name: "Find Jobs",
      link: "/employee/searchjobs",
      icon: "/images/MagnifyingGlass.svg",
      dataTour: "employee-sidebar-find-jobs",
    },
    {
      name: "Resume",
      link: "/employee/resume",
      icon: "/images/fileText.svg",
      dataTour: "employee-sidebar-resume",
    },
    {
      name: "Notification",
      link: "/employee/notification",
      icon: "/images/notifications.svg",
      dataTour: "employee-sidebar-notification",
    },
    {
      name: "Blog",
      link: "/employee/blog",
      icon: "/images/newspaper.svg",
      dataTour: "employee-sidebar-blog",
    },
    {
      name: "Manage Jobs",
      link: "/employee/managejobs",
      icon: "/images/targetIcon.svg",
      dataTour: "employee-sidebar-manage-jobs",
    },
    {
      name: "UWA Portfolio",
      link: "/employee/portfolio",
      icon: "/images/briefcase.svg",
      dataTour: "employee-sidebar-portfolio",
    },
    {
      name: "Profile",
      link: "/employee/profile",
      icon: "/images/profile.svg",
      dataTour: "employee-sidebar-profile",
    },
    {
      name: "Payment",
      link: "/employee/payment",
      icon: "/images/payments.svg",
      dataTour: "employee-sidebar-payment",
    },
    {
      name: "Support",
      link: "/employee/support",
      icon: "/images/support.svg",
      dataTour: "employee-sidebar-support",
    },
    {
      name: "Settings",
      link: "/employee/settings",
      icon: "/images/settings.svg",
      dataTour: "employee-sidebar-settings",
    },
  ];

  const adminNav = [
    {
      name: "Dashboard",
      link: "/admin/dashboard",
      icon: "/images/dashboard.svg",
      dataTour: "admin-sidebar-dashboard",
    },
    {
      name: "Job Management",
      link: "/admin/jobmanagement",
      icon: "/images/briefcase.svg",
      dataTour: "admin-sidebar-jobmanagement",
    },
    {
      name: "Bulk Labor Requests",
      link: "/admin/bulk-labor-requests",
      icon: "/images/UsersThree.svg",
      dataTour: "admin-sidebar-bulk-labor-requests",
    },
    {
      name: "Notification",
      link: "/admin/notification",
      icon: "/images/notifications.svg",
      dataTour: "admin-sidebar-notification",
    },
    {
      name: "Employers",
      link: "/admin/employers",
      icon: "/images/employerStar.svg",
      dataTour: "admin-sidebar-employers",
    },
    {
      name: "Employees",
      link: "/admin/employees",
      icon: "/images/usersdash.svg",
      dataTour: "admin-sidebar-employees",
    },
    {
      name: "Blog",
      link: "/admin/blog",
      icon: "/images/newspaper.svg",
      dataTour: "admin-sidebar-blog",
    },
    {
      name: "Project",
      link: "/admin/project-management",
      icon: "/images/projects.svg",
      dataTour: "admin-sidebar-project-management",
    },
    {
      name: "Payment",
      link: "/admin/payment",
      icon: "/images/payments.svg",
      dataTour: "admin-sidebar-payment",
    },
    {
      name: "Support",
      link: "/admin/support",
      icon: "/images/support.svg",
      dataTour: "admin-sidebar-support",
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
          className="fixed inset-0 z-20 bg-black bg-opacity-40 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <div
        className={`fixed z-30 h-full min-h-0 w-72 shrink-0 overflow-hidden transition-[width,transform] duration-300 ease-in-out md:relative md:z-40 md:translate-x-0 md:overflow-x-visible md:overflow-y-clip ${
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
          {currentroute === "employer" ? (
            <EmployerTourProvider>
              <Outlet />
            </EmployerTourProvider>
          ) : currentroute === "employee" ? (
            <EmployeeTourProvider>
              <Outlet />
            </EmployeeTourProvider>
          ) : currentroute === "admin" ? (
            <AdminTourProvider>
              <Outlet />
            </AdminTourProvider>
          ) : (
            <Outlet />
          )}
        </div>
      </div>
    </div>
  );
}
