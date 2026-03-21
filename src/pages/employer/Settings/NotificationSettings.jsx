/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import {
  Bell,
  Mail,
  MessageSquare,
  ToggleLeftIcon,
  ToggleRightIcon,
} from "lucide-react";
import {
  SETTINGS_ROW_ICON_CIRCLE,
  SETTINGS_ROW_ICON_GLYPH,
  SETTINGS_SWITCH_OFF_CLASS,
  SETTINGS_SWITCH_ON_CLASS,
  SETTINGS_TOGGLE_DESCRIPTION,
} from "../../employee/EmployeeSettings/constants";
import PageTitle from "../../../components/PageTitle";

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
      <PageTitle
        className="md:!px-0"
        tittle="Notification Preferences"
        subTitle="Choose how you'd like to receive updates"
        titleClassName="!text-Semi-bold-Title-Medium md:!text-Semi-bold-Title-Large"
        subTitleClassName={`${SETTINGS_TOGGLE_DESCRIPTION} md:!whitespace-normal md:!text-Regular-Body-Medium`}
      />

      <div className="flex flex-col gap-[1.5rem]">
        <div className="flex items-center justify-between border-b border-[#CECECE] p-[1rem] md:p-[1.5rem]">
          <div className="flex w-full items-center gap-[1rem]">
            <div className={SETTINGS_ROW_ICON_CIRCLE}>
              <Mail className={SETTINGS_ROW_ICON_GLYPH} />
            </div>

            <div className="flex w-full flex-col gap-[0.5rem]">
              <div className="flex w-full items-center justify-between">
                <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                  Application Updates
                </h3>
                <div onClick={() => handleToggle("get_application_updates")}>
                  {settings.get_application_updates ? (
                    <ToggleRightIcon className={SETTINGS_SWITCH_ON_CLASS} />
                  ) : (
                    <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_CLASS} />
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
            <div className={SETTINGS_ROW_ICON_CIRCLE}>
              <Bell className={SETTINGS_ROW_ICON_GLYPH} />
            </div>
            <div className="flex w-full flex-col gap-[0.5rem]">
              <div className="flex w-full items-center justify-between">
                <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                  Job Alerts
                </h3>
                <div onClick={() => handleToggle("get_job_alerts")}>
                  {settings.get_job_alerts ? (
                    <ToggleRightIcon className={SETTINGS_SWITCH_ON_CLASS} />
                  ) : (
                    <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_CLASS} />
                  )}
                </div>
              </div>

              <p className={SETTINGS_TOGGLE_DESCRIPTION}>
                Receive notifications for new jobs
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-[1rem] md:p-[1.5rem]">
          <div className="flex w-full items-start gap-[1rem]">
            <div className={SETTINGS_ROW_ICON_CIRCLE}>
              <MessageSquare className={SETTINGS_ROW_ICON_GLYPH} />
            </div>

            <div className="flex w-full flex-col gap-[0.5rem]">
              <div className="flex w-full items-center justify-between">
                <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                  Interview Reminders
                </h3>
                <div onClick={() => handleToggle("get_interview_reminders")}>
                  {settings.get_interview_reminders ? (
                    <ToggleRightIcon className={SETTINGS_SWITCH_ON_CLASS} />
                  ) : (
                    <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_CLASS} />
                  )}
                </div>
              </div>

              <p className={SETTINGS_TOGGLE_DESCRIPTION}>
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
