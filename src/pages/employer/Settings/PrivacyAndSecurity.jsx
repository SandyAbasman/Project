/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { Eye, Mail, ToggleLeftIcon, ToggleRightIcon } from "lucide-react";
import PassWordForm from "./PassWordForm";
import {
  SETTINGS_ROW_ICON_CIRCLE,
  SETTINGS_ROW_ICON_GLYPH,
  SETTINGS_SWITCH_OFF_CLASS,
  SETTINGS_SWITCH_OFF_STATIC_CLASS,
  SETTINGS_SWITCH_ON_CLASS,
  SETTINGS_TOGGLE_DESCRIPTION,
} from "../../employee/EmployeeSettings/constants";
import DeleteAccount from "./DeleteAccount";
import DeleteProfileOverLay from "./DeleteProfileOverLay";
import DeleteAccountOverLay from "./DeleteAccountOverLay";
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
    <div className="flex h-auto w-full flex-col items-start gap-[2rem] self-stretch rounded-[1rem] bg-[#FAFAFA] md:p-[2rem]">
      <div className="flex h-auto w-full flex-col gap-[2rem] rounded-lg bg-white p-[1rem] shadow-md md:p-[1.5rem]">
        <PageTitle
          className="md:!px-0"
          tittle="Privacy & Security"
          subTitle="Add an extra layer of security to your account"
          titleClassName="!text-Semi-bold-Title-Medium md:!text-Semi-bold-Title-Large"
          subTitleClassName="!text-Regular-Body-Medium !text-neutral-40 md:!whitespace-normal md:!text-Regular-Body-Large"
        />

        <div className="flex flex-col items-start gap-[1.5rem] self-stretch">
          <div className="flex items-start justify-between self-stretch border-b border-[#CECECE] p-[1rem] md:items-center md:p-[1.5rem]">
            <div className="flex w-full items-start gap-[1rem]">
              <div className={SETTINGS_ROW_ICON_CIRCLE}>
                <Mail className={SETTINGS_ROW_ICON_GLYPH} />
              </div>
              <div className="flex w-full flex-col gap-[0.5rem]">
                <div className="flex w-full items-center justify-between">
                  <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                    Two-Factor Authentication
                  </h3>
                  <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_STATIC_CLASS} />
                </div>

                <p className={SETTINGS_TOGGLE_DESCRIPTION}>
                  Add an extra layer of security to your account
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-start justify-between self-stretch p-[1rem] md:items-center md:p-[1.5rem]">
            <div className="flex w-full items-start gap-[1rem]">
              <div className={SETTINGS_ROW_ICON_CIRCLE}>
                <Eye className={SETTINGS_ROW_ICON_GLYPH} />
              </div>

              <div className="flex w-full flex-col gap-[0.5rem]">
                <div className="flex w-full items-center justify-between">
                  <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                    Profile Visibility
                  </h3>
                  <div onClick={() => handleToggle("visible_profile")}>
                    {settings.visible_profile ? (
                      <ToggleRightIcon className={SETTINGS_SWITCH_ON_CLASS} />
                    ) : (
                      <ToggleLeftIcon className={SETTINGS_SWITCH_OFF_CLASS} />
                    )}
                  </div>
                </div>

                <p className={SETTINGS_TOGGLE_DESCRIPTION}>
                  Make your profile visible to employees
                </p>
              </div>
            </div>
          </div>
        </div>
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
