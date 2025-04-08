/* eslint-disable react/prop-types */
// import { useState } from "react"; // Import useState
import { Bell, ChevronRight, CircleAlert } from "lucide-react";
import PageTitle from "../../components/PageTitle"; // Assuming this path is correct
import suitCase2icon from "../../assets/Suitcase2icon.svg"; // Assuming this path is correct
import mapPinicon from "../../assets/MapPinicon.svg"; // Assuming this path is correct
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css"; // Recommended base style for react-tabs
import EmptyState from "../../components/EmptyState"; // Assuming this path is correct

// --- Mock Data Conforming to the New Structure ---
const mockNotificationData = {
  unread_count: 2, // Example: 2 unread notifications
  notifications: [
    {
      id: "a1b2c3d4-e5f6-7890-1234-567890abcdef",
      reference: "APP_NOTIF_001",
      created_at: "2025-04-07T09:15:00Z",
      updated_at: "2025-04-07T09:15:00Z",
      title: "New Job Application Received",
      key: "job_application", // Key for styling and filtering
      description:
        "John Doe applied for the Senior Frontend Developer position.",
      viewed: false, // Unread
      job: {
        title: "Senior Frontend Developer",
        location: "New York, USA",
        type: "full_time",
        status: "open",
        salary_range_min: 90000,
        salary_range_max: 120000,
        description: "Seeking an experienced frontend developer...",
        responsibilities: "Develop user interfaces...",
        requirements: "React, TypeScript, CSS...",
        qualifications: "BSc in Computer Science...",
        compensation: "Competitive salary + benefits",
        skills: "React,TypeScript,JavaScript,HTML,CSS",
        id: "job_id_123",
        reference: "JOB_REF_123",
        created_at: "2025-04-01T10:00:00Z",
        updated_at: "2025-04-01T10:00:00Z",
        user: {
          // Company that posted the job
          id: "user_id_company_A",
          reference: "COMP_A_REF",
          created_at: "2025-01-10T08:00:00Z",
          updated_at: "2025-01-10T08:00:00Z",
          photo: "/images/company_a_logo.png", // Placeholder path
          name: "Tech",
          last_name: "Solutions Inc.",
          company_name: "Tech Solutions Inc.",
          email: "hr@techsolutions.com",
          phone: "123-456-7890",
        },
        applicants_count: 5,
        shortlisted_count: 1,
        saved: false,
      },
      project: null, // Not related to a project
      user: null, // Specific user action not the primary focus here
    },
    {
      id: "b2c3d4e5-f6a7-8901-b2c3-d4e5f6a7b8c9",
      reference: "PROJ_NOTIF_001",
      created_at: "2025-04-06T14:30:00Z",
      updated_at: "2025-04-06T14:30:00Z",
      title: "Project Milestone Approved",
      key: "project_approved", // Key for styling and filtering
      description: "Milestone 2 for 'Website Redesign' has been approved.",
      viewed: false, // Unread
      job: null,
      project: {
        title: "Website Redesign",
        status: "in_progress",
        description: "Complete redesign of the corporate website.",
        progress: 50,
        start_date: "2025-03-01",
        id: "proj_id_456",
        reference: "PROJ_REF_456",
        created_at: "2025-02-20T11:00:00Z",
        updated_at: "2025-04-06T14:30:00Z",
        media: [],
        user: {
          // User (client/company) associated with the project
          id: "user_id_company_B",
          reference: "COMP_B_REF",
          created_at: "2025-01-15T09:00:00Z",
          updated_at: "2025-01-15T09:00:00Z",
          photo: "/images/company_b_logo.png", // Placeholder path
          name: "Creative",
          last_name: "Designs LLC",
          company_name: "Creative Designs LLC",
          email: "contact@creativedesigns.com",
          phone: "987-654-3210",
        },
      },
      user: null,
    },
    {
      id: "c3d4e5f6-a7b8-9012-c3d4-e5f6a7b8c9d0",
      reference: "ACC_NOTIF_001",
      created_at: "2025-04-05T09:00:00Z",
      updated_at: "2025-04-05T09:00:00Z",
      title: "Account Verification Required",
      key: "account_update", // Key for styling and filtering
      description: "Please update your payment method for continued service.",
      viewed: true, // Read
      job: null,
      project: null,
      user: {
        // User whose account needs update
        id: "user_id_company_A", // Assuming it's for Tech Solutions Inc.
        reference: "COMP_A_REF",
        created_at: "2025-01-10T08:00:00Z",
        updated_at: "2025-01-10T08:00:00Z",
        photo: "/images/company_a_logo.png",
        name: "Tech",
        last_name: "Solutions Inc.",
        company_name: "Tech Solutions Inc.",
        email: "hr@techsolutions.com",
        phone: "123-456-7890",
      },
    },
    {
      id: "d4e5f6a7-b8c9-0123-d4e5-f6a7b8c9d0e1",
      reference: "DISP_NOTIF_001",
      created_at: "2025-04-04T11:00:00Z",
      updated_at: "2025-04-04T11:00:00Z",
      title: "New Dispute Opened",
      key: "dispute_opened", // Key for styling and filtering
      description:
        "A dispute has been opened regarding project 'PROJ_REF_XYZ'.",
      viewed: true, // Read
      job: null,
      project: null, // Could potentially link to the project here if needed
      user: {
        // User who opened the dispute (or associated company)
        id: "user_id_company_C",
        reference: "COMP_C_REF",
        created_at: "2025-02-01T10:00:00Z",
        updated_at: "2025-02-01T10:00:00Z",
        photo: "/images/company_c_logo.png",
        name: "Global",
        last_name: "Enterprises",
        company_name: "Global Enterprises",
        email: "support@globalent.com",
        phone: "555-555-5555",
      },
    },
    {
      id: "e5f6a7b8-c9d0-1234-e5f6-a7b8c9d0e1f2",
      reference: "APP_NOTIF_002",
      created_at: "2025-04-03T16:45:00Z",
      updated_at: "2025-04-03T16:45:00Z",
      title: "Application Shortlisted",
      key: "application_shortlisted", // Key for styling and filtering
      description: "Jane Smith's application for QA Engineer was shortlisted.",
      viewed: true, // Read
      job: {
        title: "QA Engineer",
        location: "Remote",
        type: "contract",
        status: "open",
        salary_range_min: 70000,
        salary_range_max: 90000,
        description: "Quality assurance testing...",
        responsibilities: "Test planning and execution...",
        requirements: "Selenium, Jira...",
        qualifications: "Experience in QA...",
        compensation: "Hourly rate",
        skills: "Selenium,Jira,Testing",
        id: "job_id_456",
        reference: "JOB_REF_456",
        created_at: "2025-03-20T12:00:00Z",
        updated_at: "2025-03-20T12:00:00Z",
        user: {
          // Company that posted the job
          id: "user_id_company_B",
          reference: "COMP_B_REF",
          created_at: "2025-01-15T09:00:00Z",
          updated_at: "2025-01-15T09:00:00Z",
          photo: "/images/company_b_logo.png",
          name: "Creative",
          last_name: "Designs LLC",
          company_name: "Creative Designs LLC",
          email: "contact@creativedesigns.com",
          phone: "987-654-3210",
        },
        applicants_count: 15,
        shortlisted_count: 3,
        saved: true,
      },
      project: null,
      user: null,
    },
  ],
};

// --- Helper Function to Format Date ---
const formatDate = (isoString) => {
  if (!isoString) return "N/A";
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      // hour: '2-digit',
      // minute: '2-digit',
      // timeZoneName: 'short' // Optional: include timezone
    });
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Invalid Date";
  }
};

// --- Notification Card Component (Updated) ---
const NotificationCard = ({ notification }) => {
  // Renamed prop for clarity
  // Define styles based on the 'key'
  const notificationStyles = {
    job_application: "bg-[#ECF1DF] border border-[#466804]",
    application_shortlisted: "bg-[#E0F2FE] border border-[#0284C7]", // Example style
    project_approved: "bg-[#FFEBDB] border border-[#A83A00]",
    project_update: "bg-[#FEF9C3] border border-[#CA8A04]", // Example style
    account_update: "bg-[#FFEAE4] border border-[#C10012]",
    dispute_opened: "bg-[#FEE2E2] border border-[#DC2626]", // Example style
    default: "bg-gray-100 border border-gray-300", // Fallback style
  };
  const iconStyles = {
    job_application: "bg-[#466804]",
    application_shortlisted: "bg-[#0284C7]",
    project_approved: "bg-[#A83A00]",
    project_update: "bg-[#CA8A04]",
    account_update: "bg-[#C10012]",
    dispute_opened: "bg-[#DC2626]",
    default: "bg-gray-500",
  };

  const colorClasses =
    notificationStyles[notification.key] || notificationStyles.default;
  const iconclasses = iconStyles[notification.key] || iconStyles.default;

  // Determine icon based on key category (example logic)
  const isAlertIcon = ["account_update", "dispute_opened"].includes(
    notification.key,
  );

  // Get dynamic data, checking for existence
  const companyName =
    notification.job?.user?.company_name ||
    notification.project?.user?.company_name ||
    notification.user?.company_name || // Fallback to top-level user if applicable
    "N/A";

  const location = notification.job?.location || "N/A"; // Primarily use job location

  const formattedDate = formatDate(notification.created_at);

  return (
    <div
      className={`flex h-auto w-full cursor-pointer flex-row items-start justify-start gap-[1rem] self-stretch rounded-[0.5rem] ${colorClasses} pb-[1.5rem] pl-[1.5rem] pr-[1.5rem] pt-[1rem] md:min-h-[9.0625rem] md:pb-[1rem]`} // Use min-h for auto height
    >
      <div
        className={`flex h-[2.5rem] w-[2.5rem] flex-shrink-0 items-center justify-center ${iconclasses} rounded-[6.25rem] p-[0.5rem]`} // Centered icon
      >
        {isAlertIcon ? (
          <CircleAlert className="h-[1.5rem] w-[1.5rem] text-white" /> // Adjusted size
        ) : (
          <Bell className="h-[1.5rem] w-[1.5rem] text-white" /> // Adjusted size
        )}
      </div>

      <div className="flex h-auto w-full flex-col gap-[0.5rem] md:gap-[1rem]">
        <div className="flex h-auto w-full flex-col gap-[0.25rem]">
          <div className="flex h-auto w-full flex-row items-start justify-between">
            <p className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Body-Large">
              {notification.title || "Notification Title"}
            </p>
            {/* Consider adding onClick handler here if needed */}
            <ChevronRight className="h-5 w-5 flex-shrink-0 text-gray-500" />
          </div>

          <div className="w-[90%] md:w-full">
            {" "}
            {/* Allow full width on medium+ */}
            <p className="text-wrap text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
              {notification.description || "Notification description."}
            </p>
          </div>
        </div>
        <div className="flex h-auto w-full flex-col flex-wrap justify-start gap-x-[1rem] gap-y-[0.5rem] md:flex-row md:items-center">
          {" "}
          {/* Added flex-wrap and gaps */}
          {companyName !== "N/A" && (
            <div className="flex w-fit flex-row items-center gap-[0.25rem] text-Regular-Body-Medium lg:text-Regular-Body-Large">
              {" "}
              {/* Adjusted gap */}
              <img
                className="h-[1rem] w-[1rem] flex-shrink-0 md:h-[1.25rem] md:w-[1.25rem]" // Slightly smaller icons
                src={suitCase2icon}
                alt="Company icon"
              />
              <p className="text-nowrap text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                {companyName}
              </p>
            </div>
          )}
          {location !== "N/A" && (
            <div className="flex w-fit flex-row items-center gap-[0.25rem] text-[1rem] font-normal leading-[1.75rem]">
              {" "}
              {/* Adjusted gap */}
              <img
                className="h-[1rem] w-[1rem] flex-shrink-0 md:h-[1.25rem] md:w-[1.25rem]" // Slightly smaller icons
                src={mapPinicon}
                alt="Location icon"
              />
              <p className="text-nowrap text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                {location}
              </p>
            </div>
          )}
          <div className="flex w-fit flex-row items-center gap-[0.25rem]">
            {" "}
            {/* Adjusted gap - always show date */}
            <img
              className="h-[1rem] w-[1rem] flex-shrink-0 md:h-[1.25rem] md:w-[1.25rem]" // Slightly smaller icons
              src="/images/calender.svg" // Assuming this path is correct
              alt="Calendar icon"
            />
            <p className="text-nowrap text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
              {formattedDate}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main AdminNotification Component (Updated) ---
const AdminNotification = () => {
  const notificationData = mockNotificationData; // Use the mock data

  // Filter logic - adjust keys as needed based on your actual backend keys
  const applicationNotifications = notificationData.notifications.filter((n) =>
    ["job_application", "application_shortlisted"].includes(n.key),
  );
  const projectNotifications = notificationData.notifications.filter(
    (n) => ["project_approved", "project_update"].includes(n.key), // Add other project-related keys
  );
  const disputeNotifications = notificationData.notifications.filter(
    (n) => ["dispute_opened", "dispute_resolved"].includes(n.key), // Add other dispute-related keys
  );

  // Simple component to display when a filtered tab has no items
  const NoNotificationsMessage = ({ type }) => (
    <div className="p-4 text-center text-neutral-50">
      No {type} notifications found.
    </div>
  );

  return notificationData.notifications.length > 0 ? (
    <div className="flex min-h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit md:p-6">
      {" "}
      {/* Added padding */}
      {/* Commented out Header/Search Bar Section */}
      {/* <div className="hidden h-auto w-full flex-col items-start justify-between self-stretch bg-white p-[1rem] md:flex md:flex-row md:items-center"> ... </div> */}
      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border border-neutral-80 px-[0.5rem] py-[1.5rem] md:p-[2rem]">
        {" "}
        {/* Added py padding */}
        <PageTitle
          tittle="Notifications"
          // Use the actual unread count from data
          subTitle={`You have ${notificationData?.unread_count || "0"} unread notifications`}
        />
        {/* Tabs */}
        <Tabs
          defaultIndex={0}
          className="flex h-auto w-full flex-col gap-[2rem]" // Removed md:px-[0rem]
        >
          <TabList className="flex h-auto w-[100%] flex-row flex-wrap items-center justify-start gap-[0.5rem] border-b border-neutral-80 pb-2 md:gap-[1rem]">
            {" "}
            {/* Added wrap and bottom border */}
            <Tab
              selectedClassName="!bg-[#466804] !text-white outline-none border-[#466804]" // Use !important prefix if needed, ensure border color matches selected bg
              className="flex cursor-pointer items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:bg-gray-100 md:px-[1.5rem] md:text-Medium-Body-Large"
            >
              All ({notificationData.notifications.length})
            </Tab>
            <Tab
              selectedClassName="!bg-[#466804] !text-white outline-none border-[#466804]"
              className="flex cursor-pointer items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:bg-gray-100 md:px-[1.5rem] md:text-Medium-Body-Large"
            >
              Applications ({applicationNotifications.length})
            </Tab>
            <Tab
              selectedClassName="!bg-[#466804] !text-white outline-none border-[#466804]"
              className="flex cursor-pointer items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:bg-gray-100 md:px-[1.5rem] md:text-Medium-Body-Large"
            >
              Projects ({projectNotifications.length})
            </Tab>
            <Tab
              selectedClassName="!bg-[#466804] !text-white outline-none border-[#466804]"
              className="flex cursor-pointer items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:bg-gray-100 md:px-[1.5rem] md:text-Medium-Body-Large"
            >
              Disputes ({disputeNotifications.length})
            </Tab>
            {/* Add other tabs like Account/System if needed */}
          </TabList>

          {/* All */}
          <TabPanel>
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
              {notificationData.notifications.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  notification={notification} // Pass the full notification object
                />
              ))}
            </div>
          </TabPanel>

          {/* Applications */}
          <TabPanel>
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
              {applicationNotifications.length > 0 ? (
                applicationNotifications.map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                  />
                ))
              ) : (
                <NoNotificationsMessage type="application" />
              )}
            </div>
          </TabPanel>

          {/* Projects */}
          <TabPanel>
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
              {projectNotifications.length > 0 ? (
                projectNotifications.map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                  />
                ))
              ) : (
                <NoNotificationsMessage type="project" />
              )}
            </div>
          </TabPanel>

          {/* Disputes */}
          <TabPanel>
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
              {disputeNotifications.length > 0 ? (
                disputeNotifications.map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                  />
                ))
              ) : (
                <NoNotificationsMessage type="dispute" />
              )}
            </div>
          </TabPanel>
          {/* Add TabPanels for other filters if created */}
        </Tabs>
      </div>
    </div>
  ) : (
    // Empty State when there are ZERO notifications overall
    <EmptyState
      title="Notifications"
      subTitle="You have no notifications" // Updated subtitle for clarity
      img={"/images/emptyNotification.svg"} // Assuming this path is correct
      description={"You have no notifications yet!"}
      subDescription="Looks like you have not received any notification yet. Your notifications will appear here when you do."
    />
  );
};

export default AdminNotification;

// --- Mock Components (for testing purposes if not available) ---
// You should have these defined correctly in your project structure

// const PageTitle = ({ tittle, subTitle }) => (
//  <div>
//    <h1 className="text-xl font-bold">{tittle}</h1>
//    <p className="text-sm text-gray-500">{subTitle}</p>
//  </div>
// );

// const EmptyState = ({ title, subTitle, img, description, subDescription }) => (
//   <div className="flex flex-col items-center justify-center h-screen text-center p-4">
//      <PageTitle tittle={title} subTitle={subTitle} />
//      <img src={img} alt="Empty state" className="w-40 h-40 my-4" />
//      <p className="font-semibold">{description}</p>
//      <p className="text-sm text-gray-500 mt-2">{subDescription}</p>
//   </div>
// );

// --- END Mock Components ---
