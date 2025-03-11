// import Button from "../../components/Button";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Upperlayout from "../../components/Upperlayout";
import { Bell, Eye, Mail, MessageSquare, ToggleLeftIcon } from "lucide-react";
import Button from "../../components/Button";
import DefaultButton from "../../components/DefaultButton";
import arrowLeftIcon from "../../assets/arrowLeftIcon.svg";
import AuthTitle from "./authTitle";
import { TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { EyeOff } from "lucide-react";
import { useChangePasswordMutation } from "../../redux/authSlice";
import { useState } from "react";

const Settings = () => {
  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <Tabs className="flex h-auto w-full flex-col gap-[2rem]">
        <TabList className="flex h-auto w-[100%] flex-row justify-between gap-[2rem]">
          <Tab className="flex w-1/3 items-center justify-center rounded-[0.5rem] border border-primary-40 bg-white px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer focus:rounded-[0.5rem] focus:bg-primary-40 focus:text-white">
            Notification Settings
          </Tab>
          <Tab className="flex w-1/3 items-center justify-center rounded-[0.5rem] border border-primary-40 bg-white px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer focus:rounded-[0.5rem] focus:bg-primary-40 focus:text-white">
            Privacy & Security
          </Tab>
          <Tab className="flex w-1/3 items-center justify-center rounded-[0.5rem] border border-primary-40 bg-white px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer focus:rounded-[0.5rem] focus:bg-primary-40 focus:text-white">
            FAQs
          </Tab>
        </TabList>

        {/* notification settings  */}
        <TabPanel>
          <div className="flex h-auto w-full flex-col items-start gap-[2rem] self-stretch rounded-[1rem] border bg-white p-[2rem]">
            <div className="flex h-auto w-full flex-col items-start justify-start gap-[0.5rem]">
              <h2 className="text-Semi-bold-Title-Large text-primary-10">
                Notification Preferences
              </h2>
              <p className="text-Regular-Body-Large text-neutral-40">
                Choose how you’d like to receive updates about your applications
                and messages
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
                      Get notified when there are updates about applications you
                      post
                    </p>
                  </div>
                </div>

                <div className="h-auto w-fit">
                  <ToggleLeftIcon className="h-[2rem] w-[2rem] cursor-pointer text-neutral-40" />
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

                <div className="h-auto w-fit">
                  <ToggleLeftIcon className="h-[2rem] w-[2rem] cursor-pointer text-neutral-40" />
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

                <div className="h-auto w-fit">
                  <ToggleLeftIcon className="h-[2rem] w-[2rem] cursor-pointer text-neutral-40" />
                </div>
              </div>
            </div>
          </div>
        </TabPanel>

        {/* privacy and security */}
        <TabPanel>
          <div className="flex h-auto w-full flex-col items-start gap-[2rem] self-stretch rounded-[1rem] border bg-white p-[2rem]">
            <div className="h-auto w-full">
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

                  <div className="h-auto w-fit">
                    <ToggleLeftIcon className="h-[2rem] w-[2rem] cursor-pointer text-neutral-40" />
                  </div>
                </div>
              </div>
            </div>

            {/* form */}
            <PassWordForm />
          </div>
        </TabPanel>

        {/* FAQs */}
        <TabPanel>
          <h2>Any content 3</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

const PassWordForm = () => {
  const [changePassword] = useChangePasswordMutation();
  const [showpassword, setShowpassword] = useState(false);

  const ChangePasswordSchema = Yup.object().shape({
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
      await changePassword({ new_password: values.password }).unwrap();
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
          confirmPassword: "",
        }}
        validationSchema={ChangePasswordSchema}
        validateOnChange={false}
        validateOnBlur={false}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <div className="flex h-screen w-full flex-row items-center justify-center bg-[#f3f3f3]">
            <div className="flex h-auto w-full flex-col items-center justify-center p-6 lg:w-1/2">
              <div className="h-auto w-full rounded-3xl bg-white p-[1.5rem] px-[1rem] py-[1.5rem] lg:w-[29.5625rem]">
                <div className="flex flex-col justify-center gap-1 bg-white align-middle">
                  <AuthTitle
                    title="Change your password"
                    subTitle="Choose a new password for your account"
                  />
                  <Form className="flex h-auto w-full flex-col items-center justify-start gap-[1rem] py-[1rem]">
                    <TextInput
                      label="New Password"
                      name="password"
                      type={showpassword ? "text" : "password"}
                      placeholder="Create your password"
                      icon={
                        showpassword ? (
                          <Eye className="opacity-30" />
                        ) : (
                          <EyeOff className="opacity-30" />
                        )
                      }
                      toggleShowpassword={() => setShowpassword(!showpassword)}
                    />
                    <TextInput
                      label="Confirm Password"
                      name="confirmPassword"
                      type={showpassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      icon={
                        showpassword ? (
                          <Eye className="opacity-30" />
                        ) : (
                          <EyeOff className="opacity-30" />
                        )
                      }
                      toggleShowpassword={() => setShowpassword(!showpassword)}
                    />

                    <div className="flex h-auto w-full flex-col items-center justify-center bg-white">
                      <Button
                        type="submit"
                        className="h-auto w-full py-[0.81rem]"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Changing..." : "Change My Password"}
                      </Button>

                      <DefaultButton className="flex flex-row">
                        <img src={arrowLeftIcon} alt="arrow-left-icon" />
                        Return to login
                      </DefaultButton>
                    </div>
                  </Form>
                </div>
              </div>
            </div>
          </div>
        )}
      </Formik>
    </div>
  );
};

export default Settings;
