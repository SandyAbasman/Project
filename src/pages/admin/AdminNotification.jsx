/* eslint-disable react/prop-types */
import { Bell, ChevronRight, CircleAlert } from "lucide-react";
import PageTitle from "../../components/PageTitle";
import suitCase2icon from "../../assets/Suitcase2icon.svg";
import mapPinicon from "../../assets/MapPinicon.svg";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import EmptyState from "../../components/EmptyState";

const AdminNotification = () => {
  const notificationData = {
    unread_count: 3,
    notifications: [
      {
        id: 1,
        key: "job_application",
        title: "New Job Application",
        description:
          "You have a new application for the Senior UX Designer position.",
        date: "2024-03-15T10:00:00Z",
      },
      {
        id: 2,
        key: "job_approved",
        title: "Project Approved",
        description:
          "Your 'E-commerce Platform Development' project has been approved.",
        date: "2024-03-14T14:30:00Z",
      },
      {
        id: 3,
        key: "account_update",
        title: "Account Verification Needed",
        description:
          "Please verify your company account to maintain full access.",
        date: "2024-03-13T09:15:00Z",
      },
      {
        id: 4,
        key: "job_application",
        title: "New Candidate Applied",
        description:
          "John Smith applied for the Full-Stack Developer position.",
        date: "2024-03-12T16:45:00Z",
      },
    ],
  };

  return notificationData.notifications.length > 0 ? (
    <div className="flex h-screen w-full flex-col items-start gap-[1.69rem] bg-inherit">
      {/* <div className="hidden h-auto w-full flex-col items-start justify-between self-stretch bg-white p-[1rem] md:flex md:flex-row md:items-center"> */}
      {/* Search bar */}
      {/* <div className="lg:w-2/3">
          <Search />
        </div>

        <div className="mt-4 flex h-auto flex-col items-center justify-center gap-[1.5rem] md:mt-0 md:flex-row md:justify-end lg:w-1/3">
          <div>
            <p className="text-Medium-Body-Large text-primary-10">Blog</p>
          </div>

          <div className="relative h-fit w-fit">
            <img
              src="/images/bell.svg"
              alt="Notifications"
              className="h-[1.5rem] w-[1.55563rem]"
            />
            <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
              0
            </span>
          </div>
        </div> */}
      {/* </div> */}

      <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border border-neutral-80 px-[0.5rem] md:p-[2rem] md:px-[1rem]">
        <PageTitle
          tittle="Notifications"
          subTitle={`You have ${notificationData?.unread_count || "0"} unread notifications`}
        />

        {/* taps  */}
        <Tabs
          defaultIndex={0}
          className="flex h-auto w-full flex-col gap-[2rem] md:px-[0rem]"
        >
          <TabList className="flex h-auto w-[100%] flex-row items-center justify-start gap-[0.2rem] md:gap-[1rem]">
            <Tab
              selectedClassName="rounded-[6.25rem] px-[1rem]   bg-[#466804] text-white outline-none"
              className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:px-[1.5rem] md:text-Medium-Body-Large"
            >
              All
            </Tab>
            <Tab
              selectedClassName="rounded-[6.25rem] px-[1rem]   bg-[#466804] text-white outline-none"
              className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:px-[1.5rem] md:text-Medium-Body-Large"
            >
              Applications
            </Tab>
            <Tab
              selectedClassName="rounded-[6.25rem] px-[1rem]   bg-[#466804] text-white outline-none"
              className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:px-[1.5rem] md:text-Medium-Body-Large"
            >
              Projects
            </Tab>
            <Tab
              selectedClassName="rounded-[6.25rem] px-[1rem]   bg-[#466804] text-white outline-none"
              className="flex items-center justify-center rounded-[6.25rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:px-[1.5rem] md:text-Medium-Body-Large"
            >
              Disputes
            </Tab>
          </TabList>

          {/* All */}
          <TabPanel>
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[1.5rem]">
              {notificationData?.notifications.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  notification_data={notification}
                />
              ))}
            </div>
          </TabPanel>

          {/* Applications*/}
          <TabPanel></TabPanel>

          {/* Projects */}
          <TabPanel></TabPanel>

          {/* Disputes */}
          <TabPanel></TabPanel>
        </Tabs>
      </div>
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

const NotificationCard = ({ notification_data }) => {
  const colorClasses =
    notificationStyles[notification_data.key] || "bg-gray-500 text-black";
  const iconclasses = iconStyles[notification_data.key];
  return (
    <div
      className={`flex h-[10rem] w-full cursor-pointer flex-row items-start justify-start gap-[1rem] self-stretch rounded-[0.5rem] md:h-[9.0625rem] ${colorClasses} pb-[1.5rem] pl-[1.5rem] pr-[1.5rem] pt-[1rem] md:pb-[1rem]`}
    >
      <div
        className={`flex h-full w-[2.5rem] flex-row items-stretch justify-start ${iconclasses} rounded-[6.25rem] p-[0.5rem]`}
      >
        {notification_data.key === "account_update" ? (
          <CircleAlert className="h-[2rem] w-[2rem] text-white" />
        ) : (
          <Bell className="h-[2rem] w-[2rem] text-white" />
        )}
      </div>

      <div className="flex h-auto w-full flex-col gap-[0.5rem] md:gap-[1rem]">
        <div className="flex h-auto w-full flex-col gap-[0.25rem]">
          <div className="flex h-auto w-full flex-row items-start justify-between">
            <p className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Body-Large">
              {notification_data?.title}
            </p>

            <ChevronRight />
          </div>

          <div className="w-[90%] md:w-fit">
            <p className="text-wrap text-Regular-Body-Medium text-neutral-40 md:text-nowrap md:text-Regular-Body-Large">
              {notification_data?.description}
            </p>
          </div>
        </div>
        <div className="flex h-auto w-full flex-col justify-start md:flex-row md:items-center md:gap-[1rem]">
          <div className="flex w-fit flex-row gap-[0.1rem] text-Regular-Body-Medium lg:text-Regular-Body-Large">
            <img
              className="h-[1rem] w-[1rem] md:h-[1.5rem] md:w-[1.5rem]"
              src={suitCase2icon}
              alt="star icon"
            />
            <p className="text-nowrap text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
              Zenith Constructions Ltd
            </p>
          </div>
          <div className="flex w-fit flex-row text-[1rem] font-normal leading-[1.75rem]">
            <img
              className="h-[1rem] w-[1rem] md:h-[1.5rem] md:w-[1.5rem]"
              src={mapPinicon}
              alt="map icon"
            />
            <p className="text-nowrap text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
              Lagos,Nigeria
            </p>
          </div>
          <div className="hidden flex-row gap-[0.5rem] md:flex">
            <img
              className="h-[1rem] w-[1rem] md:h-[1.5rem] md:w-[1.5rem]"
              src="/images/calender.svg"
            />
            <p className="text-nowrap text-Regular-Body-Large text-neutral-40">
              November 26th, 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNotification;
