/* eslint-disable react/prop-types */
import { useState } from "react";
import { Formik, Form } from "formik";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import Button from "../../../components/Button";
import { TextInput } from "../../../components/InputField";
import { useChangeEmployerPasswordMutation } from "../../../redux/employerSlice";
import { changePasswordSchema } from "./validation";
import { SETTINGS_PANEL_CARD } from "../../employee/EmployeeSettings/constants";

const PassWordForm = () => {
  const [changePassword] = useChangeEmployerPasswordMutation();
  const [showpassword, setShowpassword] = useState({
    old_password: false,
    password: false,
    confirmPassword: false,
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
        validationSchema={changePasswordSchema}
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

export default PassWordForm;
