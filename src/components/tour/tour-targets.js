/** localStorage: "done" when user skipped/closed welcome or finished driver tour */
export const EMPLOYER_TOUR_STORAGE_KEY = "employer_tour_v1";

export function markEmployerTourDone() {
  try {
    localStorage.setItem(EMPLOYER_TOUR_STORAGE_KEY, "done");
  } catch {
    /* ignore */
  }
}

export function isEmployerTourDone() {
  try {
    return localStorage.getItem(EMPLOYER_TOUR_STORAGE_KEY) === "done";
  } catch {
    return false;
  }
}

/** `data-tour` attribute values (employer shell + dashboard) */
export const employerTourDataAttrs = {
  dashboardCards: "employer-dashboard-cards",
  /** Wraps the Recent Job Posts table (or empty-state) on the employer dashboard */
  recentJobPosts: "employer-recent-job-posts",
  postJobCta: "employer-post-job-cta",
  notificationsBell: "employer-notifications-bell",
  sidebarDashboard: "sidebar-dashboard",
  sidebarCreateJobs: "sidebar-create-jobs",
  sidebarMyJobs: "sidebar-my-jobs",
  sidebarBulkLaborRequests: "sidebar-bulk-labor-requests",
  sidebarProjects: "sidebar-projects",
  sidebarPayments: "sidebar-payments",
  sidebarProfile: "sidebar-profile",
  sidebarSupport: "sidebar-support",
  sidebarSettings: "sidebar-settings",
};

export function tourSelector(dataAttr) {
  return `[data-tour="${dataAttr}"]`;
}

/** Employee guided tour persistence */
export const EMPLOYEE_TOUR_STORAGE_KEY = "employee_tour_v1";

export function markEmployeeTourDone() {
  try {
    localStorage.setItem(EMPLOYEE_TOUR_STORAGE_KEY, "done");
  } catch {
    /* ignore */
  }
}

export function isEmployeeTourDone() {
  try {
    return localStorage.getItem(EMPLOYEE_TOUR_STORAGE_KEY) === "done";
  } catch {
    return false;
  }
}

/** `data-tour` values for employee dashboard, header, and sidebar */
export const employeeTourDataAttrs = {
  dashboardCards: "employee-dashboard-cards",
  topJobMatches: "employee-top-job-matches",
  upcomingInterviews: "employee-upcoming-interviews",
  findJobsCta: "employee-find-jobs-cta",
  notificationsBell: "employee-notifications-bell",
  sidebarDashboard: "employee-sidebar-dashboard",
  sidebarFindJobs: "employee-sidebar-find-jobs",
  sidebarResume: "employee-sidebar-resume",
  sidebarNotification: "employee-sidebar-notification",
  sidebarBlog: "employee-sidebar-blog",
  sidebarManageJobs: "employee-sidebar-manage-jobs",
  sidebarPortfolio: "employee-sidebar-portfolio",
  sidebarProfile: "employee-sidebar-profile",
  sidebarPayment: "employee-sidebar-payment",
  sidebarSupport: "employee-sidebar-support",
  sidebarSettings: "employee-sidebar-settings",
};

/** Admin guided tour persistence */
export const ADMIN_TOUR_STORAGE_KEY = "admin_tour_v1";

export function markAdminTourDone() {
  try {
    localStorage.setItem(ADMIN_TOUR_STORAGE_KEY, "done");
  } catch {
    /* ignore */
  }
}

export function isAdminTourDone() {
  try {
    return localStorage.getItem(ADMIN_TOUR_STORAGE_KEY) === "done";
  } catch {
    return false;
  }
}

/** `data-tour` values for admin dashboard, header, and sidebar */
export const adminTourDataAttrs = {
  dashboardCards: "admin-dashboard-cards",
  recentApplications: "admin-recent-applications",
  blogPreviewCta: "admin-blog-preview-cta",
  notificationsBell: "admin-notifications-bell",
  sidebarDashboard: "admin-sidebar-dashboard",
  sidebarJobManagement: "admin-sidebar-jobmanagement",
  sidebarBulkLaborRequests: "admin-sidebar-bulk-labor-requests",
  sidebarNotification: "admin-sidebar-notification",
  sidebarEmployers: "admin-sidebar-employers",
  sidebarEmployees: "admin-sidebar-employees",
  sidebarBlog: "admin-sidebar-blog",
  sidebarProject: "admin-sidebar-project-management",
  sidebarPayment: "admin-sidebar-payment",
  sidebarSupport: "admin-sidebar-support",
};
