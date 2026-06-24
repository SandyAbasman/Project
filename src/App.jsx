import React, { Suspense, useEffect, useState } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
  Link,
  useRouteError,
} from "react-router";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Loading from "./components/Loading";
import {
  errorPageIllustration,
  offlinePageIllustration,
} from "./assets/error-pages/illustrations";

// Layout and regular pages
import RootLayout from "./pages/RootLayout";
import LandingPage from "./pages/landingpage/LandingPage";
import Signup from "./pages/auth/signup";
import Login from "./pages/auth/Login";
import CheckEmail from "./pages/auth/CheckEmail";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ChangePassword from "./pages/auth/ChangePassword";
import Completed from "./pages/auth/Completed";
import VerifyEmail from "./pages/auth/VerifyEmail.jsx";
import PasswordCompleted from "./pages/auth/PasswordCompleted";
import VerifyPhone from "./pages/auth/VerifyPhone";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";

/** Same border spinner as `components/Loading.jsx` — full-screen Suspense fallback */
function DashboardRouteSuspenseFallback() {
  return (
    <div className="flex h-screen items-center justify-center">
      <Loading />
    </div>
  );
}

// Redirect middleware
import RedirectIfAuthenticated from "./middleware/RedirectIfAuthenticated";
// import { VerifyId } from "./pages/employee/VerifyId.jsx";

// Lazy-loaded dashboard and other pages
const DashboardLayout = React.lazy(() => import("./pages/DashboardLayout"));
const EmployerJobs = React.lazy(() => import("./pages/employer/Jobs"));
const EmployeeResume = React.lazy(() => import("./pages/employee/Resume"));
const EmployerDashboard = React.lazy(
  () => import("./pages/employer/EmployerDashboard"),
);
const EmployeeBlog = React.lazy(
  () => import("./pages/employee/EmployeeBlog.jsx"),
);
const EmployeeBlogID = React.lazy(
  () => import("./pages/employee/EmployeeBlogID.jsx"),
);
const Profile = React.lazy(() => import("./pages/employer/Profile"));
const Settings = React.lazy(() => import("./pages/employer/Settings"));
const Notification = React.lazy(() => import("./pages/employer/Notification"));
const Projects = React.lazy(() => import("./pages/employer/Projects"));
const Payment = React.lazy(() => import("./pages/employer/Payment"));
const Support = React.lazy(() => import("./pages/employer/Support"));
const CreateJobs = React.lazy(() => import("./pages/employer/CreateJobs"));
const EmployeeDashboard = React.lazy(
  () => import("./pages/employee/EmployeeDashboard"),
);
const EmployeeNotification = React.lazy(
  () => import("./pages/employee/EmployeeNotification"),
);
const ManageJobs = React.lazy(() => import("./pages/employee/ManageJobs"));
const EmployeeSettings = React.lazy(
  () => import("./pages/employee/EmployeeSettings"),
);
const EmployeeSupport = React.lazy(
  () => import("./pages/employee/EmployeeSupport"),
);
const EmployeeProject = React.lazy(
  () => import("./pages/employee/EmployeeProject"),
);
const EmployeePayment = React.lazy(
  () => import("./pages/employee/EmployeePayment"),
);
const JobCandidates = React.lazy(
  () => import("./pages/employer/JobCandidates"),
);
const BulkLaborRequests = React.lazy(
  () => import("./pages/employer/BulkLaborRequests"),
);
const BulkLaborRequestsCreate = React.lazy(
  () => import("./pages/employer/BulkLaborRequestsCreate"),
);
const AssignedTalents = React.lazy(
  () => import("./pages/employer/AssignedTalents"),
);
const Blog = React.lazy(() => import("./pages/employer/Blog"));
const BlogID = React.lazy(() => import("./pages/employer/BlogID.jsx"));
const AdminBlogID = React.lazy(() => import("./pages/admin/AdminBlogID.jsx"));
const ViewProject = React.lazy(() => import("./pages/employee/ViewProject"));
const AdminDashboard = React.lazy(
  () => import("./pages/admin/AdminDashboard.jsx"),
);
const AdminNotification = React.lazy(
  () => import("./pages/admin/AdminNotification.jsx"),
);
const JobMangement = React.lazy(() => import("./pages/admin/JobMangement"));
const Employees = React.lazy(() => import("./pages/admin/Employees"));
const Employers = React.lazy(() => import("./pages/admin/Employers"));
const ProjectManagement = React.lazy(
  () => import("./pages/admin/ProjectManagement"),
);
const AdminBlog = React.lazy(() => import("./pages/admin/Blog"));
const AdminSupport = React.lazy(() => import("./pages/admin/AdminSupport.jsx"));
const SearchJobs = React.lazy(() => import("./pages/employee/SearchJobs"));
const EmployeeProfile = React.lazy(
  () => import("./pages/employee/EmployeeProfile"),
);
const JobDetails = React.lazy(() => import("./pages/employee/JobDetails"));
const AdminPayment = React.lazy(() => import("./pages/admin/AdminPayment.jsx"));
const AdminBulkLaborRequests = React.lazy(
  () => import("./pages/admin/AdminBulkLaborRequests.jsx"),
);
const AdminBulkRequestDetail = React.lazy(
  () => import("./pages/admin/AdminBulkRequestDetail.jsx"),
);
const AdminBulkRequestSendResponse = React.lazy(
  () => import("./pages/admin/AdminBulkRequestSendResponse.jsx"),
);
const AdminBulkRequestAwaitingPayment = React.lazy(
  () => import("./pages/admin/AdminBulkRequestAwaitingPayment.jsx"),
);
const ReviewJob = React.lazy(() => import("./pages/admin/ReviewJob.jsx"));
const BlogPreview = React.lazy(() => import("./pages/admin/BlogPreview.jsx"));

/* --------------------------------------------------------------------------
   Error, NotFound, and Offline Page Components
-------------------------------------------------------------------------- */

const getIsOnline = () => typeof navigator === "undefined" || navigator.onLine;

const pageStateButtonClass =
  "inline-flex w-full items-center justify-center rounded-[6.25rem] bg-primary-40 px-6 py-3 text-Medium-Body-Large tracking-[0.03125rem] text-primary-100 transition-colors duration-200 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40 focus-visible:ring-offset-2";

const PageState = ({
  title,
  subtitle,
  description,
  imageSrc = errorPageIllustration,
  imageClassName = "max-w-[20rem] sm:max-w-[26rem] md:max-w-[35rem]",
  actionLabel = "Go Back Home",
  actionTo = "/",
  onAction,
  actionClassName = "max-w-[18.5rem]",
}) => {
  const actionClasses = `${pageStateButtonClass} ${actionClassName}`;

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#FAFAFA] px-4 py-10 font-inter text-center sm:px-6 sm:py-12 md:px-8 md:py-16">
      <section className="flex w-full max-w-[75rem] flex-col items-center gap-5 sm:gap-6">
        <h1 className="max-w-full text-[2rem] font-semibold leading-tight tracking-[-0.015625rem] text-primary-10 sm:text-[2.75rem] md:text-[3.5625rem] md:leading-[4rem]">
          {title}
        </h1>

        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          className={`h-auto w-full ${imageClassName}`}
        />

        <div className="flex w-full max-w-[55.125rem] flex-col gap-2 px-1">
          {subtitle ? (
            <p className="text-lg font-medium leading-7 text-neutral-20 md:text-Medium-Title-Large">
              {subtitle}
            </p>
          ) : null}
          <p className="text-sm leading-6 tracking-[0.03125rem] text-neutral-40 sm:text-Regular-Body-Large">
            {description}
          </p>
        </div>

        {actionTo ? (
          <Link to={actionTo} className={actionClasses}>
            {actionLabel}
          </Link>
        ) : (
          <button type="button" onClick={onAction} className={actionClasses}>
            {actionLabel}
          </button>
        )}
      </section>
    </main>
  );
};

// ErrorPage: Displays error information when a route error occurs.
const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <PageState
      title="Oops! Something Went Wrong"
      subtitle="Looks like something went off the path"
      description="An unexpected error occurred. Please return home and try again."
    />
  );
};

// NotFoundPage: Displays when no matching route is found (404).
const NotFoundPage = () => {
  return (
    <PageState
      title="Oops! Page Not Found"
      subtitle="Looks like you’ve wandered off the path"
      description="The page you’re looking for might have been removed, renamed, or never existed."
    />
  );
};

// OfflinePage: Displays when the user is offline.
const OfflinePage = () => {
  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <PageState
      title="You’re Offline!"
      description="Please check your internet connection and try again."
      imageSrc={offlinePageIllustration}
      imageClassName="max-w-[18rem] sm:max-w-[24rem] md:max-w-[31.5rem]"
      actionLabel="Try Again"
      actionTo={null}
      onAction={handleRetry}
      actionClassName="max-w-[13rem]"
    />
  );
};

/* --------------------------------------------------------------------------
   Main App Component and Routing Setup
-------------------------------------------------------------------------- */

function App() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const [isOnline, setIsOnline] = useState(getIsOnline);

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(getIsOnline());
    };

    [errorPageIllustration, offlinePageIllustration].forEach((src) => {
      const image = new Image();
      image.src = src;
    });

    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);

    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
    };
  }, []);

  if (!isOnline) {
    return <OfflinePage />;
  }

  // Create the router with our routes including error boundaries and a 404 route.
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        {/* Public / Root Routes */}
        <Route
          path="/"
          element={
            <GoogleOAuthProvider clientId={clientId}>
              <RootLayout />
            </GoogleOAuthProvider>
          }
          errorElement={<ErrorPage />}
        >
          <Route
            index
            element={
              <RedirectIfAuthenticated>
                <LandingPage />
              </RedirectIfAuthenticated>
            }
          />
          <Route
            path="signup"
            element={
              <RedirectIfAuthenticated>
                <Signup />
              </RedirectIfAuthenticated>
            }
          />
          <Route
            path="login"
            element={
              <RedirectIfAuthenticated>
                <Login />
              </RedirectIfAuthenticated>
            }
          />
          <Route path="checkemail" element={<CheckEmail />} />
          <Route path="forgotpassword" element={<ForgotPassword />} />
          <Route path="changepassword" element={<ChangePassword />} />
          <Route path="completed" element={<Completed />} />
          <Route path="verifyemail" element={<VerifyEmail />} />
          <Route path="passwordcompleted" element={<PasswordCompleted />} />
          <Route path="verifyPhone" element={<VerifyPhone />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<TermsAndConditions />} />
          {/* Catch-all route for 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Employee Routes */}
        <Route
          element={
            <Suspense fallback={<DashboardRouteSuspenseFallback />}>
              <DashboardLayout />
            </Suspense>
          }
          errorElement={<ErrorPage />}
        >
          <Route path="employee/dashboard" element={<EmployeeDashboard />} />
          <Route path="employee/resume" element={<EmployeeResume />} />
          <Route
            path="employee/notification"
            element={<EmployeeNotification />}
          />
          <Route path="employee/managejobs" element={<ManageJobs />} />
          <Route path="employee/portfolio" element={<EmployeeProject />} />
          <Route path="employee/payment" element={<EmployeePayment />} />
          <Route path="employee/profile" element={<EmployeeProfile />} />
          <Route path="employee/support" element={<EmployeeSupport />} />
          <Route path="employee/settings" element={<EmployeeSettings />} />
          <Route path="employee/projects/:id" element={<ViewProject />} />
          <Route path="employee/jobs/:id" element={<JobDetails />} />
          <Route path="employee/blog" element={<EmployeeBlog />} />
          <Route path="employee/searchjobs" element={<SearchJobs />} />
          <Route path="employee/singleblog/:id" element={<EmployeeBlogID />} />
          {/* <Route path="employee/verifyId" element={<VerifyId />} /> */}
        </Route>

        {/* Employer Routes */}
        <Route
          element={
            <Suspense fallback={<DashboardRouteSuspenseFallback />}>
              <DashboardLayout />
            </Suspense>
          }
          errorElement={<ErrorPage />}
        >
          <Route path="employer/dashboard" element={<EmployerDashboard />} />
          <Route path="employer/jobs" element={<EmployerJobs />} />
          <Route path="employer/createjobs" element={<CreateJobs />} />
          <Route path="employer/notifications" element={<Notification />} />
          <Route path="employer/projects" element={<Projects />} />
          <Route path="employer/payments" element={<Payment />} />
          <Route path="employer/profile" element={<Profile />} />
          <Route path="employer/support" element={<Support />} />
          <Route path="employer/settings" element={<Settings />} />
          <Route
            path="employer/bulk-labor-requests"
            element={<BulkLaborRequests />}
          />
          <Route
            path="employer/bulk-labor-requests/create"
            element={<BulkLaborRequestsCreate />}
          />
          <Route
            path="employer/bulk-labor-requests/:requestId/assigned-talents"
            element={<AssignedTalents />}
          />
          <Route
            path="employer/job_candidates/:id"
            element={<JobCandidates />}
          />
          <Route path="employer/blog" element={<Blog />} />
          <Route path="employer/singleblog/:id" element={<BlogID />} />
        </Route>

        {/* Admin Routes */}
        <Route
          element={
            <Suspense fallback={<DashboardRouteSuspenseFallback />}>
              <DashboardLayout />
            </Suspense>
          }
          errorElement={<ErrorPage />}
        >
          <Route path="admin/dashboard" element={<AdminDashboard />} />
          <Route path="admin/notification" element={<AdminNotification />} />
          <Route path="admin/jobmanagement" element={<JobMangement />} />
          <Route path="admin/employers" element={<Employers />} />
          <Route path="admin/employees" element={<Employees />} />
          <Route path="admin/blog" element={<AdminBlog />} />
          <Route
            path="admin/project-management"
            element={<ProjectManagement />}
          />
          <Route path="admin/support" element={<AdminSupport />} />
          <Route path="admin/payment" element={<AdminPayment />} />
          <Route
            path="admin/bulk-labor-requests"
            element={<AdminBulkLaborRequests />}
          />
          <Route
            path="admin/bulk-labor-requests/:requestId"
            element={<AdminBulkRequestDetail />}
          />
          <Route
            path="admin/bulk-labor-requests/:requestId/send-response"
            element={<AdminBulkRequestSendResponse />}
          />
          <Route
            path="admin/bulk-labor-requests/:requestId/awaiting-payment"
            element={<AdminBulkRequestAwaitingPayment />}
          />
          <Route path="admin/reviewJob/:id" element={<ReviewJob />} />
          <Route path="admin/blogpreview" element={<BlogPreview />} />
          <Route path="admin/singleblog/:id" element={<AdminBlogID />} />
        </Route>
      </Route>,
    ),
  );

  return <RouterProvider router={router} />;
}

export default App;
