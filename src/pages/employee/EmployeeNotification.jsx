/* eslint-disable react/prop-types */
import { useNavigate } from "react-router";
import {
  Bell,
  Bookmark,
  Briefcase,
  Calendar,
  Check,
  ChevronRight,
  CircleAlert,
  MapPin,
  Send,
  X,
} from "lucide-react";
import PageTitle from "../../components/PageTitle";
import { EmptyState } from "../employer/EmptyState";
import Button from "../../components/Button";
import { useState } from "react";

import suitCase2icon from "../../assets/Suitcase2icon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import {
  useActOnJobOfferMutation,
  useGetAppliedJobsQuery,
  useGetEmployeeNotificationsQuery,
  useLazySaveEmployeeJobsQuery,
  useViewNotificationsMutation,
} from "../../redux/employeeSlice";
import Loading from "../../components/Loading";
import { formatDate } from "../../utils/date-formatter";

import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

import { toast } from "react-toastify";

const NOTIFICATIONS_PAGE_SIZE = 10;

const Notification = () => {
  const [page, setPage] = useState(0);
  const [isOverlay, setIsOverlay] = useState(false);
  const [takeAction, setTakeAction] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const { data: notificationsData, isLoading } =
    useGetEmployeeNotificationsQuery();
  const [viewNotifications] = useViewNotificationsMutation();

  const handleNotificationClick = (notification) => {
    if (notification?.id) {
      viewNotifications({ notification_ids: [notification.id] });
    }
    setSelectedNotification(notification);
    setIsOverlay(true);
  };

  const handleTakeAction = (notification) => {
    if (notification?.id) {
      viewNotifications({ notification_ids: [notification.id] });
    }
    setSelectedNotification(notification);
    setTakeAction(true);
  };

  if (isLoading) {
    return (
      <div className="grid min-h-screen place-items-center">
        <Loading />
      </div>
    );
  }

  const notificationsList = Array.isArray(notificationsData?.notifications)
    ? notificationsData.notifications
    : [];
  const validNotifications = notificationsList.filter(
    (n) => n && n.user != null && n.job?.status === "active",
  );
  const totalPages = Math.max(1, Math.ceil(validNotifications.length / NOTIFICATIONS_PAGE_SIZE));
  const paginatedNotifications = validNotifications.slice(
    page * NOTIFICATIONS_PAGE_SIZE,
    (page + 1) * NOTIFICATIONS_PAGE_SIZE,
  );
  const unreadCount =
    notificationsData?.unread_count ?? validNotifications.length;

  if (validNotifications.length === 0) {
    return (
      <div className="h-auto w-full">
        <EmptyState
          title="Notifications"
          subTitle="You have no unread notifications"
          img="/images/emptyNotification.svg"
          description="You have no notifications yet!"
          subDescription={
            <p>
              Looks like you have not received any notification yet. <br /> Your
              notifications will appear here when you do.
            </p>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />
      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border-neutral-80 bg-white md:px-[1rem] md:py-[1.5rem]">
        <PageTitle
          tittle="Notifications"
          subTitle={`Unread Notifications `}
          number={`${unreadCount}`}
        />

        <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
          {paginatedNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onClick={() => {
                notification?.key === "hired"
                  ? handleTakeAction(notification)
                  : handleNotificationClick(notification);
              }}
            />
          ))}
        </div>
        {totalPages > 1 && (
          <div className="mt-4 flex items-center justify-end gap-2 border-t border-neutral-90 pt-4">
            <Button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
            >
              Previous
            </Button>
            <span className="font-inter text-Regular-Body-Small text-neutral-40">
              Page {page + 1} of {totalPages}
            </span>
            <Button
              type="button"
              disabled={page >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="rounded-lg border border-neutral-90 bg-white px-4 py-2 text-Medium-Body-Small text-neutral-40 disabled:opacity-50"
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
{/* todo: are you sure modesl */}
      <div>
        {selectedNotification?.application?.status === "pending" ? (
          <>
            {takeAction && (
              <HiredModal
                notification={selectedNotification}
                closeModal={() => setTakeAction(false)}
              />
            )}
          </>
        ) : (
          " "
        )}
      </div>
    </div>
  );
};

const notificationStyles = {
  job_application: "bg-[#ECF1DF] border border-[#466804]",
  job_approved: "bg-[#FFEBDB] border border-[#A83A00]",
  account_update: "bg-[#FFEAE4] border border-[#C10012]",
  new_job: "bg-[#FFEAE4] border border-[#C10012]",
  application_status: "bg-[#ECF1DF] border border-[#466804]",
  hired: "bg-[#ECF1DF] border border-[#466804]",
  job_status: "bg-[#FFEBDB] border border-[#A83A00]",
  application_deadline: "bg-[#FFEAE4] border border-[#C10012]",
};

const iconStyles = {
  job_application: "bg-[#466804]",
  job_approved: "bg-[#A83A00]",
  account_update: "bg-[#C10012]",
  new_job: "bg-[#C10012]",
  job_status: "bg-[#A83A00]",
  application_status: "bg-[#466804]",
  hired: "bg-[#466804]",
};

const readCardStyle = "bg-neutral-95 border border-neutral-90";
const readIconStyle = "bg-neutral-60";

const NotificationCard = ({ notification, onClick }) => {
  const isRead = notification?.is_read === true || notification?.read === true;
  const cardStyle = isRead ? readCardStyle : (notificationStyles[notification.key] || "");
  const iconStyle = isRead ? readIconStyle : (iconStyles[notification.key] || "");

  return (
    <div
      className={`flex w-full cursor-pointer flex-col items-start justify-between rounded-[0.5rem] p-[1rem] transition-all hover:scale-[99%] md:flex-row md:items-start md:justify-start md:gap-[1rem] ${cardStyle}`}
      onClick={onClick}
    >
      <div className="flex h-full w-full flex-row gap-[1rem] md:items-stretch">
        <span
          className={`flex w-[2rem] items-start justify-center rounded-[6.25rem] px-[0.5rem] md:w-[2.5rem] ${iconStyle}`}
        >
          {notification.key === "account_update" ? (
            <CircleAlert className="h-[2rem] w-[2rem] text-white" />
          ) : (
            <Bell className="h-[2rem] w-[2rem] text-white" />
          )}
        </span>

        <div className="flex w-full flex-col gap-[1rem]">
          <div className="flex w-full flex-col gap-[0.25rem]">
            <div className="flex w-full items-center justify-between">
              <p className={`text-wrap text-Semi-bold-Body-Small md:text-nowrap md:text-Semi-bold-Body-Large ${isRead ? "text-neutral-50" : "text-primary-10"}`}>
                {notification.title}
              </p>
              <ChevronRight className={`md:hidden md:h-[1.5rem] md:w-[1.5rem] ${isRead ? "text-neutral-60" : "text-neutral-40"}`} />
            </div>
            <p className={`w-[80%] text-Regular-Body-Small md:text-Regular-Body-Large ${isRead ? "text-neutral-60" : "text-neutral-40"}`}>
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
                <p className={`text-Regular-Body-Small md:text-Regular-Body-Medium ${isRead ? "text-neutral-60" : "text-neutral-40"}`}>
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
              <p className={`text-Regular-Body-Small capitalize md:text-Regular-Body-Medium ${isRead ? "text-neutral-60" : "text-neutral-40"}`}>
                {notification.job?.location || "Location not specified"}
              </p>
            </div>
            <div className="hidden items-center gap-[0.5rem] md:flex">
              <img
                src="/images/calender.svg"
                className="h-[1rem] w-[1rem]"
                alt="date"
              />
              <p className={`text-Regular-Body-Medium ${isRead ? "text-neutral-60" : "text-neutral-40"}`}>
                {formatDate(notification.created_at)}
              </p>
            </div>
          </div>
        </div>
      </div>
      <ChevronRight className={`hidden h-[1.5rem] w-[1.5rem] md:block ${isRead ? "text-neutral-60" : "text-neutral-40"}`} />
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

  const handleBookmarkJob = async () => {
    const jobId = notification?.job?.id;
    if (!jobId || isLoading) return;
    const wasSaved = data?.saved ?? notification?.job?.saved ?? false;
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
        className="my-[1rem] flex w-full max-w-6xl flex-col gap-[3rem] rounded-[1rem] bg-primary-20 p-3 py-[2rem] md:px-[3rem] md:py-[2rem]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-b-primary-70 pb-[1rem]">
          <div className="flex items-start justify-between md:items-center">
            <h2 className="w-[80%] text-wrap text-Medium-Title-Medium text-white md:w-auto md:text-nowrap md:text-Medium-Headline-Small">
              {notification?.title || "Notification"}
            </h2>
            <X
              onClick={onClose}
              className="h-[2rem] w-[2rem] cursor-pointer text-white md:h-[1.5rem] md:w-[1.5rem]"
            />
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
          className={`px-4 ${
            displayCheckList
              ? "scrollbar-hide max-h-[50vh] overflow-y-auto"
              : "h-auto"
          }`}
        >
          {displayCheckList ? (
            <>
              <JobSection
                title="Description"
                content={notification?.job?.description}
              />
              <CheckListSection
                title="Responsibilities"
                items={notification?.job?.responsibilities}
              />
              <CheckListSection
                title="Qualifications"
                items={notification?.job?.qualifications}
              />
              <CheckListSection
                title="Compensation"
                items={notification?.job?.compensation}
              />
            </>
          ) : (
            <div className="w-full rounded-[0.5rem] border border-[#ABABAB] bg-white p-[1.5rem]">
              <div className="flex w-full items-center justify-between">
                <h3 className="text-Medium-Title-Medium text-primary-10">
                  Application Details
                </h3>

                <ChevronRight
                  className="rounded-none bg-transparent hover:bg-transparent"
                  onClick={() => setDisplayCheckList(true)}
                />
              </div>

              <div className="mt-[1rem] flex flex-col gap-[0.5rem] text-Regular-Body-Large normal-case text-neutral-40">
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
            <Button
              disabled={isLoading}
              className="flex"
              onClick={handleBookmarkJob}
            >
              <Bookmark className="h-[1.25rem] w-[1.25rem] text-white" />
              {data?.saved ?? notification?.job?.saved
                ? "Remove from bookmark"
                : "Bookmark"}
            </Button>
            {hasApplied ? (
              <button
                className={`flex w-full cursor-not-allowed items-center justify-center gap-[0.2rem] text-center text-primary-70 md:w-auto`}
                disabled
              >
                Applied
                <Check className="h-[1.25rem] w-[1.25rem]" />
              </button>
            ) : (
              <button
                className={`flex items-center justify-center gap-[0.2rem] text-nowrap rounded-[6.25rem] border border-primary-40 bg-white px-[1rem] py-[0.375rem] text-Medium-Body-Small font-medium text-primary-40 hover:border-primary-40 hover:bg-primary-20 md:gap-[0.625rem] md:py-[0.75rem] md:text-Medium-Body-Large lg:py-[0.625rem] lg:hover:text-OnPrimaryColor`}
                onClick={() => {
                  navigate(`/employee/jobs/${notification.job.id}`);
                }}
              >
                <Send className="h-[1.25rem] w-[1.25rem]" />
                Apply for this Job
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const CheckListSection = ({ title, items }) => {
  let listItems = [];

  if (!items) return null;

  if (typeof items === "string") {
    listItems = items.split("\n").filter((line) => line.trim() !== "");
  } else if (Array.isArray(items)) {
    listItems = items;
  }

  return (
    <section className="my-4">
      <h3 className="mb-2 text-Semi-bold-Title-Large text-white">{title}</h3>
      <ul className="ml-6 list-disc space-y-1">
        {listItems.map((item, index) => (
          <li key={index} className="text-base text-neutral-80">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
};

const JobSection = ({ title, content }) => (
  <section className="my-4">
    <h3 className="mb-2 text-Semi-bold-Title-Large text-white">{title}</h3>
    <p className="whitespace-pre-line text-wrap text-sm text-neutral-80 sm:text-base">
      {content}
    </p>
  </section>
);

export default Notification;

export const HiredModal = ({ closeModal, notification }) => {
  const [actOnJob, { isLoading }] = useActOnJobOfferMutation();

  const handleAction = async (status) => {
    try {
      await actOnJob({
        application_id: notification?.application?.id,
        status: status,
      }).unwrap();
      // toast.error(`${res}`);
      toast.success(`Job ${status} successfully`);

      closeModal(true);
    } catch (error) {
      console.error("Failed to update job status:", error);
      toast.error(
        `${error} Check your profile or dashboard to verify your ID `,
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div
        className="w-full max-w-md space-y-4 rounded-2xl bg-white shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between rounded-tl-2xl rounded-tr-2xl bg-PrimaryColor p-4">
          <div className="flex items-center gap-2">
            <Bell className="text-success-100" />
            <p className="text-Regular-Title-Large text-neutral-100">
              You&apos;ve been hired
            </p>
          </div>
          <button
            onClick={() => {
              closeModal(true);
            }}
            className="text-success-100"
          >
            <X />
          </button>
        </div>
        <div className="mt-8 flex flex-col space-y-6 p-4">
          <h2 className="flex gap-2">
            <img src="/images/gratulations.svg" alt="congratulations-icon" />
            <span className="text-Regular-Title-Large text-neutral-40">
              Congratulations,
            </span>
            <span className="text-Semi-bold-Title-Large text-neutral-20"></span>
          </h2>
          <div className="space-y-2 text-Regular-Body-Large text-neutral-40">
            <p>
              You&apos;ve been selected for the job{" "}
              <span className="text-Medium-Body-Large capitalize text-neutral-20">
                {notification?.job?.title}
              </span>
              {`by `}
              {notification?.job?.user?.company_name}
            </p>
            <p>Please review the job details and confirm your availability.</p>
          </div>
          <div className="space-y-2 text-Regular-Body-Large text-neutral-40">
            <p className="flex items-center gap-2">
              Start Date:
              <span className="text-Medium-Body-Large capitalize text-neutral-20">
                {formatDate(notification?.job?.start_date)}
              </span>
            </p>
            <p className="flex items-center gap-2">
              Location:
              <span className="text-Medium-Body-Large capitalize text-neutral-20">
                {notification?.job?.location} State, Nigeria
              </span>
            </p>
          </div>
          <p className="text-Regular-Body-Large text-neutral-40">
            Tap Accept to confirm or Reject if you&apos;re unavailable.
          </p>
          <div className="flex items-center justify-between">
            <button
              onClick={() => handleAction("accepted")}
              disabled={isLoading}
              className="w-2/5 rounded-full bg-PrimaryColor px-4 py-3 text-success-100"
            >
              {isLoading ? "Loading..." : "Accept"}
            </button>
            <button
              onClick={() => handleAction("rejected")}
              disabled={isLoading}
              className="w-2/5 rounded-full bg-red-600 px-4 py-3 text-success-100"
            >
              {isLoading ? "Loading..." : "Reject"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
