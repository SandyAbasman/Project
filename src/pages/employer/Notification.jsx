/* eslint-disable react/prop-types */
import { Bell, CircleAlert } from "lucide-react";
import PageTitle from "../../components/PageTitle";
import Upperlayout from "../../components/Upperlayout";
import { useGetNotificationQuery } from "../../redux/profileSlice";

import EmptyState from "../../components/EmptyState";

const Notification = () => {
  const { data: notificationData } = useGetNotificationQuery();

  // const notificationData = {
  //   unread_count: 2,
  //   notifications: [
  //     {
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "November 12, 2024",
  //       updated_at: "November 12, 2024",
  //       title: "New Job Application",
  //       key: "job_application",
  //       description: "John Smith applied for Site Manager Position",
  //       viewed: true,
  //     },

  //     {
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "November 12, 2024",
  //       updated_at: "November 12, 2024",
  //       title: "Account Update",
  //       key: "account_update",
  //       description: "Your company profile needs to be updated",
  //       viewed: true,
  //     },

  //     {
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       reference: "string",
  //       created_at: "November 12, 2024",
  //       updated_at: "November 12, 2024",
  //       title: "Job Post Approved",
  //       key: "job_approved",
  //       description: "Your job posting for a site engineer has been approved.",
  //       viewed: true,
  //     },
  //   ],
  // };

  return notificationData?.unread_count === 0 ? (
    <EmptyState
      title="Notifications"
      subTitle="You have no unread notifications"
      img={"/images/emptyNotification.svg"}
      description={"You have no notifications yet!"}
      subDescription="Looks like you have not received any notification yet
Your notifications will appear here when you do "
    />
  ) : (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border border-neutral-80 p-[2rem]">
        <PageTitle
          tittle="Notifications"
          subTitle={`You have ${notificationData?.unread_count || "0"} unread notifications`}
        />
        {/* 
     

        {/* notification card */}

        <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
          {notificationData?.notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification_data={notification}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const notificationStyles = {
  job_application: "bg-[#E8F1F1] border-secondary-40 text-secondary-40",
  job_approved: " bg-[#E5F7E9] border-[#007128] text-[#007128]",
  account_update: "bg-[#FFEBDB] border-[#CA5200] text-[#CA5200]",
};

const NotificationCard = ({ notification_data }) => {
  const colorClasses =
    notificationStyles[notification_data.key] || "bg-gray-500 text-black";
  return (
    <div
      className={`flex h-[9.0625rem] w-full flex-row items-start justify-start gap-[1rem] self-stretch rounded-[0.5rem] border ${colorClasses} pb-[1rem] pl-[1.5rem] pr-[1.5rem] pt-[1.5rem]`}
    >
      {notification_data.key === "account_update" ? (
        <CircleAlert className="h-[2rem] w-[2rem]" />
      ) : (
        <Bell className="h-[2rem] w-[2rem]" />
      )}

      <div className="flex h-auto w-full flex-col gap-[1rem]">
        <div className="flex h-auto w-full flex-col gap-[0.25rem]">
          <div className="flex h-auto w-full flex-row items-start justify-between">
            <p className="text-Semi-bold-Body-Large text-primary-10">
              {notification_data?.title}
            </p>
            <p className="text-Regular-Body-Large text-neutral-40">
              {notification_data?.created_at}
            </p>
          </div>

          <div>
            <p className="text-Regular-Body-Large text-neutral-40">
              {notification_data?.description}
            </p>
          </div>
        </div>

        <p className={`text-Medium-Body-Large ${colorClasses}`}>view Details</p>
      </div>
    </div>
  );
};

export default Notification;
