import { employeeTourDataAttrs, tourSelector } from "./tour-targets";

/**
 * Employee spotlight tour (driver.js), after WelcomeTourModal only.
 * Themed spotlights after dashboard widgets; "Browsing Jobs" and "Instant notifications"
 * use the top bar (Find Jobs + bell). See employeeTourDriver fallback for small viewports.
 */
export const EMPLOYEE_TOUR_STEPS = [
  {
    element: tourSelector(employeeTourDataAttrs.dashboardCards),
    popover: {
      title: "Dashboard overview",
      description:
        "See applied jobs, profile views, shortlists, and hires at a glance with month-over-month trends.",
      side: "bottom",
      align: "center",
      showButtons: ["next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.topJobMatches),
    popover: {
      title: "Top Job Matches",
      description:
        "Personalized picks based on your profile. Use Apply Now to pursue a role, or See more to browse all listings.",
      side: "bottom",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.upcomingInterviews),
    popover: {
      title: "Upcoming Interviews",
      description:
        "When employers schedule interviews, details and links show up here so you never miss a session.",
      side: "bottom",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.findJobsCta),
    popover: {
      title: "Browsing Jobs",
      description:
        "Find opportunities that match your skills and preferences here.",
      side: "bottom",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.sidebarManageJobs),
    popover: {
      title: "Manage your applications",
      description: "Manage and keep track of all your applications here.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.notificationsBell),
    popover: {
      title: "Instant notifications",
      description: "Never miss out on important alerts.",
      side: "bottom",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.sidebarPortfolio),
    popover: {
      title: "Manage your portfolio",
      description: "Create and manage your portfolio here.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.sidebarPayment),
    popover: {
      title: "Manage Payments",
      description:
        "Track your earnings and payouts, and manage how you get paid when work is completed.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.sidebarDashboard),
    popover: {
      title: "Dashboard",
      description: "Return to your home overview from anywhere in the app.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.sidebarResume),
    popover: {
      title: "Resume",
      description:
        "Build and polish your resume so employers see your best qualifications.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.sidebarBlog),
    popover: {
      title: "Blog",
      description: "Read tips, workforce news, and platform updates.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.sidebarProfile),
    popover: {
      title: "Profile",
      description:
        "Update your details, preferences, and how employers contact you.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.sidebarSupport),
    popover: {
      title: "Support",
      description:
        "Reach out when you need help with your account or applications.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employeeTourDataAttrs.sidebarSettings),
    popover: {
      title: "Settings",
      description: "Control security, preferences, and how you hear from Uwa.",
      side: "right",
      align: "center",
      showButtons: ["next"],
    },
  },
];
