/* eslint-disable react/prop-types */
import {
  Bell,
  Bookmark,
  ChevronRight,
  CircleAlert,
  Send,
  X,
} from "lucide-react";
import PageTitle from "../../components/PageTitle";
import EmptyState from "../../components/EmptyState";
import Button from "../../components/Button";
import { useState } from "react";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import suitCase2icon from "../../assets/Suitcase2icon.svg";

import mapPinicon from "../../assets/MapPinicon.svg";

const EmployeeNotification = () => {
  const [isOverlay, setIsOverlay] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);

  const notificationData = {
    unread_count: 2,
    notifications: [
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        title: "New Job Application",
        key: "job_application",
        description: "John Smith applied for Site Manager Position",
        company: "ABC Builders ",
        location: "Lagos, Nigeria",
        date: "November 26th, 2024",
      },
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        title: "Account Update",
        key: "account_update",
        description: "Your company profile needs to be updated",
        company: "ABC Builders ",
        location: "Lagos, Nigeria",
        date: "November 26th, 2024",
      },
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        title: "Job Post Approved",
        key: "job_approved",
        description: "Your job posting for a site engineer has been approved.",
        company: "ABC Builders ",
        location: "Lagos, Nigeria",
        date: "November 26th, 2024",
      },
    ],
  };

  const handleNotificationClick = (notification) => {
    setSelectedNotification(notification);
    setIsOverlay(true);
  };

  return notificationData?.unread_count > 0 ? (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />

      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border-neutral-80 md:p-[0.5rem]">
        <PageTitle
          tittle="Notifications"
          subTitle={`You have ${notificationData?.unread_count || "0"} unread notifications`}
        />

        <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
          {notificationData?.notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onClick={() => handleNotificationClick(notification)}
            />
          ))}
        </div>
      </div>

      {isOverlay && (
        <NotificationOverlay
          notification={selectedNotification}
          onClose={() => setIsOverlay(false)}
        />
      )}
    </div>
  ) : (
    <EmptyState
      title="Notifications"
      subTitle="You have no unread notifications"
      img={"/images/emptyNotification.svg"}
      description={"You have no notifications yet!"}
      subDescription="Looks like you have not received any notification yet
Your notifications will appear here when you do "
    />
  );
};

const notificationStyles = {
  job_application: "bg-[#ECF1DF] border border-[#466804]",
  job_approved: "bg-[#FFEBDB] border border-[#A83A00]",
  account_update: "bg-[#FFEAE4] border border-[#C10012]",
};

const iconStyles = {
  job_application: "bg-[#466804]",
  job_approved: "bg-[#A83A00]",
  account_update: "bg-[#C10012]",
};

const NotificationCard = ({ notification, onClick }) => {
  return (
    <div
      className={`flex w-full cursor-pointer flex-col items-start justify-between rounded-[0.5rem] p-[1rem] transition-all hover:scale-[99%] md:flex-row md:items-start md:justify-start md:gap-[1rem] ${
        notificationStyles[notification.key]
      }`}
      onClick={onClick}
    >
      <div className="flex h-full w-full flex-row items-stretch gap-[1rem]">
        <span
          className={`flex w-[2rem] items-start justify-center rounded-[6.25rem] px-[0.5rem] md:w-[2.5rem] ${
            iconStyles[notification.key]
          }`}
        >
          {notification.key === "account_update" ? (
            <CircleAlert className="h-[2rem] w-[2rem] text-white" />
          ) : (
            <Bell className="h-[2rem] w-[2rem] text-white" />
          )}
        </span>

        <div className="flex flex-col gap-[1rem]">
          <div className="flex flex-col gap-[0.25rem]">
            <div className="flex items-center justify-between">
              <p className="text-Semi-bold-Body-Large text-primary-10">
                {notification.title}
              </p>
              <ChevronRight className="h-[1.5rem] w-[1.5rem] md:hidden" />
            </div>
            <p className="w-[80%] text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
              {notification.description}
            </p>
          </div>

          <div className="flex items-center gap-[0.2rem] md:flex-wrap md:gap-[1rem]">
            <div className="flex items-center gap-[0.1rem] text-nowrap">
              <img
                src={suitCase2icon}
                className="h-[1rem] w-[1rem]"
                alt="company"
              />
              <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
                {notification.company}
              </p>
            </div>
            <div className="flex items-center gap-[0.1rem] text-nowrap">
              <img
                src={mapPinicon}
                className="h-[1rem] w-[1rem]"
                alt="location"
              />
              <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
                {notification.location}
              </p>
            </div>
            <div className="hidden items-center gap-[0.5rem] md:flex">
              <img
                src="/images/calender.svg"
                className="h-[1rem] w-[1rem]"
                alt="date"
              />
              <p className="text-Regular-Body-Medium text-neutral-40">
                {notification.date}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ChevronRight className="hidden h-[1.5rem] w-[1.5rem] text-neutral-40 md:block" />
    </div>
  );
};

const NotificationOverlay = ({ notification, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 p-4">
      <div className="flex h-auto w-full max-w-4xl flex-col gap-[3rem] rounded-[1rem] bg-primary-20 p-[3rem]">
        <div className="border-b border-b-primary-70 pb-[2rem]">
          <div className="flex items-center justify-between">
            <h2 className="text-Medium-Headline-Small text-white">
              Reminder: Application Deadline Approaching!
            </h2>
            <X
              onClick={onClose}
              className="h-[1.5rem] w-[1.5rem] cursor-pointer text-white"
            />
          </div>

          <div className="mt-[1rem] flex flex-wrap items-center gap-[1rem]">
            <div className="flex items-center gap-[0.1rem]">
              <img
                src={suitCase2icon}
                className="h-[1rem] w-[1rem]"
                alt="company"
              />
              <p className="text-Regular-Body-Medium text-neutral-40">
                {notification?.company}
              </p>
            </div>
            <div className="flex items-center gap-[0.1rem]">
              <img
                src={mapPinicon}
                className="h-[1rem] w-[1rem]"
                alt="location"
              />

              <p className="text-Regular-Body-Medium text-neutral-40">
                {notification?.location}
              </p>
            </div>
            <div className="flex items-center gap-[0.5rem]">
              <img
                src="/images/calender.svg"
                className="h-[1rem] w-[1rem]"
                alt="date"
              />
              <p className="text-Regular-Body-Medium text-neutral-40">
                {notification?.date}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[3rem]">
          <div className="rounded-[0.5rem] border border-[#ABABAB] bg-white p-[1.5rem]">
            <div className="flex items-center justify-between">
              <h3 className="text-Medium-Title-Medium text-primary-10">
                Application Details
              </h3>
              <ChevronRight className="h-[1.5rem] w-[1.5rem] text-neutral-40" />
            </div>

            <div className="mt-[1rem] flex flex-col gap-[0.5rem] text-Regular-Body-Large text-neutral-40">
              <p>Deadline: 2 days remaining</p>
              <p>Position: Project Engineer</p>
              <p>Application ID: APP-2024-001</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:justify-between">
            <Button
              className="flex border border-primary-40 bg-white text-primary-40"
              onClick={onClose}
            >
              <Send className="h-[1.25rem] w-[1.25rem]" />
              Apply for this Job
            </Button>
            <Button className={"flex"} onClick={onClose}>
              <Bookmark className="h-[1.25rem] w-[1.25rem] text-white" />
              Save for Later
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeNotification;
