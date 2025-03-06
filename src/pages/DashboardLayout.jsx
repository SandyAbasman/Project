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
      name: "Candidates",
      link: "/employer/candidates",
      icon: "/images/candidate.svg",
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
    },
    {
      name: "Resume",
      link: "/employee/resume",
    },
  ];

  return (
    <div className="relative flex h-[64rem] w-full">
      <Sidebar
        Navcontent={currentroute === "employee" ? employeeNav : employerNav}
      />

      <div className="relative h-[64rem] w-full bg-[#FAFAFA] px-[3rem] pt-[1.31rem]">
        <Outlet />
      </div>
    </div>
  );
}
