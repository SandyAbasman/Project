import { adminTourDataAttrs, tourSelector } from "./tour-targets";

export const ADMIN_TOUR_STEPS = [
  {
    element: tourSelector(adminTourDataAttrs.dashboardCards),
    popover: {
      title: "Dashboard overview",
      description:
        "Track active jobs, applicants, projects, and registered users from one place.",
      side: "bottom",
      align: "center",
      showButtons: ["next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.recentApplications),
    popover: {
      title: "Recent applications",
      description:
        "Review incoming job submissions here and quickly approve or reject.",
      side: "top",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.blogPreviewCta),
    popover: {
      title: "Blog Preview",
      description:
        "Use Blog Preview to review published content from an admin perspective.",
      side: "bottom",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.notificationsBell),
    popover: {
      title: "Notifications",
      description:
        "Stay updated on key platform activities and moderation alerts.",
      side: "bottom",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarDashboard),
    popover: {
      title: "Dashboard",
      description: "Return to the admin home overview.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarJobManagement),
    popover: {
      title: "Job Management",
      description:
        "Review submitted jobs, approvals, and job-level actions in one queue.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarBulkLaborRequests),
    popover: {
      title: "Bulk Labor Requests",
      description:
        "Monitor and process all bulk labor requests from employers.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarNotification),
    popover: {
      title: "Notification Center",
      description: "Open the full admin notification list.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarEmployers),
    popover: {
      title: "Employers",
      description:
        "Manage employer accounts, activity, and account-level actions.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarEmployees),
    popover: {
      title: "Employees",
      description:
        "View and manage employee records, profiles, and participation.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarBlog),
    popover: {
      title: "Blog",
      description: "Create, edit, and manage blog content.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarProject),
    popover: {
      title: "Project Management",
      description: "Track project progress and status across the platform.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarPayment),
    popover: {
      title: "Payment",
      description:
        "Review transactions, payouts, and payment-related operations.",
      side: "right",
      align: "center",
      showButtons: ["previous", "next", "close"],
    },
  },
  {
    element: tourSelector(adminTourDataAttrs.sidebarSupport),
    popover: {
      title: "Support",
      description: "Manage support tickets and assist users quickly.",
      side: "right",
      align: "center",
      showButtons: ["next"],
    },
  },
];
