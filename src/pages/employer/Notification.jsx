import { Bell } from "lucide-react";
import PageTitle from "../../components/PageTitle";
import Upperlayout from "../../components/Upperlayout";
import { useGetNotificationQuery } from "../../redux/profileSlice";

const Notification = () => {
  const { data: notificationData } = useGetNotificationQuery();

  console.log(notificationData);
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border border-neutral-80 p-[2rem]">
        <PageTitle
          tittle="Notifications"
          subTitle="You have 3 unread notifications"
        />

        {/* notification card */}
        <NotificationCard />
        <NotificationCard />
        <NotificationCard />
        <NotificationCard />
      </div>
    </div>
  );
};

const NotificationCard = () => (
  <div className="flex h-[9.0625rem] w-full flex-row items-start justify-start gap-[1rem] self-stretch rounded-[0.5rem] border border-secondary-40 bg-secondary-95 pb-[0rem] pl-[1.5rem] pr-[1.5rem] pt-[1.5rem]">
    <Bell className="h-[2rem] w-[2rem] text-secondary-40" />

    <div className="flex h-auto w-full flex-col gap-[1rem]">
      <div className="flex h-auto w-full flex-col gap-[0.25rem]">
        <div className="flex h-auto w-full flex-row items-start justify-between">
          <p className="text-Semi-bold-Body-Large text-primary-10">
            New Job Application
          </p>
          <p className="text-Regular-Body-Large text-neutral-40">
            November 12, 2024
          </p>
        </div>

        <div>
          <p className="text-Regular-Body-Large text-neutral-40">
            John Smith applied for Site Manager Position
          </p>
        </div>
      </div>

      <p className="text-Medium-Body-Large text-secondary-40">view Details</p>
    </div>
  </div>
);

export default Notification;
