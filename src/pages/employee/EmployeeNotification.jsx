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

// import { useGetNotificationQuery } from "../../redux/profileSlice";
import suitCase2icon from "../../assets/Suitcase2icon.svg";
import EmptyState from "../../components/EmptyState";
import mapPinicon from "../../assets/MapPinicon.svg";
import Button from "../../components/Button";
import { useState } from "react";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

const EmployeeNotification = () => {
  //   const { data: notificationData } = useGetNotificationQuery();
  const [isOverlay, setIsOverlay] = useState(false);

  const notificationData = {
    unread_count: 2,
    notifications: [
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        reference: "string",
        created_at: "November 12, 2024",
        updated_at: "November 12, 2024",
        title: "New Job Application",
        key: "job_application",
        description: "John Smith applied for Site Manager Position",
        viewed: true,
      },

      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        reference: "string",
        created_at: "November 12, 2024",
        updated_at: "November 12, 2024",
        title: "Account Update",
        key: "account_update",
        description: "Your company profile needs to be updated",
        viewed: true,
      },

      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        reference: "string",
        created_at: "November 12, 2024",
        updated_at: "November 12, 2024",
        title: "Job Post Approved",
        key: "job_approved",
        description: "Your job posting for a site engineer has been approved.",
        viewed: true,
      },
    ],
  };

  return notificationData?.unread_count > 0 ? (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <EmployeeUpperLayout />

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
              setIsOverlay={setIsOverlay}
            />
          ))}
        </div>
      </div>

      {isOverlay && <NotificationOverlay setIsOverlay={setIsOverlay} />}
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
  job_approved: "bg-[#FFEBDB]  border border-[#A83A00] ",
  account_update: "bg-[#FFEAE4]  border border-[#C10012] ",
};
const iconStyles = {
  job_application: "bg-[#466804] ",
  job_approved: "bg-[#A83A00]",
  account_update: "bg-[#C10012]",
};

const NotificationCard = ({ notification_data, setIsOverlay }) => {
  const colorClasses =
    notificationStyles[notification_data.key] || "bg-gray-500 text-black";
  const iconclasses = iconStyles[notification_data.key];
  return (
    <div
      className={`flex h-[9.0625rem] w-full cursor-pointer flex-row items-start justify-start gap-[1rem] self-stretch rounded-[0.5rem] border ${colorClasses} pb-[1rem] pl-[1.5rem] pr-[1.5rem] pt-[1rem]`}
      onClick={() => setIsOverlay(true)}
    >
      <span
        className={`flex h-full w-[2.5rem] flex-row items-start justify-start ${iconclasses} rounded-[6.25rem] p-[0.5rem]`}
      >
        {notification_data.key === "account_update" ? (
          <CircleAlert className="h-[2rem] w-[2rem] text-white" />
        ) : (
          <Bell className="h-[2rem] w-[2rem] text-white" />
        )}
      </span>

      <div className="flex h-auto w-full flex-col gap-[1rem]">
        <div className="flex h-auto w-full flex-col gap-[0.25rem]">
          <div className="flex h-auto w-full flex-row items-start justify-between">
            <p className="text-Semi-bold-Body-Large text-primary-10">
              {notification_data?.title}
            </p>
            <ChevronRight onClick={() => setIsOverlay(true)} />
          </div>

          <div>
            <p className="text-Regular-Body-Large text-neutral-40">
              {notification_data?.description}
            </p>
          </div>
        </div>
        <div className="flex h-auto w-full flex-row items-center justify-start gap-[1rem]">
          <div className="flex w-fit flex-row gap-[0.1rem] text-Regular-Body-Medium lg:text-Regular-Body-Large">
            <img src={suitCase2icon} alt="star icon" />
            <p className="text-nowrap text-neutral-40">
              Zenith Constructions Ltd
            </p>
          </div>
          <div className="flex w-fit flex-row text-[1rem] font-normal leading-[1.75rem]">
            <img src={mapPinicon} alt="map icon" />
            <p className="text-neutral-30">Lagos,Nigeria</p>
          </div>
          <div className="flex flex-row gap-[0.5rem]">
            <img src="/images/calender.svg" />
            <p className="text-nowrap text-Regular-Body-Large text-neutral-40">
              November 26th, 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const NotificationOverlay = ({ setIsOverlay }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 top-0 flex h-auto w-full flex-row items-start justify-center bg-[#93939380]/40 py-[4rem]">
      <div className="flex h-auto w-[90%] flex-shrink-0 flex-col items-start justify-start gap-[3rem] rounded-[1rem] bg-primary-20 p-[3rem]">
        <div className="h-auto w-full items-start gap-[1rem] self-stretch border-b border-b-primary-70 pb-[2rem]">
          <div className="flex flex-row items-center justify-between">
            <h2 className="text-Medium-Headline-Small text-white">
              Reminder: Application Deadline Approaching!
            </h2>
            <X
              onClick={() => setIsOverlay(false)}
              className="h-[1.5rem] w-[1.5rem] cursor-pointer text-white"
            />
          </div>

          <div className="flex h-auto w-full flex-row items-center justify-start gap-[1rem]">
            <div className="flex w-fit flex-row gap-[0.1rem] text-Regular-Body-Medium lg:text-Regular-Body-Large">
              <img src={suitCase2icon} alt="star icon" />
              <p className="text-nowrap text-neutral-40">
                Zenith Constructions Ltd
              </p>
            </div>
            <div className="flex w-fit flex-row text-[1rem] font-normal leading-[1.75rem]">
              <img src={mapPinicon} alt="map icon" />
              <p className="text-neutral-30">Lagos,Nigeria</p>
            </div>
            <div className="flex flex-row gap-[0.5rem]">
              <img src="/images/calender.svg" />
              <p className="text-nowrap text-Regular-Body-Large text-neutral-40">
                November 26th, 2024
              </p>
            </div>
          </div>
        </div>

        <div className="flex h-auto w-full flex-col gap-[3rem]">
          <div className="flex flex-col items-start justify-start gap-[1rem] rounded-[0.5rem] border border-[#ABABAB;] bg-white px-[1.5rem] py-[1rem]">
            <div className="flex h-auto w-full flex-row items-center justify-between">
              <h3 className="text-Medium-Title-Medium text-primary-10">
                Application Details
              </h3>
              <ChevronRight className="h-[1.5rem] w-[1.5rem] text-neutral-40" />
            </div>

            <div className="flex flex-col items-start gap-[0.5rem] self-stretch text-Regular-Body-Large text-neutral-40">
              <p>Deadline: 2 days remaining</p>
              <p>Position: Project Engineer</p>
              <p>Application ID: APP-2024-001</p>
            </div>
          </div>

          <div className="flex flex-row items-center justify-between">
            <Button
              type="button"
              className="flex border border-primary-40 bg-white text-primary-40"
            >
              <Send className="h-[1.25rem] w-[1.25rem]" />
              Apply for this Job
            </Button>
            {/* Submit Button - Ensure type="submit" */}
            <Button onClick={() => setIsOverlay(false)} className="flex">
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
