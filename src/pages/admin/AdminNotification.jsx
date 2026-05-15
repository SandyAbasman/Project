/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Bell, ChevronRight, CircleAlert, Clock } from "lucide-react";
import PageTitle from "../../components/PageTitle";
import suitCase2icon from "../../assets/Suitcase2icon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { EmptyState } from "../employer/EmptyState";
import Button from "../../components/Button";
import {
  useGetAdminNotificationsQuery,
  useViewNotificationsMutation,
} from "../../redux/adminSlice";
import Loading from "../../components/Loading";
import AdminUpperLayout from "../../components/AdminUpperLayout";
import { NotificationDetailModal } from "../../components/NotificationDetailModal";
import { isNotificationViewed } from "../../utils/notification-read-state";
import { toast } from "react-toastify";

const formatDate = (isoString) => {
  if (!isoString) return "N/A";
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "Invalid Date";
  }
};

const NoNotificationsMessage = ({ type }) => (
  <div className="p-4 text-center text-neutral-50">
    No {type} notifications found.
  </div>
);

const NOTIFICATIONS_PAGE_SIZE = 10;

/** Figma 1442:27009 / 27010 / 27011 — same pill tabs as Payment screens */
const NOTIFICATION_TAB_CLASS =
  "shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-solid border-primary-40 bg-primary-100 px-3 py-2 text-center text-Medium-Body-Medium tracking-[0.5px] text-primary-40 outline-none ring-0 transition-colors duration-200 hover:!bg-primary-40 hover:!text-white focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 md:px-6 md:py-2.5 md:text-Medium-Body-Large lg:px-8";

const NOTIFICATION_TAB_SELECTED_CLASS =
  "!border-primary-40 !bg-primary-40 !text-white outline-none ring-0 transition-colors duration-200 hover:!bg-primary-30 hover:!text-white focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0";

const AdminNotification = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [page, setPage] = useState(0);
  const [isOverlay, setIsOverlay] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const {
    data: notificationData,
    isLoading,
    isError,
  } = useGetAdminNotificationsQuery();
  const [viewNotifications, { isLoading: isMarkingAllRead }] =
    useViewNotificationsMutation();

  const markNotificationRead = (notificationId) => {
    if (notificationId) {
      viewNotifications({ notification_ids: [notificationId] });
    }
  };

  const handleNotificationClick = (notification) => {
    markNotificationRead(notification?.id);
    setSelectedNotification(notification);
    setIsOverlay(true);
  };

  const handleNotificationCardClick = (notification) => {
    const key = notification?.key;

    if (key === "job_accepted" || key === "job_application") {
      markNotificationRead(notification?.id);
      navigate("/admin/jobmanagement");
      return;
    }

    if (key === "projects") {
      markNotificationRead(notification?.id);
      navigate("/admin/project-management");
      return;
    }

    handleNotificationClick(notification);
  };

  const notificationsList = Array.isArray(notificationData?.notifications)
    ? notificationData.notifications
    : [];

  const handleMarkAllAsRead = async () => {
    const ids = notificationsList
      .filter((n) => n && !isNotificationViewed(n))
      .map((n) => n.id)
      .filter(Boolean);
    if (ids.length === 0) return;
    try {
      await viewNotifications({ notification_ids: ids }).unwrap();
      toast.success("All notifications marked as read");
    } catch {
      toast.error("Could not mark all notifications as read");
    }
  };

  const hasUnreadInList = notificationsList.some(
    (n) => n && !isNotificationViewed(n),
  );

  const allNotifications = notificationsList.filter((n) => {
    if (!n) return false;
    if (n.key === "projects") return true;
    return n.job?.user != null && n.job?.payment_complete === true;
  });

  const jobsNotifications = allNotifications.filter((n) =>
    ["job_application", "job_approved", "new_job"].includes(n.key),
  );

  const projectsNotifications = allNotifications.filter(
    (n) => n.key === "projects",
  );

  const accountNotifications = allNotifications.filter(
    (n) => n.key === "account_update",
  );

  useEffect(() => {
    setPage(0);
  }, [activeTab]);

  const paginate = (list) => {
    const totalPages = Math.max(1, Math.ceil(list.length / NOTIFICATIONS_PAGE_SIZE));
    const slice = list.slice(
      page * NOTIFICATIONS_PAGE_SIZE,
      (page + 1) * NOTIFICATIONS_PAGE_SIZE,
    );
    return { slice, totalPages };
  };

  const allPaginated = paginate(allNotifications);
  const jobsPaginated = paginate(jobsNotifications);
  const projectsPaginated = paginate(projectsNotifications);
  const accountPaginated = paginate(accountNotifications);

  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  if (isError) return <div>Error loading notifications</div>;

  if (!allNotifications.length) {
    return (
      <div className="mb-[4rem] flex min-h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit">
        <AdminUpperLayout />
        <div className="flex h-full w-full flex-col items-start gap-[1.5rem] px-[0.5rem]">
          <PageTitle
            className="w-full"
            tittle="Notifications"
            subTitle="You have no notifications"
          />
          <EmptyState
            hideTitle
            img="/images/emptyNotification.svg"
            description="You have no notifications yet!"
            subDescription="Looks like you have not received any notification yet. Your notifications will appear here when you do."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mb-[4rem] flex min-h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <AdminUpperLayout />
      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] px-[0.5rem]">
        <PageTitle
          className="w-full"
          tittle="Notifications"
          subTitle={`You have ${notificationData?.unread_count ?? 0} unread notifications`}
        >
          <Button
            type="button"
            variant="outline"
            disabled={isMarkingAllRead || !hasUnreadInList}
            onClick={handleMarkAllAsRead}
            className="shrink-0 self-start"
          >
            {isMarkingAllRead ? "Marking…" : "Mark all as read"}
          </Button>
        </PageTitle>

        <Tabs
          selectedIndex={activeTab}
          onSelect={setActiveTab}
          className="flex h-auto w-full flex-col"
        >
          <TabList className="scrollbar-hide mb-8 flex w-full min-w-0 flex-row flex-nowrap items-center gap-1 overflow-x-auto pb-2 sm:gap-1.5">
            {[
              { label: "All" },
              { label: "Applications" },
              { label: "Projects" },
              // { label: "Account" },
            ].map(({ label }) => (
              <Tab
                key={label}
                className={NOTIFICATION_TAB_CLASS}
                selectedClassName={NOTIFICATION_TAB_SELECTED_CLASS}
              >
                {label}
              </Tab>
            ))}
          </TabList>

          {/* All */}
          <TabPanel>
            <div className="flex w-full flex-col gap-[1.5rem]">
              {allNotifications.length > 0 ? (
                <>
                  {allPaginated.slice.map((notification) => (
                    <NotificationCard
                      key={notification.id}
                      notification={notification}
                      onClick={() => handleNotificationCardClick(notification)}
                    />
                  ))}
                  {allPaginated.totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                      <Button
                        type="button"
                        disabled={page === 0}
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        variant="outline"
                      >
                        Previous
                      </Button>
                      <span className="font-inter text-Regular-Body-Small text-neutral-40">
                        Page {page + 1} of {allPaginated.totalPages}
                      </span>
                      <Button
                        type="button"
                        disabled={page >= allPaginated.totalPages - 1}
                        onClick={() => setPage((p) => Math.min(allPaginated.totalPages - 1, p + 1))}
                        variant="outline"
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <NoNotificationsMessage type="All" />
              )}
            </div>
          </TabPanel>

          {/* Jobs */}
          <TabPanel>
            <div className="flex w-full flex-col gap-[1.5rem]">
              {jobsNotifications.length > 0 ? (
                <>
                  {jobsPaginated.slice.map((notification) => (
                    <NotificationCard
                      key={notification.id}
                      notification={notification}
                      onClick={() => handleNotificationCardClick(notification)}
                    />
                  ))}
                  {jobsPaginated.totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                      <Button
                        type="button"
                        disabled={page === 0}
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        variant="outline"
                      >
                        Previous
                      </Button>
                      <span className="font-inter text-Regular-Body-Small text-neutral-40">
                        Page {page + 1} of {jobsPaginated.totalPages}
                      </span>
                      <Button
                        type="button"
                        disabled={page >= jobsPaginated.totalPages - 1}
                        onClick={() => setPage((p) => Math.min(jobsPaginated.totalPages - 1, p + 1))}
                        variant="outline"
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <NoNotificationsMessage type="Jobs" />
              )}
            </div>
          </TabPanel>

          {/* Projects (projects) */}
          <TabPanel>
            <div className="flex w-full flex-col gap-[1.5rem]">
              {projectsNotifications.length > 0 ? (
                <>
                  {projectsPaginated.slice.map((notification) => (
                    <NotificationCard
                      key={notification.id}
                      notification={notification}
                      onClick={() => handleNotificationCardClick(notification)}
                    />
                  ))}
                  {projectsPaginated.totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                      <Button
                        type="button"
                        disabled={page === 0}
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        variant="outline"
                      >
                        Previous
                      </Button>
                      <span className="font-inter text-Regular-Body-Small text-neutral-40">
                        Page {page + 1} of {projectsPaginated.totalPages}
                      </span>
                      <Button
                        type="button"
                        disabled={page >= projectsPaginated.totalPages - 1}
                        onClick={() => setPage((p) => Math.min(projectsPaginated.totalPages - 1, p + 1))}
                        variant="outline"
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <NoNotificationsMessage type="Projects" />
              )}
            </div>
          </TabPanel>

          {/* Account */}
          <TabPanel>
            <div className="flex w-full flex-col gap-[1.5rem]">
              {accountNotifications.length > 0 ? (
                <>
                  {accountPaginated.slice.map((notification) => (
                    <NotificationCard
                      key={notification.id}
                      notification={notification}
                      onClick={() => handleNotificationCardClick(notification)}
                    />
                  ))}
                  {accountPaginated.totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
                      <Button
                        type="button"
                        disabled={page === 0}
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        variant="outline"
                      >
                        Previous
                      </Button>
                      <span className="font-inter text-Regular-Body-Small text-neutral-40">
                        Page {page + 1} of {accountPaginated.totalPages}
                      </span>
                      <Button
                        type="button"
                        disabled={page >= accountPaginated.totalPages - 1}
                        onClick={() => setPage((p) => Math.min(accountPaginated.totalPages - 1, p + 1))}
                        variant="outline"
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <NoNotificationsMessage type="Account" />
              )}
            </div>
          </TabPanel>
        </Tabs>
      </div>

      {isOverlay && (
        <NotificationDetailModal
          key={selectedNotification?.id ?? "notification-modal"}
          notification={selectedNotification}
          onClose={() => {
            setIsOverlay(false);
            setSelectedNotification(null);
          }}
        />
      )}
    </div>
  );
};

export default AdminNotification;

// const NotificationCard = ({ notification }) => {
//   const notificationStyles = {
//     job_application: "bg-[#ECF1DF] border border-[#466804]",
//     job_approved: "bg-[#FFEBDB] border border-[#A83A00]",
//     new_job: "bg-[#E0F2FE] border border-[#0284C7]",
//     job_status: "bg-[#FEF9C3] border border-[#CA8A04]",
//     application_status: "bg-[#FEF9C3] border border-[#CA8A04]",
//     application_deadline: "bg-[#FFEAE4] border border-[#C10012]",
//     account_update: "bg-[#FFEAE4] border border-[#C10012]",
//     default: "bg-gray-100 border border-gray-300",
//   };
//   const iconStyles = {
//     job_application: "bg-[#466804]",
//     job_approved: "bg-[#A83A00]",
//     new_job: "bg-[#0284C7]",
//     job_status: "bg-[#CA8A04]",
//     application_status: "bg-[#CA8A04]",
//     application_deadline: "bg-[#C10012]",
//     account_update: "bg-[#C10012]",
//     default: "bg-gray-500",
//   };

//   const colorClasses =
//     notificationStyles[notification.key] || notificationStyles.default;
//   const iconclasses = iconStyles[notification.key] || iconStyles.default;
//   const isAlertIcon = ["account_update", "application_deadline"].includes(
//     notification.key,
//   );

//   const companyName =
//     notification.job?.user?.company_name ||
//     notification.project?.user?.company_name ||
//     notification.user?.company_name ||
//     "N/A";

//   const location = notification.job?.location || "N/A";
//   const formattedDate = formatDate(notification.created_at);

//   return (
//     <div
//       className={`flex h-auto w-full cursor-pointer flex-row items-start justify-start gap-[1rem] self-stretch rounded-[0.5rem] ${colorClasses} pb-[1.5rem] pl-[1.5rem] pr-[1.5rem] pt-[1rem] md:min-h-[9.0625rem] md:pb-[1rem]`}
//     >
//       <div
//         className={`flex h-[2.5rem] w-[2.5rem] flex-shrink-0 items-center justify-center ${iconclasses} rounded-[6.25rem] p-[0.5rem]`}
//       >
//         {isAlertIcon ? (
//           <CircleAlert className="h-[1.5rem] w-[1.5rem] text-white" />
//         ) : (
//           <Bell className="h-[1.5rem] w-[1.5rem] text-white" />
//         )}
//       </div>

//       <div className="flex h-auto w-full flex-col gap-[0.5rem] md:gap-[1rem]">
//         <div className="flex h-auto w-full flex-col gap-[0.25rem]">
//           <div className="flex h-auto w-full flex-row items-start justify-between">
//             <p className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Body-Large">
//               {notification.title || "Notification Title"}
//             </p>
//             <ChevronRight className="h-5 w-5 flex-shrink-0 text-gray-500" />
//           </div>

//           <div className="w-[90%] md:w-full">
//             <p className="text-wrap text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
//               {notification.description || "Notification description."}
//             </p>
//           </div>
//         </div>

//         <div className="flex h-auto w-full flex-col flex-wrap justify-start gap-x-[1rem] gap-y-[0.5rem] md:flex-row md:items-center">
//           {companyName !== "N/A" && (
//             <div className="flex w-fit flex-row items-center gap-[0.25rem] text-Regular-Body-Medium lg:text-Regular-Body-Large">
//               <img
//                 className="h-[1rem] w-[1rem] flex-shrink-0 md:h-[1.25rem] md:w-[1.25rem]"
//                 src={suitCase2icon}
//                 alt="Company icon"
//               />
//               <p className="text-nowrap text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
//                 {companyName}
//               </p>
//             </div>
//           )}
//           {location !== "N/A" && (
//             <div className="flex w-fit flex-row items-center gap-[0.25rem] text-[1rem] font-normal leading-[1.75rem]">
//               <img
//                 className="h-[1rem] w-[1rem] flex-shrink-0 md:h-[1.25rem] md:w-[1.25rem]"
//                 src={mapPinicon}
//                 alt="Location icon"
//               />
//               <p className="text-nowrap text-Regular-Body-Medium capitalize text-neutral-40 md:text-Regular-Body-Large">
//                 {location}
//               </p>
//             </div>
//           )}
//           <div className="flex w-fit flex-row items-center gap-[0.25rem]">
//             <img
//               className="h-[1rem] w-[1rem] flex-shrink-0 md:h-[1.25rem] md:w-[1.25rem]"
//               src="/images/calender.svg"
//               alt="Calendar icon"
//             />
//             <p className="text-nowrap text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
//               {formattedDate}
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
const NotificationCard = ({ notification, onClick }) => {
  const companyName =
    notification.job?.user?.company_name ||
    notification.project?.user?.company_name ||
    notification.user?.company_name ||
    "N/A";

  const location = notification.job?.location || "N/A";
  const formattedDate = formatDate(notification.created_at);
  const isRead = isNotificationViewed(notification);
  const isProjectUpdate = notification.key === "projects";
  /** Figma: green for all types; only application_deadline uses red accent */
  const greenNotificationBorder =
    "bg-white border-solid border-[0.5px] border-primary-40";
  const projectNotificationBorder =
    "border-solid border-[0.5px] border-secondary-40";
  const deadlineNotificationBorder =
    "border-solid border-[0.5px] border-error-40";
  /** Read state: no solid card fill; green border + green icon well + white bell */
  const readCardStyle =
    "border-solid border-[0.5px] border-primary-40";
  const isDeadline = notification.key === "application_deadline";
  const cardStyle = isProjectUpdate
    ? projectNotificationBorder
    : isRead
      ? readCardStyle
      : isDeadline
        ? deadlineNotificationBorder
        : greenNotificationBorder;
  /** Read uses same icon well as default unread (primary-40) */
  const readIconWell = "bg-primary-40";
  const projectIconWell = "bg-secondary-40";
  const greenIconWell = "bg-primary-40";
  const deadlineIconWell = "bg-error-40";
  const iconStyle = isProjectUpdate
    ? projectIconWell
    : isRead
      ? readIconWell
      : isDeadline
        ? deadlineIconWell
        : greenIconWell;

  const isAccount = notification.key === "account_update";
  const iconStrokeRead = 1.5;

  return (
    <div
      className={`flex w-full cursor-pointer flex-col items-start justify-between rounded-[0.5rem] transition-all hover:scale-[99%] md:flex-row md:gap-4 py-[1.5rem] ${isRead ? "px-6 md:items-center md:justify-between" : "px-[1rem] md:items-start md:justify-start"} ${cardStyle}`}
      onClick={onClick}
    >
      <div className="flex min-w-0 flex-1 flex-row items-stretch gap-4">
        {isRead ? (
          <span className="flex w-10 shrink-0 items-start justify-center self-start overflow-clip rounded-full p-2">
            <span
              className={`flex shrink-0 items-center justify-center rounded-full p-2 ${readIconWell}`}
            >
              {isProjectUpdate ? (
                <Clock className="size-5 text-white" aria-hidden />
              ) : isAccount ? (
                <CircleAlert
                  className="size-5 text-white"
                  strokeWidth={iconStrokeRead}
                  aria-hidden
                />
              ) : (
                <Bell
                  className="size-5 text-white"
                  strokeWidth={iconStrokeRead}
                  aria-hidden
                />
              )}
            </span>
          </span>
        ) : (
          <span
            className={`flex w-[2rem] shrink-0 items-start justify-center rounded-[6.25rem] px-[0.5rem] md:w-[2.5rem] ${iconStyle}`}
          >
            {isProjectUpdate ? (
              <Clock className="h-[2rem] w-[2rem] text-white" />
            ) : isAccount ? (
              <CircleAlert className="h-[2rem] w-[2rem] text-white" />
            ) : (
              <Bell className="h-[2rem] w-[2rem] text-white" />
            )}
          </span>
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-[0.5rem]">
          <div className="flex min-w-0 w-full flex-col gap-[1.1rem]">
            <div className="flex w-full min-w-0 items-center justify-between gap-2">
              <p className="min-w-0 text-wrap text-Semi-bold-Body-Small text-primary-10 md:text-nowrap md:text-Semi-bold-Body-Large">
                {notification.title}
              </p>
              <ChevronRight className="shrink-0 md:hidden md:h-[1.5rem] md:w-[1.5rem] text-neutral-40" />
            </div>
            <p className="max-w-full text-Regular-Body-Small text-neutral-40 md:w-[80%] md:text-Regular-Body-Large">
              {notification.description}
            </p>
          </div>

          <div className="flex items-center gap-[0.2rem] md:flex-wrap md:gap-[1rem]">
            <div className="flex items-center gap-[0.25rem] text-nowrap">
              <img
                src={suitCase2icon}
                className="h-[1rem] w-[1rem]"
                alt="company"
              />
              <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
                {companyName}
              </p>
            </div>
            <div className="flex items-center gap-[0.25rem] text-nowrap">
              <img
                src={mapPinicon}
                className="h-[1rem] w-[1rem]"
                alt="location"
              />
              <p className="text-Regular-Body-Small capitalize text-neutral-40 md:text-Regular-Body-Medium">
                {location}
              </p>
            </div>
            <div className="hidden items-center gap-[0.5rem] md:flex">
              <img
                src="/images/calender.svg"
                className="h-[1rem] w-[1rem]"
                alt="date"
              />
              <p className="text-Regular-Body-Medium text-neutral-40">
                {formattedDate}
              </p>
            </div>
          </div>
        </div>
      </div>
      <ChevronRight className="hidden h-[1.5rem] w-[1.5rem] shrink-0 self-center text-neutral-40 md:block" />
    </div>
  );
};


