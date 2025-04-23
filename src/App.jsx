import React, { Suspense } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import RootLayout from "./pages/RootLayout";
import LandingPage from "./pages/landingpage/LandingPage";
import Signup from "./pages/auth/signup";
import Login from "./pages/auth/Login";
import CheckEmail from "./pages/auth/CheckEmail";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ChangePassword from "./pages/auth/ChangePassword";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Completed from "./pages/auth/Completed";
import VerifyEmail from "./pages/auth/verifyEmail";
import PasswordCompleted from "./pages/auth/PasswordCompleted";
import VerifyPhone from "./pages/auth/VerifyPhone";
import RedirectIfAuthenticated from "./middleware/RedirectIfAuthenticated";

// Lazy-loaded components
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
const ReviewJob = React.lazy(() => import("./pages/admin/ReviewJob.jsx"));
const BlogPreview = React.lazy(() => import("./pages/admin/BlogPreview.jsx"));

function App() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  // Loading component
  const Loading = () => (
    <div className="flex h-screen items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900"></div>
    </div>
  );

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route
          path="/"
          element={
            <GoogleOAuthProvider clientId={clientId}>
              <RootLayout />
            </GoogleOAuthProvider>
          }
        >
          <Route index element={<LandingPage />} />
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
        </Route>

        {/* Employee Routes */}
        <Route
          path="/"
          element={
            <Suspense fallback={<Loading />}>
              <DashboardLayout />
            </Suspense>
          }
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
        </Route>

        {/* Employer Routes */}
        <Route
          path="/"
          element={
            <Suspense fallback={<Loading />}>
              <DashboardLayout />
            </Suspense>
          }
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
            path="employer/job_candidates/:id"
            element={<JobCandidates />}
          />
          <Route path="employer/blog" element={<Blog />} />
          <Route path="employer/singleblog/:id" element={<BlogID />} />
        </Route>

        {/* Admin Routes */}
        <Route
          path="/"
          element={
            <Suspense fallback={<Loading />}>
              <DashboardLayout />
            </Suspense>
          }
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
