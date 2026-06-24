/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Eye, Mail, ToggleLeftIcon, ToggleRightIcon } from "lucide-react";
import PassWordForm from "./PassWordForm";
import DeleteAccount from "./DeleteAccount";
import DeleteProfileOverLay from "./DeleteProfileOverLay";
import DeleteAccountOverLay from "./DeleteAccountOverLay";
import {
  SETTINGS_PANEL_CARD,
  SETTINGS_ROWS_STACK,
  SETTINGS_ROW_ICON_CIRCLE,
  SETTINGS_ROW_ICON_GLYPH,
  SETTINGS_SWITCH_OFF_CLASS,
  SETTINGS_SWITCH_OFF_STATIC_CLASS,
  SETTINGS_SWITCH_ON_CLASS,
  SETTINGS_TOGGLE_DESCRIPTION,
  SETTINGS_TOGGLE_ROW_SHELL,
  SETTINGS_TOGGLE_TEXT_COL,
  SETTINGS_TOGGLE_TITLE,
} from "../../employee/EmployeeSettings/constants";
import PageTitle from "../../../components/PageTitle";

const PrivacyAndSecurity = ({ profileData, updateProfile }) => {
  const [settings, setSettings] = useState({ visible_profile: false });
  const [isOverlay, setIsOverlay] = useState(false);
  const [isProfileOverlay, setIsProfileOverlay] = useState(false);

  useEffect(() => {
    if (isOverlay) document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [isOverlay]);

  useEffect(() => {
    if (profileData)
      setSettings({ visible_profile: profileData.visible_profile });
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
    <div className="flex w-full flex-col gap-[1.5rem]">
      <div className={SETTINGS_PANEL_CARD}>
        <PageTitle
          className="md:!px-0"
          tittle="Privacy & Security"
          subTitle="Add an extra layer of security to your account"
        />

        <div className={`${SETTINGS_ROWS_STACK} w-full`}>
          <div
            className={`${SETTINGS_TOGGLE_ROW_SHELL} border-b border-[#CECECE]`}
          >
            <div className="flex min-w-0 flex-1 items-center gap-[1rem]">
              <div className={SETTINGS_ROW_ICON_CIRCLE}>
                <Mail className={SETTINGS_ROW_ICON_GLYPH} />
              </div>
              <div className={SETTINGS_TOGGLE_TEXT_COL}>
                <h3 className={SETTINGS_TOGGLE_TITLE}>
                  Two-Factor Authentication
                </h3>
                <p className={SETTINGS_TOGGLE_DESCRIPTION}>
                  Add an extra layer of security to your account
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled
              aria-disabled="true"
              aria-label="Two-factor authentication (coming soon)"
              className="flex shrink-0 items-center justify-center border-0 bg-transparent p-0 disabled:cursor-not-allowed"
            >
              <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_STATIC_CLASS} />
            </button>
          </div>

          <div className={SETTINGS_TOGGLE_ROW_SHELL}>
            <div className="flex min-w-0 flex-1 items-center gap-[1rem]">
              <div className={SETTINGS_ROW_ICON_CIRCLE}>
                <Eye className={SETTINGS_ROW_ICON_GLYPH} />
              </div>

              <div className={SETTINGS_TOGGLE_TEXT_COL}>
                <h3 className={SETTINGS_TOGGLE_TITLE}>Profile Visibility</h3>
                <p className={SETTINGS_TOGGLE_DESCRIPTION}>
                  Control whether your company profile is visible to candidates
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-pressed={settings.visible_profile}
              aria-label="Profile visibility"
              className="flex shrink-0 items-center justify-center border-0 bg-transparent p-0"
              onClick={() => handleToggle("visible_profile")}
            >
              {settings.visible_profile ? (
                <ToggleRightIcon className={SETTINGS_SWITCH_ON_CLASS} />
              ) : (
                <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_CLASS} />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className={SETTINGS_PANEL_CARD}>
        <PageTitle
          className="md:!px-0"
          tittle="Privacy Policy"
          subTitle="How we collect, use, and protect your personal data"
        />
        <Link
          to="/privacy-policy"
          className="font-inter text-Medium-Body-Medium text-primary-40 underline hover:text-primary-30"
        >
          Read the full UWA Privacy Policy
        </Link>
      </div>

      <div className={SETTINGS_PANEL_CARD}>
        <PageTitle
          className="md:!px-0"
          tittle="Terms and Conditions"
          subTitle="Rules for using the UWA platform"
        />
        <Link
          to="/terms-and-conditions"
          className="font-inter text-Medium-Body-Medium text-primary-40 underline hover:text-primary-30"
        >
          Read the full UWA Terms and Conditions
        </Link>
      </div>

      <PassWordForm />
      <DeleteAccount
        setIsOverlay={setIsOverlay}
        setIsProfileOverlay={setIsProfileOverlay}
      />
      {isProfileOverlay && (
        <DeleteProfileOverLay setIsProfileOverlay={setIsProfileOverlay} />
      )}
      {isOverlay && <DeleteAccountOverLay setIsOverlay={setIsOverlay} />}
    </div>
  );
};

export default PrivacyAndSecurity;
