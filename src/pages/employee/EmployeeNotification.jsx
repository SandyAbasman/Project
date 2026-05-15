/* eslint-disable react/prop-types */
import { useNavigate } from "react-router";
import {
  Bell,
  Bookmark,
  Briefcase,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock,
  MapPin,
  Send,
  X,
} from "lucide-react";
import { MobileModalStackedCloseHeader } from "../../components/MobileModalStackedCloseHeader";
import PageTitle from "../../components/PageTitle";
import { EmptyState } from "../employer/EmptyState";
import Button from "../../components/Button";
import { useState } from "react";

import suitCase2icon from "../../assets/Suitcase2icon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import {
  useGetAppliedJobsQuery,
  useGetEmployeeNotificationsQuery,
  useLazySaveEmployeeJobsQuery,
  useViewNotificationsMutation,
} from "../../redux/employeeSlice";
import Loading from "../../components/Loading";
import { formatDate, formatJobStartDate } from "../../utils/date-formatter";
import { isNotificationViewed } from "../../utils/notification-read-state";
import { HiredModal } from "../../components/hired-modal";

import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

import { toast } from "react-toastify";

const NOTIFICATIONS_PAGE_SIZE = 10;

/**
 * Show hired offer modal only while `acceptance_status` is still open.
 * `accepted` / `rejected` → no modal (toast on click instead).
 */
function isHiredOfferPending(notification) {
  if (notification?.key !== "hired" || !notification?.application?.id) {
    return false;
  }
  const ac = notification.application.acceptance_status;
  if (ac === "accepted" || ac === "rejected") return false;
  return ac === "pending" || ac == null || ac === "";
}

/** Shared HiredModal expects `application` with nested `job`. */
function applicationForHiredModal(notification) {
  const app = notification?.application;
  if (!app?.id) return null;
  const job = app.job ?? notification?.job;
  if (!job) return null;
  return { ...app, job };
}

const Notification = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [isOverlay, setIsOverlay] = useState(false);
  const [takeAction, setTakeAction] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const { data: notificationsData, isLoading } =
    useGetEmployeeNotificationsQuery();
  const [viewNotifications, { isLoading: isMarkingAllRead }] =
    useViewNotificationsMutation();

  const notificationsList = Array.isArray(notificationsData?.notifications)
    ? notificationsData.notifications
    : [];
  const allNotifications = notificationsList.filter(Boolean);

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

    if (key === "projects") {
      markNotificationRead(notification?.id);
      navigate("/employee/portfolio");
      return;
    }

    if (key === "application_status") {
      markNotificationRead(notification?.id);
      navigate("/employee/managejobs");
      return;
    }

    handleHiredNotificationClick(notification);
  };

  const handleTakeAction = (notification) => {
    if (notification?.id) {
      viewNotifications({ notification_ids: [notification.id] });
    }
    setSelectedNotification(notification);
    setTakeAction(true);
  };

  const handleHiredNotificationClick = (notification) => {
    if (notification?.key !== "hired") {
      handleNotificationClick(notification);
      return;
    }
    if (!notification?.application?.id) {
      handleNotificationClick(notification);
      return;
    }
    const ac = notification.application.acceptance_status;
    if (ac === "accepted") {
      if (notification.id) {
        viewNotifications({ notification_ids: [notification.id] });
      }
      toast.info("You already accepted this job");
      return;
    }
    if (ac === "rejected") {
      if (notification.id) {
        viewNotifications({ notification_ids: [notification.id] });
      }
      toast.info("You already rejected this job");
      return;
    }
    if (isHiredOfferPending(notification)) {
      handleTakeAction(notification);
      return;
    }
    handleNotificationClick(notification);
  };

  if (isLoading) {
    return (
      <div className="grid min-h-screen place-items-center">
        <Loading />
      </div>
    );
  }

  /** For mark-all and unread badge; API uses `viewed`; legacy `is_read` / `read` still supported. */
  const unreadNotifications = allNotifications.filter(
    (n) => !isNotificationViewed(n),
  );

  const handleMarkAllAsRead = async () => {
    const ids = unreadNotifications.map((n) => n.id).filter(Boolean);
    if (ids.length === 0) return;
    try {
      await viewNotifications({ notification_ids: ids }).unwrap();
      toast.success("All notifications marked as read");
    } catch {
      toast.error("Could not mark all notifications as read");
    }
  };

  const totalPages = Math.max(
    1,
    Math.ceil(allNotifications.length / NOTIFICATIONS_PAGE_SIZE),
  );
  const maxPageIndex = Math.max(0, totalPages - 1);
  const safePageIndex = Math.min(page, maxPageIndex);
  const paginatedNotifications = allNotifications.slice(
    safePageIndex * NOTIFICATIONS_PAGE_SIZE,
    (safePageIndex + 1) * NOTIFICATIONS_PAGE_SIZE,
  );
  const unreadCount =
    typeof notificationsData?.unread_count === "number"
      ? notificationsData.unread_count
      : unreadNotifications.length;

  if (allNotifications.length === 0) {
    return (
      <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
        <EmployeeUpperLayout />
        <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border-neutral-80 bg-white md:px-[1rem] md:py-[1.5rem]">
          <PageTitle tittle="Notifications" subTitle="No notifications yet" />
          <EmptyState
            hideTitle
            img="/images/emptyNotification.svg"
            description="Nothing here yet"
            subDescription={
              <p>
                You have no notifications. New ones will show up here when they arrive.
              </p>
            }
          />
        </div>
      </div>
    );
  }

  const hiredModalApplication =
    takeAction && selectedNotification
      ? applicationForHiredModal(selectedNotification)
      : null;

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />
      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border-neutral-80 bg-white md:px-[1rem] md:py-[1.5rem]">
        <div className="flex w-full flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <PageTitle
            tittle="Notifications"
            subTitle="All notifications"
            number={`${unreadCount} unread`}
          />
          <Button
            type="button"
            variant="outline"
            disabled={isMarkingAllRead || unreadNotifications.length === 0}
            onClick={handleMarkAllAsRead}
            className="shrink-0 self-start"
          >
            {isMarkingAllRead ? "Marking…" : "Mark all as read"}
          </Button>
        </div>

        <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
          {paginatedNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onClick={() => handleNotificationCardClick(notification)}
            />
          ))}
        </div>
        {totalPages > 1 && (
          <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
            <Button
              type="button"
              disabled={safePageIndex === 0}
              onClick={() => setPage(Math.max(0, safePageIndex - 1))}
              variant="outline"
            >
              Previous
            </Button>
            <span className="font-inter text-Regular-Body-Small text-neutral-40">
              Page {safePageIndex + 1} of {totalPages}
            </span>
            <Button
              type="button"
              disabled={safePageIndex >= maxPageIndex}
              onClick={() => setPage(Math.min(maxPageIndex, safePageIndex + 1))}
              variant="outline"
            >
              Next
            </Button>
          </div>
        )}
      </div>

      {isOverlay && (
        <NotificationOverlay
          notification={selectedNotification}
          onClose={() => {
            setIsOverlay(false);
            setSelectedNotification(null);
          }}
        />
      )}
      {hiredModalApplication ? (
        <HiredModal
          application={hiredModalApplication}
          closeModal={() => {
            setTakeAction(false);
            setSelectedNotification(null);
          }}
          setShowModal={(open) => {
            if (!open) setTakeAction(false);
          }}
        />
      ) : null}
    </div>
  );
};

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

const greenIconWell = "bg-primary-40";
const projectIconWell = "bg-secondary-40";
const deadlineIconWell = "bg-error-40";

/** Read uses same icon well as default unread (primary-40) */
const readIconStyle = "bg-primary-40";

const NotificationCard = ({ notification, onClick }) => {
  const isRead = isNotificationViewed(notification);
  const isProjectUpdate = notification.key === "projects";
  const isDeadline = notification.key === "application_deadline";
  const cardStyle = isProjectUpdate
    ? projectNotificationBorder
    : isRead
      ? readCardStyle
      : isDeadline
        ? deadlineNotificationBorder
        : greenNotificationBorder;
  const iconStyle = isProjectUpdate
    ? projectIconWell
    : isRead
      ? readIconStyle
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
      <div className="flex min-w-0 flex-1 flex-row gap-4 md:items-stretch">
        {isRead ? (
          <span className="flex w-10 shrink-0 items-start justify-center self-start overflow-clip rounded-full p-2">
            <span
              className={`flex shrink-0 items-center justify-center rounded-full p-2 ${readIconStyle}`}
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
            {notification?.job?.user?.company_name && (
              <div className="flex items-center gap-[0.25rem] text-nowrap">
                <img
                  src={suitCase2icon}
                  className="h-[1rem] w-[1rem]"
                  alt="company"
                />
                <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
                  {notification?.job?.user?.company_name}
                </p>
              </div>
            )}

            <div className="flex items-center gap-[0.25rem] text-nowrap">
              <img
                src={mapPinicon}
                className="h-[1rem] w-[1rem]"
                alt="location"
              />
              <p className="text-Regular-Body-Small capitalize text-neutral-40 md:text-Regular-Body-Medium">
                {notification.job?.location || "Location not specified"}
              </p>
            </div>
            <div className="hidden items-center gap-[0.5rem] md:flex">
              <img
                src="/images/calender.svg"
                className="h-[1rem] w-[1rem]"
                alt="date"
              />
              <p className="text-Regular-Body-Medium text-neutral-40">
                {formatDate(notification.created_at)}
              </p>
            </div>
          </div>
        </div>
      </div>
      <ChevronRight className="hidden h-[1.5rem] w-[1.5rem] shrink-0 self-center text-neutral-40 md:block" />
    </div>
  );
};

const NotificationOverlay = ({ notification, onClose }) => {
  const [displayCheckList, setDisplayCheckList] = useState(false);
  const [triggerSaveJob, { data, isLoading }] = useLazySaveEmployeeJobsQuery();
  const { data: appliedJobs } = useGetAppliedJobsQuery();
  const navigate = useNavigate();

  const appliedIds = Array.isArray(appliedJobs) ? appliedJobs : [];
  const hasApplied = appliedIds.some((applied) => {
    const jobId = typeof applied === "object" && applied != null ? applied.id : applied;
    return jobId === notification?.job?.id;
  });

  const isBookmarked = data?.saved ?? notification?.job?.saved ?? false;

  const handleBookmarkJob = async () => {
    const jobId = notification?.job?.id;
    if (!jobId || isLoading) return;
    const wasSaved = isBookmarked;
    try {
      await triggerSaveJob(jobId).unwrap();
      toast.success(
        wasSaved ? "Job removed from bookmark" : "Job bookmarked",
      );
    } catch (err) {
      console.error("Failed to bookmark job:", err);
      toast.error(
        wasSaved
          ? "Failed to remove from bookmark"
          : "Failed to bookmark job",
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 px-2 py-4 md:px-0 md:py-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="my-[1rem] flex w-full max-w-[54.5rem] flex-col gap-12 rounded-[1rem] bg-primary-20 p-6 md:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-b-primary-70 pb-[1rem]">
          <MobileModalStackedCloseHeader
            variant="inverse"
            title={notification?.title || "Notification"}
            onClose={onClose}
            titleClassName="min-w-0 max-w-full text-wrap break-words text-white"
            closeIconClassName="h-8 w-8 md:h-6 md:w-6"
            className="!px-0 !pt-0"
          />
          <div className="hidden items-start justify-between gap-3 md:flex">
            <h2 className="min-w-0 flex-1 text-wrap break-words text-Medium-Title-Medium text-white md:text-Medium-Headline-Small">
              {notification?.title || "Notification"}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-md p-0 text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Close"
            >
              <X className="h-[2rem] w-[2rem] md:h-[1.5rem] md:w-[1.5rem]" />
            </button>
          </div>

          <div className="mt-[0.5rem] flex flex-wrap items-center gap-[1rem]">
            {notification?.job?.user?.company_name && (
              <div className="flex items-center gap-[0.25rem]">
                <Briefcase className="h-[1.25rem] w-[1.25rem] text-primary-90" />
                <p className="text-Regular-Body-Large text-neutral-90">
                  {notification.job.user.company_name}
                </p>
              </div>
            )}

            <div className="flex items-center gap-[0.25rem]">
              <MapPin className="h-[1.25rem] w-[1.25rem] text-primary-90" />
              <p className="text-Regular-Body-Large capitalize text-neutral-90">
                {notification?.job?.location || "Location not specified"}
              </p>
            </div>
            <div className="flex items-center gap-[0.5rem]">
              <Calendar className="h-[1.25rem] w-[1.25rem] text-primary-90" />
              <p className="text-Regular-Body-Large text-neutral-90">
                {formatDate(notification?.created_at)}
              </p>
            </div>
          </div>
        </div>

        <div
          className={
            displayCheckList
              ? "scrollbar-hide max-h-[50vh] overflow-y-auto"
              : "h-auto"
          }
        >
          {displayCheckList ? (
            <div className="w-full rounded-[0.5rem] border border-[#ABABAB] bg-white p-4 md:p-[1.25rem]">
              <div className="mb-3 flex w-full justify-end">
                <button
                  type="button"
                  onClick={() => setDisplayCheckList(false)}
                  className="flex items-center gap-2 text-Medium-Body-Large text-primary-10 transition-colors hover:text-primary-40"
                >
                  <ChevronLeft className="h-5 w-5 shrink-0" aria-hidden />
                  Back
                </button>
              </div>
              <div className="flex flex-col gap-3 md:gap-4">
                <JobSection
                  variant="light"
                  title="Description"
                  content={notification?.job?.description}
                />
                <CheckListSection
                  variant="light"
                  title="Responsibilities"
                  items={notification?.job?.responsibilities}
                />
                <CheckListSection
                  variant="light"
                  title="Qualifications"
                  items={notification?.job?.qualifications}
                />
                <CheckListSection
                  variant="light"
                  title="Compensation"
                  items={notification?.job?.compensation}
                />
              </div>
            </div>
          ) : (
            <div className="w-full rounded-[0.5rem] border border-[#ABABAB] bg-white p-[1.5rem]">
              <div className="flex w-full items-center justify-between">
                <h3 className="text-Medium-Title-Medium text-primary-10">
                  Application Details
                </h3>

                <button
                  type="button"
                  onClick={() => setDisplayCheckList(true)}
                  className="flex items-center gap-2 text-Medium-Body-Large text-primary-10 transition-colors hover:text-primary-40"
                >
                  Next
                  <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
                </button>
              </div>

              <div className="mt-3 flex flex-col gap-1 text-Regular-Body-Medium leading-snug normal-case text-neutral-40">
                <p>POSITION: {notification?.job?.title}</p>
                <p>
                  TYPE:{" "}
                  {notification?.job?.type === "part_time"
                    ? "Part Time"
                    : notification?.job?.type === "full_time"
                      ? "Full Time"
                      : "Contract"}
                </p>
              </div>
            </div>
          )}
        </div>

        {notification?.key === "new_job" && (
          <div className="flex flex-col-reverse gap-3 md:flex-row md:justify-between">
            {/* Figma 938:26395 default, 6087:33812 hover — outline on primary-20 modal */}
            <button
              type="button"
              disabled={isLoading}
              onClick={handleBookmarkJob}
              className="flex items-center justify-center gap-2.5 rounded-full border border-primary-70 bg-transparent px-6 py-3 text-Medium-Body-Large font-medium text-white transition-colors hover:border-primary-80 hover:bg-primary-30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Bookmark
                className={`h-5 w-5 shrink-0 text-white ${isBookmarked ? "fill-current" : ""}`}
              />
              {isBookmarked ? "Remove from bookmark" : "Bookmark"}
            </button>
            {hasApplied ? (
              <button
                type="button"
                disabled
                className="flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-primary-70 px-6 py-3 text-center text-Medium-Body-Large text-primary-70 md:w-auto"
              >
                Applied
                <Check className="h-5 w-5 shrink-0" aria-hidden />
              </button>
            ) : (
              <button
                type="button"
                className="flex items-center justify-center gap-2.5 text-nowrap rounded-full border border-primary-40 bg-primary-40 px-6 py-3 text-Medium-Body-Large font-medium text-white transition-colors hover:border-primary-30 hover:bg-primary-30"
                onClick={() => {
                  navigate(`/employee/jobs/${notification.job.id}`);
                }}
              >
                <Send className="h-5 w-5 shrink-0 text-white" />
                Apply for this Job
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const CheckListSection = ({ title, items, variant = "dark" }) => {
  let listItems = [];

  if (!items) return null;

  if (typeof items === "string") {
    listItems = items.split("\n").filter((line) => line.trim() !== "");
  } else if (Array.isArray(items)) {
    listItems = items;
  }

  const isLight = variant === "light";

  return (
    <section className={isLight ? "" : "my-4"}>
      <h3
        className={`${isLight ? "mb-1 text-Semi-bold-Title-Small" : "mb-2 text-Semi-bold-Title-Large"} ${isLight ? "text-primary-10" : "text-white"}`}
      >
        {title}
      </h3>
      <ul className={`ml-5 list-disc ${isLight ? "space-y-0.5" : "space-y-1"}`}>
        {listItems.map((item, index) => (
          <li
            key={index}
            className={
              isLight
                ? "text-Regular-Body-Medium leading-snug text-neutral-40"
                : "text-base text-neutral-80"
            }
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};

const JobSection = ({ title, content, variant = "dark" }) => {
  const isLight = variant === "light";

  return (
    <section className={isLight ? "" : "my-4"}>
      <h3
        className={`${isLight ? "mb-1 text-Semi-bold-Title-Small" : "mb-2 text-Semi-bold-Title-Large"} ${isLight ? "text-primary-10" : "text-white"}`}
      >
        {title}
      </h3>
      {content ? (
        <p
          className={`whitespace-pre-line text-wrap ${isLight ? "text-Regular-Body-Medium leading-snug text-neutral-40" : "text-sm text-neutral-80 sm:text-base"}`}
        >
          {content}
        </p>
      ) : null}
    </section>
  );
};

export default Notification;
