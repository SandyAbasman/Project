/* eslint-disable react/prop-types */
// import Button from "../../components/Button";
import { useState, useEffect } from "react";
import { useUpdateProfileMutation } from "../../redux/profileSlice";
import { useGetProfileQuery } from "../../redux/profileSlice";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Upperlayout from "../../components/Upperlayout";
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

const Settings = () => {
  const { data: profileData } = useGetProfileQuery();
  const [updateProfile] = useUpdateProfileMutation();

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <Tabs defaultIndex={0} className="flex h-auto w-full flex-col gap-[2rem]">
        <TabList className="flex h-auto w-[100%] flex-row justify-between gap-[2rem]">
          <Tab
            selectedClassName="rounded-[0.5rem] bg-[#466804] text-white outline-none"
            className="flex w-1/3 items-center justify-center rounded-[0.5rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Notification Settings
          </Tab>
          <Tab
            selectedClassName="rounded-[0.5rem] bg-[#466804] text-white outline-none"
            className="flex w-1/3 items-center justify-center rounded-[0.5rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            Privacy & Security
          </Tab>
          <Tab
            selectedClassName="rounded-[0.5rem] bg-[#466804] text-white outline-none"
            className="flex w-1/3 items-center justify-center rounded-[0.5rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            FAQs
          </Tab>
        </TabList>

        {/* notification settings  */}
        <TabPanel>
          <NotificationSettings
            profileData={profileData}
            updateProfile={updateProfile}
          />
        </TabPanel>

        {/* privacy and security */}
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

  // console.log(showpassword);

  const ChangePasswordSchema = Yup.object().shape({
    old_password: Yup.string()
      .required("Password is required")
      .trim()
      .min(8, "Password must be at least 8 characters"),
    password: Yup.string()
      .required("Password is required")
      .trim()
      .min(8, "Password must be at least 8 characters"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      // Update payload to match the backend's expected keys:
      // { otp: "string", new_password: "stringst" }
      const response = await changePassword({
        old_password: values.old_password,
        password: values.password,
      }).unwrap();
      console.log(response);
    } catch (error) {
      console.error("Failed to change password", error);
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="h-auto w-full">
      <h2> Password </h2>

      {/* form */}
      <Formik
        initialValues={{
          password: "",
          old_password: "",
        }}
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
              placeholder=" Current password"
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
                className="h-auto py-[0.81rem]"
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
  const [settings, setSettings] = useState({
    visible_profile: false,
  });

  const [isOverlay, setIsOverlay] = useState(false);

  useEffect(() => {
    if (isOverlay) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => document.body.classList.remove("overflow-hidden");
  }, [isOverlay]);

  useEffect(() => {
    if (profileData) {
      setSettings({
        visible_profile: profileData.visible_profile,
      });
    }
  }, [profileData]);

  // Unified toggle handler
  const handleToggle = async (field) => {
    const newValue = !settings[field];

    try {
      const response = await updateProfile({ [field]: newValue }).unwrap();
      console.log(response);
      setSettings((prev) => ({ ...prev, [field]: newValue }));
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[2rem] self-stretch rounded-[1rem] bg-[#FAFAFA] p-[2rem]">
      <div className="h-auto w-full bg-white p-[1rem]">
        <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.5rem]">
          <h2 className="text-Semi-bold-Title-Large text-primary-10">
            Privacy & Security
          </h2>
          <p className="text-Regular-Body-Large text-neutral-40">
            Add an extra layer of security to your account
          </p>
        </div>

        <div className="flex flex-col items-start gap-[1.5rem] self-stretch">
          <div className="flex items-center justify-between self-stretch border-b border-[#CECECE] p-[1.5rem]">
            <div className="flex h-auto w-full items-start gap-[1rem]">
              <Mail className="invisible h-[1.5rem] w-[1.5rem] text-neutral-40" />

              <div className="flex flex-shrink-0 flex-col items-start gap-[0.5rem]">
                <h3 className="text-Medium-Title-Medium text-primary-10">
                  Two-Factor Authentication
                </h3>
                <p className="text-Regular-Body-Medium text-neutral-40">
                  Add an extra layer of security to your account
                </p>
              </div>
            </div>

            <div className="h-auto w-fit">
              <ToggleLeftIcon className="h-[2rem] w-[2rem] cursor-pointer text-neutral-40" />
            </div>
          </div>
          <div className="flex items-center justify-between self-stretch p-[1.5rem]">
            <div className="flex h-auto w-full items-start gap-[1rem]">
              <Eye className="h-[1.5rem] w-[1.5rem] text-neutral-40" />

              <div className="flex flex-shrink-0 flex-col items-start gap-[0.5rem]">
                <h3 className="text-Medium-Title-Medium text-primary-10">
                  Profile Visibility
                </h3>
                <p className="text-Regular-Body-Medium text-neutral-40">
                  Make your profile visible to employees
                </p>
              </div>
            </div>

            <div
              className="h-auto w-fit"
              onClick={() => handleToggle("visible_profile")}
            >
              {settings.visible_profile ? (
                <ToggleRightIcon className="h-[2rem] w-[2rem] cursor-pointer text-primary-60" />
              ) : (
                <ToggleLeftIcon className="h-[2rem] w-[2rem] cursor-pointer text-neutral-40" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* form */}
      <PassWordForm />
      <DeleteAccount setIsOverlay={setIsOverlay} />

      {isOverlay && <DeleteOverLay setIsOverlay={setIsOverlay} />}
    </div>
  );
};
const DeleteAccount = ({ setIsOverlay }) => {
  return (
    <div className="flex h-auto w-full flex-col gap-[1.5rem] self-stretch bg-[#FAFAFA]">
      {/* temporay delete */}
      <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch rounded-[1rem] bg-white p-[1.5rem]">
        <div className="flex h-auto w-full flex-row items-end gap-[1rem]">
          <TriangleAlert className="h-[2rem] w-[2rem] text-error-50" />
          <h4 className="text-Semi-bold-Title-Large text-neutral-40">
            Delete Account
          </h4>
        </div>
        <div className="h-auto w-full">
          <p className="text-Regular-Body-Medium text-neutral-40">
            Once you delete your account, all of your data will be permanently
            removed. This action cannot be undone.
          </p>
        </div>

        <Button
          onClick={() => setIsOverlay(true)}
          className={"bg-error-50 text-white"}
        >
          Delete Account
        </Button>
      </div>

      {/* permently delete */}
      <div className="flex h-auto w-full flex-col items-start gap-[1rem] self-stretch rounded-[1rem] bg-white p-[1.5rem]">
        <div className="flex h-auto w-full flex-row items-end gap-[1rem]">
          <TriangleAlert className="h-[2rem] w-[2rem] text-error-50" />
          <h4 className="text-Semi-bold-Title-Large text-neutral-40">
            Delete Profile
          </h4>
        </div>
        <div className="h-auto w-full">
          <p className="text-Regular-Body-Medium text-neutral-40">
            Deleting your profile will permanently remove your account and all
            associated data. This action cannot be undone.
          </p>
        </div>

        <Button
          onClick={() => setIsOverlay(true)}
          className={"bg-error-50 text-white"}
        >
          Delete Account
        </Button>
      </div>
    </div>
  );
};

const DeleteOverLay = ({ setIsOverlay }) => {
  return (
    <div className="fixed inset-0 z-50 flex h-screen w-full items-center justify-center overflow-y-auto bg-[#93939380]/40 pl-[5rem] backdrop-blur-sm">
      <div className="flex w-[27rem] flex-col justify-center gap-[1rem] rounded-[1rem] bg-white p-[1.5rem]">
        <div className="flex items-start gap-[1rem] self-stretch">
          <TriangleAlert className="h-[2rem] w-[2rem] text-error-50" />
          <div className="flex flex-col items-start gap-[0.5rem]">
            <h3 className="text-Semi-bold-Title-Large text-neutral-40">
              Delete Profile
            </h3>
            <p className="text-Regular-Body-Large text-neutral-40">
              Are you sure you want to delete your profile?
            </p>
          </div>
        </div>
        <div className="flex w-full items-center justify-end gap-[1rem]">
          <button
            onClick={() => setIsOverlay(false)}
            className="w-[10.1875rem] rounded-[6.25rem] border border-neutral-40 bg-white px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-neutral-40 hover:bg-error-50 hover:text-white"
          >
            Cancel
          </button>
          <button className="w-[10.1875rem] rounded-[6.25rem] border border-error-50 bg-error-50 px-[1.5rem] py-[0.375rem] text-Regular-Body-Small text-white hover:bg-white hover:text-neutral-40">
            Delete Profile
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
    if (profileData) {
      setSettings({
        get_application_updates: profileData.get_application_updates,
        get_job_alerts: profileData.get_job_alerts,
        get_interview_reminders: profileData.get_interview_reminders,
      });
    }
  }, [profileData]);

  // toggle handler
  const handleToggle = async (field) => {
    const newValue = !settings[field];
    //newValues = !settings.field // turned to the opposite value

    try {
      const response = await updateProfile({ [field]: newValue }).unwrap();
      console.log(response);
      setSettings((prev) => ({ ...prev, [field]: newValue }));
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[2rem] self-stretch rounded-[1rem] bg-white p-[2rem]">
      <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.5rem]">
        <h2 className="text-Semi-bold-Title-Medium text-primary-10">
          Notification Preferences
        </h2>
        <p className="text-Regular-Body-Large text-neutral-40">
          Choose how you’d like to receive updates about your applications and
          messages
        </p>
      </div>

      <div className="flex flex-col items-start gap-[1.5rem] self-stretch">
        <div className="flex items-center justify-between self-stretch border-b border-[#CECECE] p-[1.5rem]">
          <div className="flex h-auto w-full items-start gap-[1rem]">
            <Mail className="h-[1.5rem] w-[1.5rem] text-neutral-40" />

            <div className="flex flex-shrink-0 flex-col items-start gap-[0.5rem]">
              <h3 className="text-Medium-Title-Medium text-primary-10">
                Application Updates
              </h3>
              <p className="text-Regular-Body-Medium text-neutral-40">
                Get notified when there are updates about applications you post
              </p>
            </div>
          </div>

          <div
            className="h-auto w-fit"
            onClick={() => handleToggle("get_application_updates")}
          >
            {settings.get_application_updates ? (
              <ToggleRightIcon className="h-[2rem] w-[2rem] cursor-pointer text-primary-60" />
            ) : (
              <ToggleLeftIcon className="h-[2rem] w-[2rem] cursor-pointer text-neutral-40" />
            )}
          </div>
        </div>
        <div className="flex items-center justify-between self-stretch border-b border-[#CECECE] p-[1.5rem]">
          <div className="flex h-auto w-full items-start gap-[1rem]">
            <Bell className="h-[1.5rem] w-[1.5rem] text-neutral-40" />

            <div className="flex flex-shrink-0 flex-col items-start gap-[0.5rem]">
              <h3 className="text-Medium-Title-Medium text-primary-10">
                Job Alerts
              </h3>
              <p className="text-Regular-Body-Medium text-neutral-40">
                Receive notifications for new job hires from employees
              </p>
            </div>
          </div>

          <div
            className="h-auto w-fit"
            onClick={() => handleToggle("get_job_alerts")}
          >
            {settings.get_job_alerts ? (
              <ToggleRightIcon className="h-[2rem] w-[2rem] cursor-pointer text-primary-60" />
            ) : (
              <ToggleLeftIcon className="h-[2rem] w-[2rem] cursor-pointer text-neutral-40" />
            )}
          </div>
        </div>
        <div className="flex items-center justify-between self-stretch p-[1.5rem]">
          <div className="flex h-auto w-full items-start gap-[1rem]">
            <MessageSquare className="h-[1.5rem] w-[1.5rem] text-neutral-40" />

            <div className="flex flex-shrink-0 flex-col items-start gap-[0.5rem]">
              <h3 className="text-Medium-Title-Medium text-primary-10">
                Interview Reminders
              </h3>
              <p className="text-Regular-Body-Medium text-neutral-40">
                Get SMS reminders to schedule interviews
              </p>
            </div>
          </div>

          <div
            className="h-auto w-fit"
            onClick={() => handleToggle("get_interview_reminders")}
          >
            {settings.get_interview_reminders ? (
              <ToggleRightIcon className="h-[2rem] w-[2rem] cursor-pointer text-primary-60" />
            ) : (
              <ToggleLeftIcon className="h-[2rem] w-[2rem] cursor-pointer text-neutral-40" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Accordion = ({ title, answer }) => {
  const [accordionOpen, setAccordionOpen] = useState(false);

  return (
    <div className="flex h-auto w-full flex-col gap-[0.5rem] bg-white p-[1.5rem]">
      <button
        onClick={() => setAccordionOpen(!accordionOpen)}
        className="flex w-full items-center justify-between"
      >
        <span className="text-Medium-Title-Large text-primary-10">{title}</span>
        {accordionOpen ? (
          <span>
            <ChevronUp className="h-[1.25rem] w-[1.25rem]" />
          </span>
        ) : (
          <span>
            <ChevronDown className="h-[1.25rem] w-[1.25rem]" />
          </span>
        )}
      </button>
      <div
        className={`grid overflow-hidden text-sm text-slate-600 transition-all duration-300 ease-in-out ${
          accordionOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-Regular-Body-Medium text-neutral-40"> {answer}</p>
        </div>
      </div>
    </div>
  );
};
const Faq = () => {
  return (
    <div className="flex h-screen w-full flex-col items-start gap-[2rem] self-stretch rounded-[1rem] bg-[#FAFAFA] px-[0rem] py-[0.5rem]">
      <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.5rem]">
        <h2 className="text-Medium-Title-Large text-primary-10">
          Frequently Asked Questions
        </h2>
      </div>

      {/* accordian */}
      <div className="flex h-auto w-full flex-col gap-[1rem]">
        <Accordion
          title="How do I post a new job?"
          answer={`Click the "Post a Job" button in the header to create a new job listing. Fill out the required information and submit the form`}
        />
        <Accordion
          title="How can I manage applicants?"
          answer="Navigate to the Candidates section in the sidebar to view and manage all applicants for your job postings."
        />
        <Accordion
          title="What happens if I forget my password?"
          answer={`If you forget your password, click "Forgot Password" on the login page. Enter your registered email address, and we'll send you a link to reset your password`}
        />
      </div>
    </div>
  );
};

export default Settings;
