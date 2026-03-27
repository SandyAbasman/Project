import Button from "../../components/Button";
import DefaultButton from "../../components/DefaultButton";
import arrowLeftIcon from "../../assets/arrowLeftIcon.svg";

import { useNavigate, useLocation } from "react-router";
import { TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { EyeOff, Eye } from "lucide-react";
import { useChangePasswordMutation } from "../../redux/authSlice";
import { useState } from "react";
import AuthTitle from "./AuthTitle";
import { toast } from "react-toastify";
import { getApiErrorToastMessage } from "../../utils/authApiToast";

const ChangePasswordSchema = Yup.object().shape({
  password:Yup.string()
  .min(8, 'Password must be at least 8 characters long')
  .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .matches(/[0-9]/, 'Password must contain at least one number')
  .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
});

function ChangePassword() {
  const navigate = useNavigate();
  const location = useLocation();

  // Extract otp from the query parameter, e.g., /changepassword?otp=123456
  const searchParams = new URLSearchParams(location.search);
  const otp = searchParams.get("otp");

  const [changePassword] = useChangePasswordMutation();
  const [showpassword, setShowpassword] = useState({
    new_password: false,
    confirmPassword: false,
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    if (!otp) {
      console.error("No otp found in the query parameters.");
      toast.error(
        "Reset link is invalid or expired. Request a new password reset from the login page.",
      );
      setSubmitting(false);
      return;
    }
    try {
      // Update payload to match the backend's expected keys:
      // { otp: "string", new_password: "stringst" }
      await changePassword({
        otp,
        new_password: values.password,
      }).unwrap();
      navigate("/passwordcompleted");
    } catch (error) {
      console.error("Failed to change password", error);
      toast.error(getApiErrorToastMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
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
                    type={showpassword.password ? "text" : "password"}
                    placeholder="Create your password"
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
                    placeholder="Confirm your password"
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

                  <div className="flex h-auto w-full flex-col items-center justify-center bg-white">
                    <Button
                      type="submit"
                      className="h-auto w-full py-[0.81rem]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Changing..." : "Change My Password"}
                    </Button>

                    <DefaultButton
                      onClick={() => navigate("/login")}
                      className="flex flex-row"
                    >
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
  );
}

export default ChangePassword;
