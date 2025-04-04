/* eslint-disable react/prop-types */
import { Bell, CircleAlert } from "lucide-react";
import PageTitle from "../../components/PageTitle";
import Upperlayout from "../../components/Upperlayout";
import EmptyState from "../../components/EmptyState";
import { useGetNotificationQuery } from "../../redux/employerSlice";
import { formatDate } from "../../utils/date-formatter";

const Notification = () => {
  const { data: notificationData } = useGetNotificationQuery();

  console.log(notificationData);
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

  return notificationData?.unread_count > 0 ? (
    <div className="flex h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border-neutral-80 md:p-[2rem]">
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
  ) : (
    <div className="h-screen w-full">
      <EmptyState
        title="Notifications"
        subTitle="You have no unread notifications"
        img={"/images/emptyNotification.svg"}
        description={"You have no notifications yet!"}
        subDescription="Looks like you have not received any notification yet
Your notifications will appear here when you do "
      />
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
      className={`flex w-full flex-row items-start justify-start gap-[0.5rem] self-stretch rounded-[0.5rem] border md:h-[9.0625rem] md:gap-[1rem] ${colorClasses} px-[0.4rem] py-[1rem] md:pb-[1rem] md:pl-[1.5rem] md:pr-[1.5rem] md:pt-[1.5rem]`}
    >
      {notification_data.key === "account_update" ? (
        <CircleAlert className="w-[1.5rem] md:h-[2rem] md:w-[2rem]" />
      ) : (
        <Bell className="w-[1.5rem] md:h-[2rem] md:w-[2rem]" />
      )}

      <div className="flex h-auto w-full flex-col gap-[1rem]">
        <div className="flex h-auto w-full flex-col gap-[0.25rem]">
          <div className="flex h-auto w-full flex-row items-start justify-between">
            <p className="text-Semi-bold-Body-Medium text-primary-10 md:text-Semi-bold-Body-Large">
              {notification_data?.key === "job_application"
                ? "Job Application"
                : notification_data?.key === "job_approved"
                  ? "Job Approved"
                  : notification_data?.key === "account_update"
                    ? "Account Update"
                    : " "}
            </p>
            <p className="text-nowrap text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
              {formatDate(notification_data.created_at)}
            </p>
          </div>

          <div>
            <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
              {notification_data?.title}
            </p>
          </div>
        </div>

        <p className={`text-Medium-Body-Large ${colorClasses}`}>view Details</p>
      </div>
    </div>
  );
};

export default Notification;
