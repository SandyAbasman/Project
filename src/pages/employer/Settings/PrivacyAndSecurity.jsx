/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { Eye, Mail, ToggleLeftIcon, ToggleRightIcon } from "lucide-react";
import { useUpdateProfileMutation } from "../../../redux/profileSlice";
import PassWordForm from "./PassWordForm";
import DeleteAccount from "./DeleteAccount";
import DeleteProfileOverLay from "./DeleteProfileOverLay";
import DeleteAccountOverLay from "./DeleteAccountOverLay";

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
        <div className="flex flex-col items-start gap-[0.5rem]">
          <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
            Privacy & Security
          </h2>
          <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
            Add an extra layer of security to your account
          </p>
        </div>

        <div className="flex flex-col items-start gap-[1.5rem] self-stretch">
          <div className="flex items-start justify-between self-stretch border-b border-[#CECECE] p-[1rem] md:items-center md:p-[1.5rem]">
            <div className="flex w-full items-start gap-[1rem]">
              <div className="hidden items-center justify-center rounded-full bg-primary-40 p-2 md:flex md:h-[3rem] md:w-[3rem]">
                <Mail className="text-white md:h-[1.5rem] md:w-[1.5rem]" />
              </div>
              <div className="flex w-full flex-col gap-[0.5rem]">
                <div className="flex w-full items-center justify-between">
                  <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                    Two-Factor Authentication
                  </h3>
                  <ToggleLeftIcon className="h-[2.8rem] w-[2.8rem] cursor-pointer text-neutral-60" />
                </div>

                <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                  Add an extra layer of security to your account
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-start justify-between self-stretch p-[1rem] md:items-center md:p-[1.5rem]">
            <div className="flex w-full items-start gap-[1rem]">
              <div className="hidden items-center justify-center rounded-full bg-primary-40 p-2 md:flex md:h-[3rem] md:w-[3rem]">
                <Eye className="text-white md:h-[1.5rem] md:w-[1.5rem]" />
              </div>

              <div className="flex w-full flex-col gap-[0.5rem]">
                <div className="flex w-full items-center justify-between">
                  <h3 className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
                    Profile Visibility
                  </h3>
                  <div onClick={() => handleToggle("visible_profile")}>
                    {settings.visible_profile ? (
                      <ToggleRightIcon className="h-[3.2rem] w-[3.2rem] cursor-pointer fill-primary-40 text-white" />
                    ) : (
                      <ToggleLeftIcon className="h-[2.8rem] w-[2.8rem] cursor-pointer text-neutral-60" />
                    )}
                  </div>
                </div>

                <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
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
