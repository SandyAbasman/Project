/* eslint-disable react/prop-types */
import { Bell, CircleAlert, X } from "lucide-react";
import PageTitle from "../../components/PageTitle";
import Upperlayout from "../../components/Upperlayout";
import EmptyState from "../../components/EmptyState";
import { useGetNotificationQuery } from "../../redux/employerSlice";
import { formatDate } from "../../utils/date-formatter";
import suitCase2icon from "../../assets/Suitcase2icon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";

import { useState } from "react";

const Notification = () => {
  const { data: notificationData } = useGetNotificationQuery();
  const [isOverlay, setIsOverlay] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);

  return notificationData?.unread_count > 0 ? (
    <div className="flex h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border-neutral-80 md:p-[2rem]">
        <PageTitle
          title="Notifications"
          subTitle={`Unread Notification `}
          number={`${notificationData?.unread_count}`}
        />

        {/* Notification cards list */}
        <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
          {notificationData?.notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification_data={notification}
              onViewDetails={() => {
                setSelectedNotification(notification);
                setIsOverlay(true);
              }}
            />
          ))}
        </div>
      </div>

      {/* Notification overlay */}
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
  ) : (
    // Empty state when no notifications
    <div className="h-screen w-full">
      <EmptyState
        title="Notifications"
        subTitle="You have no unread notifications"
        img="/images/emptyNotification.svg"
        description="You have no notifications yet!"
        subDescription="Looks like you have not received any notification yet. Your notifications will appear here when you do"
      />
    </div>
  );
};

// Style configurations for different notification types
const notificationStyles = {
  job_application: "bg-secondary-90/50  ",
  job_approved: "bg-success-20/50  text-[#007128]",
  account_update: "bg-[#E8F1F1] border-secondary-40 text-secondary-40",
  application_status: "bg-[#ECF1DF] border-[#466804]",
  job_status: "bg-success-90/50 border-success-40/50 text-secondary-40",
  new_job: "bg-[#ECF1DF] border-[#466804]",
  application_deadline: "",
};

const NotificationCard = ({ notification_data, onViewDetails }) => {
  const colorClasses =
    notificationStyles[notification_data.key] || "bg-white text-black";
  const words = notification_data?.title.trim().split(/\s+/);
  const truncatedTitle =
    words.slice(0, 8).join(" ") + (words.length > 8 ? " .." : "");
  console.log(notification_data);

  return (
    <div
      className={`md:hauto flex h-auto w-full cursor-pointer flex-row items-start justify-start gap-[0.5rem] self-stretch rounded-[0.5rem] border transition-all hover:opacity-90 md:gap-[1rem] ${colorClasses} px-[0.4rem] py-[1rem] md:pb-[1rem] md:pl-[1.5rem] md:pr-[1.5rem] md:pt-[1.5rem]`}
    >
      {/* Notification icon */}
      {notification_data.key === "account_update" ? (
        <CircleAlert className="w-[1.5rem] md:h-[2rem] md:w-[2rem]" />
      ) : (
        <Bell className="w-[1.5rem] md:h-[2rem] md:w-[2rem]" />
      )}

      {/* Notification content */}

      <div className="flex h-auto w-full flex-col gap-[1rem]">
        <div className="flex h-auto w-full flex-col gap-[0.25rem]">
          <div className="flex h-auto w-full flex-row items-start justify-between">
            <p className="text-Semi-bold-Body-Medium text-primary-10 md:text-Semi-bold-Body-Large">
              {truncatedTitle}
            </p>
            <p className="text-nowrap text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
              {formatDate(notification_data.created_at)}
            </p>
          </div>
          <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
            {notification_data.description}
          </p>
        </div>

        {/* View details link */}
        <p
          onClick={onViewDetails}
          className={`cursor-pointer text-Medium-Body-Large hover:underline`}
        >
          View Details
        </p>
      </div>
    </div>
  );
};

const NotificationOverlay = ({ notification, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 p-[0.4rem] md:p-4">
      <div className="flex w-full max-w-4xl flex-col gap-[2rem] rounded-[1rem] bg-primary-20 p-[1.4rem] md:p-[3rem]">
        {/* Overlay header */}
        <div className="border-b border-b-primary-70 pb-[2rem]">
          <div className="flex items-center justify-between">
            <h2 className="text-Medium-Headline-Small text-white">
              {notification.title}
            </h2>
            <X
              onClick={onClose}
              className="h-[1.5rem] w-[1.5rem] cursor-pointer text-white"
            />
          </div>

          {/* Job metadata */}
          <div className="mt-[1rem] flex flex-wrap items-center gap-[1rem]">
            <div className="flex items-center gap-[0.5rem]">
              <img
                src={suitCase2icon}
                className="h-[1rem] w-[1rem]"
                alt="company"
              />
              <p className="text-Regular-Body-Medium text-neutral-90">
                {notification?.job?.user?.company_name || "N/A"}
              </p>
            </div>
            <div className="flex items-center gap-[0.5rem]">
              <img
                src={mapPinicon}
                className="h-[1rem] w-[1rem]"
                alt="location"
              />
              <p className="text-Regular-Body-Medium text-neutral-90">
                {notification?.job?.location || "N/A"}
              </p>
            </div>
            <div className="flex items-center gap-[0.5rem]">
              <img
                src="/images/calender.svg"
                className="h-[1rem] w-[1rem]"
                alt="date"
              />
              <p className="text-Regular-Body-Medium text-neutral-90">
                {formatDate(notification.created_at)}
              </p>
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-Medium-Title-Medium text-white">
            {notification?.description.toUpperCase()}
          </h2>
        </div>
        {/* Main content */}
        <div className="flex flex-col gap-[2rem]">
          {/* Job Details Section */}
          <div className="rounded-[0.5rem] border border-[#ABABAB] bg-white p-[1.5rem]">
            <h3 className="mb-4 text-Medium-Title-Medium text-primary-10">
              Job Details
            </h3>

            {/* Basic job info */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <p className="text-Regular-Body-Medium text-neutral-40">
                  <strong>Position:</strong> {notification?.job?.title || "N/A"}
                </p>
                <p className="text-Regular-Body-Medium text-neutral-40">
                  <strong>Type:</strong>{" "}
                  {notification?.job?.type?.replace("_", " ")?.toUpperCase() ||
                    "N/A"}
                </p>
                <p className="text-Regular-Body-Medium text-neutral-40">
                  <strong>Salary Range:</strong> ₦
                  {notification?.job?.salary_range_min || "0"} - ₦
                  {notification?.job?.salary_range_max || "0"}
                </p>
              </div>
              <div>
                <p className="text-Regular-Body-Medium text-neutral-40">
                  <strong>Skills Required:</strong>{" "}
                  {notification?.job?.skills || "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
