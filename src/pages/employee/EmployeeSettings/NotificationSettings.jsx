/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import {
  Bell,
  Mail,
  MessageSquare,
  ToggleLeftIcon,
  ToggleRightIcon,
} from "lucide-react";
import PageTitle from "../../../components/PageTitle";
import {
  SETTINGS_PANEL_CARD,
  SETTINGS_ROWS_STACK,
  SETTINGS_ROW_ICON_CIRCLE,
  SETTINGS_ROW_ICON_GLYPH,
  SETTINGS_SWITCH_OFF_CLASS,
  SETTINGS_SWITCH_ON_CLASS,
  SETTINGS_TOGGLE_DESCRIPTION as NOTIFICATION_ROW_DESCRIPTION,
  SETTINGS_TOGGLE_ROW_SHELL,
  SETTINGS_TOGGLE_TEXT_COL as NOTIFICATION_ROW_TEXT_COL,
  SETTINGS_TOGGLE_TITLE as NOTIFICATION_ROW_TITLE,
} from "./constants";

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
    <div className={SETTINGS_PANEL_CARD}>
      <PageTitle
        className="md:!px-0"
        tittle="Notification Preferences"
        subTitle="Choose how you'd like to receive updates"
        titleClassName="!text-Semi-bold-Title-Medium md:!text-Semi-bold-Title-Large"
        subTitleClassName={`${NOTIFICATION_ROW_DESCRIPTION} md:!whitespace-normal md:!text-Regular-Body-Medium`}
      />

      <div className={SETTINGS_ROWS_STACK}>
        <div
          className={`${SETTINGS_TOGGLE_ROW_SHELL} border-b border-[#CECECE]`}
        >
          <div className="flex min-w-0 flex-1 items-center gap-[1rem]">
            <div className={SETTINGS_ROW_ICON_CIRCLE}>
              <Mail className={SETTINGS_ROW_ICON_GLYPH} />
            </div>

            <div className={NOTIFICATION_ROW_TEXT_COL}>
              <h3 className={NOTIFICATION_ROW_TITLE}>
                Application Updates
              </h3>
              <p className={NOTIFICATION_ROW_DESCRIPTION}>
                Get notified about application updates
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-pressed={settings.get_application_updates}
            aria-label="Application updates notifications"
            className="flex shrink-0 items-center justify-center border-0 bg-transparent p-0"
            onClick={() => handleToggle("get_application_updates")}
          >
            {settings.get_application_updates ? (
              <ToggleRightIcon className={SETTINGS_SWITCH_ON_CLASS} />
            ) : (
              <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_CLASS} />
            )}
          </button>
        </div>

        <div
          className={`${SETTINGS_TOGGLE_ROW_SHELL} border-b border-[#CECECE]`}
        >
          <div className="flex min-w-0 flex-1 items-center gap-[1rem]">
            <div className={SETTINGS_ROW_ICON_CIRCLE}>
              <Bell className={SETTINGS_ROW_ICON_GLYPH} />
            </div>
            <div className={NOTIFICATION_ROW_TEXT_COL}>
              <h3 className={NOTIFICATION_ROW_TITLE}>Job Alerts</h3>
              <p className={NOTIFICATION_ROW_DESCRIPTION}>
                Receive notifications for new jobs
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-pressed={settings.get_job_alerts}
            aria-label="Job alerts notifications"
            className="flex shrink-0 items-center justify-center border-0 bg-transparent p-0"
            onClick={() => handleToggle("get_job_alerts")}
          >
            {settings.get_job_alerts ? (
              <ToggleRightIcon className={SETTINGS_SWITCH_ON_CLASS} />
            ) : (
              <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_CLASS} />
            )}
          </button>
        </div>

        <div className={SETTINGS_TOGGLE_ROW_SHELL}>
          <div className="flex min-w-0 flex-1 items-center gap-[1rem]">
            <div className={SETTINGS_ROW_ICON_CIRCLE}>
              <MessageSquare className={SETTINGS_ROW_ICON_GLYPH} />
            </div>

            <div className={NOTIFICATION_ROW_TEXT_COL}>
              <h3 className={NOTIFICATION_ROW_TITLE}>
                Interview Reminders
              </h3>
              <p className={NOTIFICATION_ROW_DESCRIPTION}>
                Get SMS reminders for interviews
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-pressed={settings.get_interview_reminders}
            aria-label="Interview reminder notifications"
            className="flex shrink-0 items-center justify-center border-0 bg-transparent p-0"
            onClick={() => handleToggle("get_interview_reminders")}
          >
            {settings.get_interview_reminders ? (
              <ToggleRightIcon className={SETTINGS_SWITCH_ON_CLASS} />
            ) : (
              <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_CLASS} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;
