/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import {
  Bell,
  Mail,
  MessageSquare,
  ToggleLeftIcon,
  ToggleRightIcon,
} from "lucide-react";

const NotificationSettings = ({ profileData, updateProfile }) => {
  const [settings, setSettings] = useState({
    get_application_updates: false,
    get_job_alerts: false,
    get_interview_reminders: false,
  });

  useEffect(() => {
    if (profileData)
      setSettings({
        get_application_updates: profileData.get_application_updates,
        get_job_alerts: profileData.get_job_alerts,
        get_interview_reminders: profileData.get_interview_reminders,
      });
  }, [profileData]);

  const handleToggle = async (field) => {
    const newValue = !settings[field];
    try {
      await updateProfile({ [field]: newValue }).unwrap();
      setSettings((prev) => ({ ...prev, [field]: newValue }));
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <div className="flex w-full flex-col gap-[2rem] rounded-lg bg-white p-[1rem] shadow-md md:p-[2rem]">
      <div className="flex flex-col gap-[0.5rem]">
        <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
          Notification Preferences
        </h2>
        <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
          Choose how you'd like to receive updates
        </p>
      </div>

      <div className="flex flex-col gap-[1.5rem]">
        <div className="flex items-center justify-between border-b border-[#CECECE] p-[1rem] md:p-[1.5rem]">
          <div className="flex w-full items-center gap-[1rem]">
            <div className="hidden items-center justify-center rounded-full bg-primary-40 p-2 md:flex md:h-[3rem] md:w-[3rem]">
              <Mail className="text-white md:h-[1.5rem] md:w-[1.5rem]" />
            </div>

            <div className="flex w-full flex-col gap-[0.5rem]">
              <div className="flex w-full items-center justify-between">
                <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                  Application Updates
                </h3>
                <div onClick={() => handleToggle("get_application_updates")}>
                  {settings.get_application_updates ? (
                    <ToggleRightIcon className="h-[3.2rem] w-[3.2rem] cursor-pointer fill-primary-40 text-white" />
                  ) : (
                    <ToggleLeftIcon className="h-[2.8rem] w-[2.8rem] cursor-pointer text-neutral-60" />
                  )}
                </div>
              </div>

              <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                Get notified about application updates
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-[#CECECE] p-[1rem] md:p-[1.5rem]">
          <div className="flex w-full items-start gap-[1rem]">
            <div className="hidden items-center justify-center rounded-full bg-primary-40 p-2 md:flex md:h-[3rem] md:w-[3rem]">
              <Bell className="text-white md:h-[1.5rem] md:w-[1.5rem]" />
            </div>
            <div className="flex w-full flex-col gap-[0.5rem]">
              <div className="flex w-full items-center justify-between">
                <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                  Job Alerts
                </h3>
                <div onClick={() => handleToggle("get_job_alerts")}>
                  {settings.get_job_alerts ? (
                    <ToggleRightIcon className="h-[3.2rem] w-[3.2rem] cursor-pointer fill-primary-40 text-white" />
                  ) : (
                    <ToggleLeftIcon className="h-[2.8rem] w-[2.8rem] cursor-pointer text-neutral-60" />
                  )}
                </div>
              </div>

              <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                Receive notifications for new jobs
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-[1rem] md:p-[1.5rem]">
          <div className="flex w-full items-start gap-[1rem]">
            <div className="hidden items-center justify-center rounded-full bg-primary-40 p-2 md:flex md:h-[3rem] md:w-[3rem]">
              <MessageSquare className="text-white md:h-[1.5rem] md:w-[1.5rem]" />
            </div>

            <div className="flex w-full flex-col gap-[0.5rem]">
              <div className="flex w-full items-center justify-between">
                <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                  Interview Reminders
                </h3>
                <div onClick={() => handleToggle("get_interview_reminders")}>
                  {settings.get_interview_reminders ? (
                    <ToggleRightIcon className="h-[3.2rem] w-[3.2rem] cursor-pointer fill-primary-40 text-white" />
                  ) : (
                    <ToggleLeftIcon className="h-[2.8rem] w-[2.8rem] cursor-pointer text-neutral-60" />
                  )}
                </div>
              </div>

              <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                Get SMS reminders for interviews
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;
