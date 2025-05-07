/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import {
  useDeleteProfileMutation,
  useUpdateProfileMutation,
} from "../../redux/profileSlice";
import { useGetProfileQuery } from "../../redux/profileSlice";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  Bell,
  ChevronDown,
  ChevronUp,
  Eye,
  Mail,
  MessageSquare,
  ToggleLeftIcon,
  ToggleRightIcon,
  TriangleAlert,
} from "lucide-react";
import Button from "../../components/Button";
import { TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { EyeOff } from "lucide-react";
import { useChangeEmployerPasswordMutation } from "../../redux/employerSlice";
import { useNavigate } from "react-router";
import Upperlayout from "../../components/Upperlayout";

const Settings = () => {
  const { data: profileData } = useGetProfileQuery();
  const [updateProfile] = useUpdateProfileMutation();

  return (
    <div className="mb-8 flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit md:px-[1rem]">
      <Upperlayout />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        toastClassName="rounded-lg  font-medium"
        progressClassName=""
      />

      <Tabs defaultIndex={0} className="flex h-auto w-full flex-col gap-[2rem]">
        <TabList className="flex h-auto w-full flex-row gap-[0.5rem] md:flex-row md:justify-between md:gap-[2rem]">
          <Tab
            selectedClassName="rounded-[0.5rem] bg-[#466804] text-white outline-none"
            className="w-full truncate rounded-[0.5rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:w-1/3 md:px-[1.5rem] md:py-[0.75rem] md:text-Medium-Body-Large"
          >
            Notification Settings
          </Tab>
          <Tab
            selectedClassName="rounded-[0.5rem] bg-[#466804] text-white outline-none"
            className="w-full truncate rounded-[0.5rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:w-1/3 md:px-[1.5rem] md:text-Medium-Body-Large"
          >
            Privacy & Security
          </Tab>
          <Tab
            selectedClassName="rounded-[0.5rem] bg-[#466804] text-white outline-none"
            className="w-full truncate rounded-[0.5rem] border border-primary-40 px-[1rem] py-[0.75rem] text-center text-Medium-Body-Small text-primary-40 hover:cursor-pointer md:w-1/3 md:px-[1.5rem] md:text-Medium-Body-Large"
          >
            FAQs
          </Tab>
        </TabList>

        {/* Notification Settings */}
        <TabPanel>
          <NotificationSettings
            profileData={profileData}
            updateProfile={updateProfile}
          />
        </TabPanel>

        {/* Privacy & Security */}
        <TabPanel>
          <PrivacyAndSecurity
            profileData={profileData}
            updateProfile={updateProfile}
          />
        </TabPanel>

        {/* FAQs */}
        <TabPanel>
          <Faq />
        </TabPanel>
      </Tabs>
    </div>
  );
};

const PassWordForm = () => {
  const [changePassword] = useChangeEmployerPasswordMutation();
  const [showpassword, setShowpassword] = useState({
    old_password: false,
    password: false,
    confirmPassword: false,
  });

  const ChangePasswordSchema = Yup.object().shape({
    old_password: Yup.string()
      .min(8, "Password must be at least 8 characters long")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[0-9]/, "Password must contain at least one number")
      .required("Password is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters long")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[0-9]/, "Password must contain at least one number")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const response = await changePassword({
        old_password: values.old_password,
        password: values.password,
      }).unwrap();
      toast.success("Password changed successfully!", {
        icon: "🔒",
        className: "bg-green-100 text-green-800",
      });
      console.log(response);
    } catch (error) {
      toast.error(error.data?.message || "Failed to change password", {
        className: "bg-red-100 text-red-800",
      });
      console.error("Failed to change password", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="h-auto w-full rounded-lg bg-white p-[1rem] shadow-md md:p-[1.5rem]">
      <h2 className="text-Medium-Title-Large text-primary-10">Password</h2>
      <Formik
        initialValues={{ password: "", old_password: "", confirmPassword: "" }}
        validationSchema={ChangePasswordSchema}
        validateOnChange={false}
        validateOnBlur={false}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="flex h-auto w-full flex-col items-center justify-start gap-[1rem] py-[1rem]">
            <TextInput
              label="Current Password"
              name="old_password"
              type={showpassword.old_password ? "text" : "password"}
              placeholder="Current password"
              icon={
                showpassword.old_password ? (
                  <Eye className="opacity-30" />
                ) : (
                  <EyeOff className="opacity-30" />
                )
              }
              toggleShowpassword={() =>
                setShowpassword((prev) => ({
                  ...prev,
                  old_password: !prev.old_password,
                }))
              }
            />
            <TextInput
              label="New Password"
              name="password"
              type={showpassword.password ? "text" : "password"}
              placeholder="Create your new password"
              icon={
                showpassword.password ? (
                  <Eye className="opacity-30" />
                ) : (
                  <EyeOff className="opacity-30" />
                )
              }
              toggleShowpassword={() =>
                setShowpassword((prev) => ({
                  ...prev,
                  password: !prev.password,
                }))
              }
            />
            <TextInput
              label="Confirm Password"
              name="confirmPassword"
              type={showpassword.confirmPassword ? "text" : "password"}
              placeholder="Confirm your new password"
              icon={
                showpassword.confirmPassword ? (
                  <Eye className="opacity-30" />
                ) : (
                  <EyeOff className="opacity-30" />
                )
              }
              toggleShowpassword={() =>
                setShowpassword((prev) => ({
                  ...prev,
                  confirmPassword: !prev.confirmPassword,
                }))
              }
            />
            <div className="flex h-auto w-full flex-col items-end justify-center">
              <Button
                type="submit"
                className="h-auto w-full md:w-auto md:py-[0.81rem]"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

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
      // toast.success("Settings updated successfully!", {
      //   className: "bg-green-100 text-green-800",
      // });
    } catch (error) {
      // toast.error("Failed to update settings", {
      //   className: "bg-red-100 text-red-800",
      // });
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

const DeleteAccount = ({ setIsOverlay, setIsProfileOverlay }) => {
  return (
    <div className="flex w-full flex-col gap-[1rem] md:gap-[1.5rem]">
      <div className="flex flex-col gap-[1rem] rounded-lg bg-white p-[1rem] shadow-md md:p-[1.5rem]">
        <div className="flex items-end gap-[1rem]">
          <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
          <h4 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
            Delete Account
          </h4>
        </div>
        <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
          Once you delete your account, all data will be permanently removed.
        </p>
        <div className="flex w-full justify-start">
          <button
            onClick={() => setIsOverlay(true)}
            className="rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.75rem] text-white md:w-auto"
          >
            Delete Account
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-[1rem] rounded-lg bg-white p-[1rem] shadow-md md:p-[1.5rem]">
        <div className="flex items-end gap-[1rem]">
          <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
          <h4 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
            Deactivate Account
          </h4>
        </div>
        <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Medium">
          Deactivating your profile will permanently remove your account and all
          associated data after 30 days. <br /> Are you sure you want to
          continue?
        </p>
        <div className="flex w-full justify-start">
          <button
            onClick={() => setIsProfileOverlay(true)}
            className="rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.75rem] text-white md:w-auto"
          >
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
};

const DeleteProfileOverLay = ({ setIsProfileOverlay }) => {
  const [deleteProfile] = useDeleteProfileMutation();

  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      const response = await deleteProfile(true).unwrap();
      console.log(response);
      toast.success("Profile deleted successfully", {
        className: "bg-green-100 text-green-800",
      });
      if (response) {
        navigate("/");
      }
      setIsProfileOverlay(false);
    } catch (err) {
      toast.error(err.data?.message || "Failed to delete profile", {
        className: "bg-red-100 text-red-800",
      });
      console.error("Delete failed:", err);
    }
  };

  return (
    // <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 backdrop-blur-sm">
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 p-4">
      <div className="mx-[1rem] w-full max-w-[27rem] rounded-[1rem] bg-white p-[1rem] md:p-[1.5rem]">
        <div className="flex gap-[1rem]">
          <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
          <div className="flex flex-col gap-[0.5rem]">
            <h3 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
              Deactivate Account
            </h3>
            <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
              Are you sure you want to deactivate your Account?
            </p>
          </div>
        </div>
        <div className="mt-[1rem] flex flex-col gap-[1rem] md:flex-row md:justify-end">
          <button
            onClick={() => setIsProfileOverlay(false)}
            className="w-full rounded-[6.25rem] border border-neutral-40 bg-white px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-neutral-40 hover:border-neutral-20 hover:text-neutral-20 md:w-[10.1875rem]"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="w-full text-nowrap rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-white hover:bg-error-40 hover:text-white md:w-auto"
          >
            Deactivate Account
          </button>
        </div>
      </div>
    </div>
  );
};

const DeleteAccountOverLay = ({ setIsOverlay }) => {
  const [deleteAccount] = useDeleteProfileMutation();

  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      const response = await deleteAccount(false).unwrap();
      console.log(response);
      toast.success("Account deleted successfully", {
        className: "bg-green-100 text-green-800",
      });
      if (response) {
        navigate("/");
      }
      setIsOverlay(false); // Close overlay after successful deletion
    } catch (err) {
      toast.error(err.data?.message || "Failed to delete account", {
        className: "bg-red-100 text-red-800",
      });
      console.error("Delete failed:", err);
    }
  };

  return (
    // <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/40 backdrop-blur-sm">
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 p-4">
      <div className="mx-[1rem] w-full max-w-[27rem] rounded-[1rem] bg-white p-[1rem] md:p-[1.5rem]">
        <div className="flex gap-[1rem]">
          <TriangleAlert className="h-[1.5rem] w-[1.5rem] text-error-50 md:h-[2rem] md:w-[2rem]" />
          <div className="flex flex-col gap-[0.5rem]">
            <h3 className="text-Semi-bold-Title-Medium text-neutral-40 md:text-Semi-bold-Title-Large">
              Delete Account
            </h3>
            <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
              Are you sure you want to permanently delete your Account?
            </p>
          </div>
        </div>
        <div className="mt-[1rem] flex flex-col gap-[1rem] md:flex-row md:justify-end">
          <button
            onClick={() => setIsOverlay(false)}
            className="w-full rounded-[6.25rem] border border-neutral-40 bg-white px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-neutral-40 hover:border-neutral-20 hover:text-neutral-20 md:w-[10.1875rem]"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="w-full rounded-[6.25rem] bg-error-50 px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-white hover:bg-error-40 hover:text-white md:w-auto"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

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
          Choose how you’d like to receive updates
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

const Accordion = ({ title, answer }) => {
  const [accordionOpen, setAccordionOpen] = useState(false);

  return (
    <div className="flex w-full flex-col gap-[0.5rem] rounded-lg bg-white p-[1rem] shadow-md md:p-[1.5rem]">
      <button
        onClick={() => setAccordionOpen(!accordionOpen)}
        className="flex w-full items-center justify-between"
      >
        <span className="text-Medium-Title-Medium text-primary-10 md:text-Medium-Title-Large">
          {title}
        </span>
        {accordionOpen ? (
          <ChevronUp className="h-[1.25rem] w-[1.25rem]" />
        ) : (
          <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
        )}
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          accordionOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <p className="overflow-hidden text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
          {answer}
        </p>
      </div>
    </div>
  );
};

const Faq = () => {
  return (
    <div className="flex w-full flex-col gap-[2rem] rounded-[1rem] bg-[#FAFAFA] md:p-[2rem]">
      <div className="flex flex-col gap-[0.5rem]">
        <h2 className="text-Medium-Title-Large text-primary-10 md:text-Semi-bold-Title-Large">
          Frequently Asked Questions
        </h2>
      </div>
      <div className="flex flex-col gap-[1rem]">
        <Accordion
          title="How do I post a new job? ?"
          answer={`Click the "Post a Job" button in the header to create a new job listing. Fill out the required information and submit the form.`}
        />
        {/* <Accordion
          title="How do I save a Job"
          answer={``}
        /> */}

        <Accordion
          title="How can I manage applicants?"
          answer={`Navigate to the Candidates section in the sidebar to view and manage all applicants for your job postings.`}
        />
        <Accordion
          title="What happens if I forget my password?"
          answer={`If you forget your password, click "Forgot Password" on the login page. Enter your registered email address, and we'll send you a link to reset your password.`}
        />
      </div>
    </div>
  );
};

export default Settings;
