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
// import SentEmail from "./pages/auth/SentEmail";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ChangePassword from "./pages/auth/ChangePassword";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Completed from "./pages/auth/Completed";
import VerifyEmail from "./pages/auth/verifyEmail";
import PasswordCompleted from "./pages/auth/PasswordCompleted";
import VerifyPhone from "./pages/auth/VerifyPhone";
import DashboardLayout from "./pages/DashboardLayout";

import EmployerJobs from "./pages/employer/Jobs";
import EmployeeResume from "./pages/employee/Resume";
import EmployerDashboard from "./pages/employer/EmployerDashboard";

import Profile from "./pages/employer/Profile";
import Settings from "./pages/employer/Settings";
import Notification from "./pages/employer/Notification";
import Projects from "./pages/employer/Projects";
import Payment from "./pages/employer/Payment";
import Support from "./pages/employer/Support";
import CreateJobs from "./pages/employer/CreateJobs";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard.jsx";
import EmployeeNotification from "./pages/employee/EmployeeNotification.jsx";
import ManageJobs from "./pages/employee/ManageJobs.jsx";
import EmployeeSettings from "./pages/employee/EmployeeSettings.jsx";
import EmployeeSupport from "./pages/employee/EmployeeSupport.jsx";
import EmployerProject from "./pages/employee/EmployerProject.jsx";
import EmployeePayment from "./pages/employee/EmployeePayment.jsx";
import JobCandidates from "./pages/employer/JobCandidates.jsx";
import Blog from "./pages/employer/Blog.jsx";
import ViewProject from "./pages/employee/ViewProject.jsx";
import AdminDashboard from "./pages/admin/adminDashboard.jsx";
import { AdminNotification } from "./pages/admin/AdminNotification.jsx";
import JobMangement from "./pages/admin/JobMangement.jsx";
import Employees from "./pages/admin/Employees.jsx";
import Employers from "./pages/admin/Employers.jsx";
import ProjectManagement from "./pages/admin/ProjectManagement.jsx";
import AdminBlog from "./pages/admin/Blog.jsx";
import { AdminSupport } from "./pages/admin/AdminSupport.jsx";
import SearchJobs from "./pages/employee/SearchJobs.jsx";
import EmployeeProfile from "./pages/employee/EmployeeProfile.jsx";

function App() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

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
          <Route path="/" index element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkemail" element={<CheckEmail />} />
          {/* <Route path="/sentemail" element={<SentEmail />} /> */}
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/changepassword" element={<ChangePassword />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/verifyemail" element={<VerifyEmail />} />
          <Route path="/passwordcompleted" element={<PasswordCompleted />} />
          <Route path="/verifyPhone" element={<VerifyPhone />} />
        </Route>

        {/* Employee */}
        <Route path="/" element={<DashboardLayout />}>
          <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
          <Route path="/employee/resume" element={<EmployeeResume />} />
          <Route
            path="/employee/notification"
            element={<EmployeeNotification />}
          />
          <Route path="/employee/managejobs" element={<ManageJobs />} />
          <Route path="/employee/portfolio" element={<EmployerProject />} />

          <Route path="/employee/payment" element={<EmployeePayment />} />
          <Route path="/employee/profile" element={<EmployeeProfile />} />
          <Route path="/employee/support" element={<EmployeeSupport />} />
          <Route path="/employee/settings" element={<EmployeeSettings />} />
          <Route path="/employee/projects/:id" element={<ViewProject />} />
          <Route path="/employee/blog" element={<Blog />} />
          <Route path="/employee/Searchjobs" element={<SearchJobs />} />
        </Route>

        {/* Employer */}
        <Route path="/" element={<DashboardLayout />}>
          <Route path="/employer/dashboard" element={<EmployerDashboard />} />
          <Route path="/employer/jobs" element={<EmployerJobs />} />
          <Route path="/employer/createjobs" element={<CreateJobs />} />
          <Route path="/employer/notifications" element={<Notification />} />
          <Route path="/employer/projects" element={<Projects />} />

          <Route path="/employer/payments" element={<Payment />} />
          <Route path="/employer/profile" element={<Profile />} />
          <Route path="/employer/support" element={<Support />} />
          <Route path="/employer/settings" element={<Settings />} />
          <Route
            path="/employer/job_candidates/:id"
            element={<JobCandidates />}
          />
          <Route path="/employer/blog" element={<Blog />} />
        </Route>

        {/* admin */}
        <Route path="/" element={<DashboardLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/notification" element={<AdminNotification />} />
          <Route path="/admin/jobmanagement" element={<JobMangement />} />
          <Route path="/admin/employers" element={<Employers />} />
          <Route path="/admin/employees" element={<Employees />} />
          <Route path="/admin/blog" element={<AdminBlog />} />
          <Route
            path="/admin/project-management"
            element={<ProjectManagement />}
          />
          <Route path="/admin/support" element={<AdminSupport />} />
        </Route>
      </Route>,
    ),
  );

  return <RouterProvider router={router} />;
}

export default App;
