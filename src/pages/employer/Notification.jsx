/* eslint-disable react/prop-types */

import {
  Bell,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  MapPin,
  X,
} from "lucide-react";
import { MobileModalStackedCloseHeader } from "../../components/MobileModalStackedCloseHeader";
import PageTitle from "../../components/PageTitle";
import { EmptyState } from "./EmptyState";

import { useState } from "react";

import suitCase2icon from "../../assets/Suitcase2icon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import { toast } from "react-toastify";
import {
  useGetNotificationQuery,
  useLazyMakePaymentForJobQuery,
  useViewNotificationsMutation,
} from "../../redux/employerSlice";
import Loading from "../../components/Loading";
import { formatDate } from "../../utils/date-formatter";
import { isNotificationViewed } from "../../utils/notification-read-state";
import Button from "../../components/Button";
import Upperlayout from "../../components/Upperlayout";

const NOTIFICATIONS_PAGE_SIZE = 10;

const Notification = () => {
  const [page, setPage] = useState(0);
  const [isOverlay, setIsOverlay] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const { data: notificationsData, isLoading } = useGetNotificationQuery();
  const [viewNotifications, { isLoading: isMarkingAllRead }] =
    useViewNotificationsMutation();
  const [triggerJobPayment] = useLazyMakePaymentForJobQuery();

  const notificationsList = Array.isArray(notificationsData?.notifications)
    ? notificationsData.notifications
    : [];
  const allNotifications = notificationsList.filter(Boolean);

  const handleMakePaymentFromNotification = async (jobId) => {
    if (!jobId) {
      toast.error("No job is linked to this notification.");
      return;
    }
    try {
      const paystackUrl = await triggerJobPayment({ job_id: jobId }).unwrap();
      if (paystackUrl) {
        window.open(paystackUrl, "_blank");
      } else {
        toast.error("No payment link found.");
      }
    } catch {
      toast.error("Payment could not be started. Please try again.");
    }
  };

  const handleNotificationClick = (notification) => {
    if (notification?.id) {
      viewNotifications({ notification_ids: [notification.id] });
    }
    setSelectedNotification(notification);
    setIsOverlay(true);
  };

  const handleNotificationCardClick = (notification) => {
    const needsPayment =
      notification?.key === "make_payment" &&
      notification?.job?.payment_complete !== true;
    if (needsPayment) {
      handleMakePaymentFromNotification(notification?.job?.id);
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
      <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit pb-8 md:pb-10">
        <Upperlayout />
        <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border-neutral-80 bg-white px-3 py-4 md:px-[1rem] md:py-[1.5rem]">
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

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit pb-8 md:pb-10">
      <Upperlayout />
      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border-neutral-80 bg-white px-3 py-4 md:px-[1rem] md:py-[1.5rem]">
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
              onMakePayment={handleMakePaymentFromNotification}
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
    </div>
  );
};

/** Figma: green for all types; application_deadline and unpaid make_payment use red accent */
const greenNotificationBorder =
  "bg-white border-solid border-[0.5px] border-primary-40";
const deadlineNotificationBorder =
  "border-solid border-[0.5px] border-error-40";

/** Read state: no solid card fill; green border + green icon well + white bell */
const readCardStyle =
  "border-solid border-[0.5px] border-primary-40";

const greenIconWell = "bg-primary-40";
const deadlineIconWell = "bg-error-40";

/** Read uses same icon well as default unread (primary-40) */
const readIconStyle = "bg-primary-40";

const NotificationCard = ({ notification, onClick, onMakePayment }) => {
  const isRead = isNotificationViewed(notification);
  const isMakePayment = notification.key === "make_payment";
  const paymentComplete = notification?.job?.payment_complete === true;
  const showPaidBadge = isMakePayment && paymentComplete;
  const showMakePaymentCta = isMakePayment && !paymentComplete;
  const isDeadline =
    notification.key === "application_deadline" ||
    (isMakePayment && !paymentComplete);
  const cardStyle = isRead
    ? readCardStyle
    : isDeadline
      ? deadlineNotificationBorder
      : greenNotificationBorder;
  const iconStyle = isRead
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
              {isAccount ? (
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
            {isAccount ? (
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
              <div className="flex shrink-0 items-center gap-2">
                <ChevronRight className="shrink-0 md:hidden md:h-[1.5rem] md:w-[1.5rem] text-neutral-40" />
              </div>
            </div>
            <div className="flex w-full items-start justify-between gap-2">
              {showMakePaymentCta ? (
                <p className="max-w-full flex-1 text-Regular-Body-Small text-neutral-40 md:w-[80%] md:text-Regular-Body-Large">
                  Your job post for{" "}
                  {notification?.job?.title?.trim() || "this role"} is active.
                  Payment is required before a talent is assigned to you. Make
                  payment now.
                </p>
              ) : (
                <p className="max-w-full flex-1 text-Regular-Body-Small text-neutral-40 md:w-[80%] md:text-Regular-Body-Large">
                  {notification.description}
                </p>
              )}
              {showPaidBadge && (
                <div className="ml-2 flex shrink-0 items-start">
                  <img
                    src="/images/Paid_badge.png"
                    alt="Paid"
                    className="h-14 w-auto object-contain md:h-16"
                  />
                </div>
              )}
            </div>
          </div>

          {showMakePaymentCta && (
            <button
              type="button"
              className="mt-3 self-start py-0 text-left font-inter text-Medium-Body-Large leading-snug text-accent-50 transition-colors hover:text-accent-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-50 focus-visible:ring-offset-2 rounded-sm md:mt-5"
              onClick={(e) => {
                e.stopPropagation();
                onMakePayment?.(notification?.job?.id);
              }}
            >
              Make Payment
            </button>
          )}

          {(!isMakePayment || paymentComplete) && (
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
                  {notification?.job?.location ?? "Location not specified"}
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
          )}
        </div>
      </div>
      <ChevronRight className="hidden h-[1.5rem] w-[1.5rem] shrink-0 self-center text-neutral-40 md:block" />
    </div>
  );
};

const NotificationOverlay = ({ notification, onClose }) => {
  const [displayCheckList, setDisplayCheckList] = useState(false);

  if (!notification) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 px-2 py-4 md:px-0 md:py-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="my-[1rem] flex h-auto w-full max-w-[54.5rem] flex-col gap-12 rounded-[1rem] bg-primary-20 p-6 md:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* fix hieght for container  */}

        <div className="border-b border-b-primary-70 pb-[1rem]">
          <MobileModalStackedCloseHeader
            variant="inverse"
            title={notification?.title ?? "Notification"}
            onClose={onClose}
            titleClassName="min-w-0 max-w-full text-wrap break-words text-white"
            closeIconClassName="h-8 w-8 md:h-6 md:w-6"
            className="!px-0 !pt-0"
          />
          <div className="hidden items-start justify-between gap-3 md:flex">
            <h2 className="min-w-0 flex-1 text-wrap break-words text-Medium-Title-Medium text-white md:text-Medium-Headline-Small">
              {notification?.title ?? "Notification"}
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
                {notification?.job?.location ?? "Location not specified"}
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
          className={`${
            displayCheckList
              ? "max-h-[50vh] w-full overflow-y-scroll"
              : "h-auto w-full"
          } flex flex-col gap-[1rem]`}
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
                  TYPE:
                  {notification?.job?.type === "part_time"
                    ? " Part Time"
                    : notification?.job?.type === "full_time"
                      ? " Full Time"
                      : " Contract"}{" "}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* {notification.key === "new_job" && (
          <div className="flex flex-col gap-3 md:flex-row md:justify-between">
            <Button
              disabled={isLoading}
              className="flex"
              onClick={() => {
                triggerSaveJob(notification.job.id);
              }}
            >
              <Bookmark className="h-[1.25rem] w-[1.25rem] text-white" />
              {data?.saved ? "Remove from bookmark" : "Bookmark"}
            </Button>
            {hasApplied ? (
              <button
                className={` ${hasApplied ? "flex cursor-not-allowed items-center gap-[0.2rem] text-primary-70" : " "} `}
                onClick={() => {
                  navigate(`/employee/jobs/${notification.job.id}`);
                }}
                disabled={hasApplied}
              >
                {hasApplied ? "Applied" : "Apply for this Job"}
                <Check className="h-[1.25rem] w-[1.25rem]" />
              </button>
            ) : (
              <button
                className={`flex items-center justify-center gap-[0.2rem] text-nowrap rounded-[6.25rem] border border-primary-40 bg-white px-[1rem] py-[0.375rem] text-Medium-Body-Small font-medium text-OnPrimaryColor text-primary-40 hover:border-primary-40 hover:bg-primary-20 md:gap-[0.625rem] md:py-[0.75rem] md:text-Medium-Body-Large lg:py-[0.625rem] lg:hover:text-OnPrimaryColor`}
                onClick={() => {
                  navigate(`/employee/jobs/${notification.job.id}`);
                }}
              >
                <Send className="h-[1.25rem] w-[1.25rem]" />
                Apply for this Job
              </button>
            )}
          </div>
        )} */}
      </div>
    </div>
  );
};

const CheckListSection = ({ title, items, variant = "dark" }) => {
  let listItems = [];
  if (!items) {
    return null;
  } else if (typeof items === "string") {
    listItems = items.split("\n").filter((line) => line.trim() !== "");
  } else if (Array.isArray(items)) {
    listItems = items;
  }

  const isLight = variant === "light";

  return (
    <section className={isLight ? "checkListSection" : "checkListSection my-4"}>
      <h3
        className={`checkListTitle ${isLight ? "mb-1 text-Semi-bold-Title-Small" : "mb-2 text-Semi-bold-Title-Large"} ${isLight ? "text-primary-10" : "text-white"}`}
      >
        {title}
      </h3>
      <ul className={`ml-5 list-disc ${isLight ? "space-y-0.5" : "space-y-1"}`}>
        {listItems.map((item, index) => (
          <li
            key={index}
            className={`checkListItem ${isLight ? "text-Regular-Body-Medium leading-snug text-neutral-40" : "text-base text-neutral-80"}`}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};

const JobSection = ({ title, children, content, variant = "dark" }) => {
  const isLight = variant === "light";

  return (
    <section className={isLight ? "checkListSection" : "checkListSection my-4"}>
      <h3
        className={`checkListTitle ${isLight ? "mb-1 text-Semi-bold-Title-Small" : "mb-2 text-Semi-bold-Title-Large"} ${isLight ? "text-primary-10" : "text-white"}`}
      >
        {title}
      </h3>
      {content ? (
        <p
          className={`whitespace-pre-line text-wrap ${isLight ? "text-Regular-Body-Medium leading-snug text-neutral-40" : "text-sm text-neutral-80 sm:text-base"}`}
        >
          {content}
        </p>
      ) : (
        children
      )}
    </section>
  );
};

export default Notification;
