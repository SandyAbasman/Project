/* eslint-disable react/prop-types */

import { Bell, ChevronRight, CircleAlert, Clock } from "lucide-react";
import { NotificationDetailModal } from "../../components/NotificationDetailModal";
import PageTitle from "../../components/PageTitle";
import { EmptyState } from "./EmptyState";

import { useState } from "react";
import { useNavigate } from "react-router";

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
  const navigate = useNavigate();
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
    const needsPayment =
      key === "make_payment" && notification?.job?.payment_complete !== true;

    if (needsPayment) {
      handleMakePaymentFromNotification(notification?.job?.id);
      return;
    }

    if (key === "employee_hired" || key === "job_application") {
      const jobId = notification?.job?.id;
      if (!jobId) {
        toast.error("No job is linked to this notification.");
        handleNotificationClick(notification);
        return;
      }
      markNotificationRead(notification?.id);
      navigate(`/employer/job_candidates/${jobId}`);
      return;
    }

    if (key === "projects") {
      markNotificationRead(notification?.id);
      navigate("/employer/projects");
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

/** Figma: green for all types; application_deadline and unpaid make_payment use red accent */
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

const NotificationCard = ({ notification, onClick, onMakePayment }) => {
  const isRead = isNotificationViewed(notification);
  const isProjectUpdate = notification.key === "projects";
  const isMakePayment = notification.key === "make_payment";
  const paymentComplete = notification?.job?.payment_complete === true;
  const showPaidBadge = isMakePayment && paymentComplete;
  const showMakePaymentCta = isMakePayment && !paymentComplete;
  const isDeadline =
    notification.key === "application_deadline" ||
    (isMakePayment && !paymentComplete);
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
              <div className="flex shrink-0 items-center gap-2">
                <ChevronRight className="shrink-0 md:hidden md:h-[1.5rem] md:w-[1.5rem] text-neutral-40" />
              </div>
            </div>
            <div className="flex w-full items-start justify-between gap-2">
              <p className="max-w-full flex-1 text-Regular-Body-Small text-neutral-40 md:w-[80%] md:text-Regular-Body-Large">
                {String(notification?.description ?? "").trim() ||
                  "No additional details."}
              </p>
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

export default Notification;
