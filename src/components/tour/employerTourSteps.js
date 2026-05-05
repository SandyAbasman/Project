import { employerTourDataAttrs, tourSelector } from "./tour-targets";

/**
 * Employer spotlight steps (driver.js), after the welcome modal.
 * Dashboard tiles, then recent posts & header actions, then sidebar top-to-bottom.
 */
export const EMPLOYER_TOUR_STEPS = [
  {
    element: tourSelector(employerTourDataAttrs.dashboardCards),
    popover: {
      title: "Dashboard overview",
      description:
        "These cards summarize applicants, profile views, jobs posted, and shortlists — with month-over-month changes at a glance.",
      side: "bottom",
      align: "center",
      showButtons: ["next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.recentJobPosts),
    popover: {
      title: "Reviewing Applicants",
      description:
        "Track all your job applications in the 'Applicants' section and review profiles with ease.",
      side: "top",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.postJobCta),
    popover: {
      title: "Post a Job",
      description:
        "Ready to hire? Use Post a Job here anytime to create a listing and reach the right talent.",
      side: "bottom",
      align: "end",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.notificationsBell),
    popover: {
      title: "Instant notifications",
      description:
        "Never miss important alerts. Open the bell anytime to read updates.",
      side: "bottom",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.sidebarCreateJobs),
    popover: {
      title: "Create Jobs",
      description:
        "Jump to job creation any time from the sidebar navigation.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.sidebarMyJobs),
    popover: {
      title: "My Jobs",
      description:
        "Review and manage listings you've already posted.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.sidebarBulkLaborRequests),
    popover: {
      title: "Bulk Labor Requests",
      description:
        "Create and track bulk labor requests when you need many workers at once.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.sidebarProjects),
    popover: {
      title: "Projects",
      description:
        "Monitor active work, milestones, and project status across your hires.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.sidebarPayments),
    popover: {
      title: "Payments",
      description:
        "Track how your projects are going and pay employees when your projects are completed.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.sidebarProfile),
    popover: {
      title: "Profile",
      description:
        "Update your company profile and how candidates see your organization.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.sidebarSupport),
    popover: {
      title: "Support",
      description:
        "Get help from our team whenever you’re stuck or need guidance.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(employerTourDataAttrs.sidebarSettings),
    popover: {
      title: "Settings",
      description:
        "Manage account preferences, security, and notification options.",
      side: "right",
      align: "center",
      showButtons: ["next"],
    },
  },
];
