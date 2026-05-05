/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  useLoginUserMutation,
  useResendOtpMutation,
} from "../../redux/authSlice";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { TextInput } from "../../components/InputField";
import { EyeOff, Eye } from "lucide-react";
import Button from "../../components/Button";
import Divider from "./Divider";
import { useNavigate } from "react-router";
import AuthTitle from "./AuthTitle";
import GoogleLogin from "../../components/GoogleLogin";
import Toast from "../../components/Toast";
import FacebookLogin from "../../components/FacebookLoginButton";
import { toast } from "react-toastify";
import { getApiErrorToastMessage } from "../../utils/authApiToast";
// import FacebookLoginButton from "../../components/FacebookLoginButton";
// import { localStorageResponse } from "../../utils/token";

export default function Login() {
  const navigate = useNavigate();
  const [showpassword, setShowpassword] = useState(false);
  const [login, { isLoading }] = useLoginUserMutation();
  const [sendVerifyOtp] = useResendOtpMutation(); // OTP mutation hook
  const [responseDetails, setResponseDetails] = useState({
    status: "",
    message: "",
  });

  const loginSchema = Yup.object().shape({
    email_or_phone: Yup.string()
      .email("Invalid email format")
      .required("Email is required")
      .lowercase()
      .trim()
      .label("Email"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters long")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[0-9]/, "Password must contain at least one number")
      .required("Password is required")
      .label("Password"),
  });

  const handleSubmit = async (values) => {
    try {
      const response = await login(values).unwrap();

      //save to  local storage
      const { user_class, id } = response.user;
      const { access_token } = response;

      localStorage.setItem(
        "userData",
        JSON.stringify({ user_class, userId: id, access_token }),
      );
      if (user_class == "employee") {
        navigate("/employee/dashboard", { replace: true });
      } else if (user_class == "employer") {
        navigate("/employer/dashboard", { replace: true });
      } else {
        navigate("/admin/dashboard", { replace: true });
      }

      // Handle successful login as needed
    } catch (error) {
      const rawPayload =
        error && typeof error === "object" && error.data !== undefined
          ? error.data
          : error;
      const detailString =
        rawPayload &&
        typeof rawPayload === "object" &&
        typeof rawPayload.detail === "string"
          ? rawPayload.detail
          : null;
      const msg = getApiErrorToastMessage(
        error,
        "An error occurred during login. Please try again.",
      );
      setResponseDetails({ status: "error", message: msg });
      console.log(error);
      toast.error(msg);
      if (detailString === "Please verify your account.") {
        try {
          await sendVerifyOtp({
            identifier: values.email_or_phone,
          }).unwrap();
          navigate("/verifyemail", { state: { email: values.email_or_phone } });
        } catch (otpError) {
          console.error("Error sending OTP:", otpError);
          const otpMsg = getApiErrorToastMessage(
            otpError,
            "Error sending OTP. Please try again.",
          );
          setResponseDetails({ status: "error", message: otpMsg });
          toast.error(otpMsg);
        }
      }
    }
  };

  return (
    <div className="flex h-screen w-full flex-row items-center justify-center bg-[#F3F3F3] md:items-start md:py-[1rem]">
      <Formik
        initialValues={{
          email_or_phone: "",
          password: "",
        }}
        validationSchema={loginSchema}
        onSubmit={(values) => {
          handleSubmit(values);
        }}
      >
        {() => (
          <div className="flex h-auto w-full flex-col items-center justify-center md:w-[62%] md:justify-start md:px-[4rem] md:py-[0.1rem]">
            <div className="flex h-full w-full shrink-0 flex-col items-center gap-[1.5rem] rounded-[1.5rem] bg-white px-[1rem] py-[1.5rem] md:h-auto md:gap-[0.5rem] md:px-[3rem] md:py-[1rem]">
              <AuthTitle
                title="Welcome back"
                subTitle="Please enter your details to log in"
              />

              {responseDetails.status.length > 0 && (
                <Toast
                  status={responseDetails.status}
                  message={responseDetails.message}
                />
              )}

              <Form className="flex h-auto w-full flex-col gap-[0.5rem]">
                <div className="flex h-auto w-full flex-col items-end gap-[1rem] self-stretch">
                  <TextInput
                    label="Email Address"
                    name="email_or_phone"
                    type="email"
                    placeholder="Please enter your email address"
                  />

                  <TextInput
                    label="Password"
                    name="password"
                    type={showpassword ? "text" : "password"}
                    placeholder="Enter your password"
                    icon={
                      showpassword ? (
                        <Eye className="opacity-30" />
                      ) : (
                        <EyeOff className="opacity-30" />
                      )
                    }
                    toggleShowpassword={() => setShowpassword(!showpassword)}
                  />
                </div>
                <div className="flex h-auto w-full flex-row items-center justify-end">
                  {/* <div className="flex w-1/2 cursor-pointer flex-row items-center justify-start gap-[0.5rem]"> */}
                  {/* <input
                      className="h-[1rem] w-[1rem] rounded-[0.25rem] border border-[#D0D5DD] bg-[#fff]"
                      type="checkbox"
                    /> */}
                  {/* <label
                      htmlFor=""
                      className="text-[0.75rem] font-normal leading-[1.25rem] text-neutral-40"
                    >
                      Remember for 30 days
                    </label> */}
                  {/* </div> */}

                  <div className="flex h-auto w-1/2 flex-row justify-end">
                    <p
                      onClick={() => navigate("/forgotpassword")}
                      className="cursor-pointer text-[0.875rem] font-normal leading-[1.25rem] text-accent-60"
                    >
                      Forgot password?
                    </p>
                  </div>
                </div>

                <div className="w-full py-[1.5rem]">
                  <Button
                    className="flex w-full flex-row items-center justify-center px-[1.5rem] py-[0.75rem]"
                    type="submit"
                  >
                    {isLoading ? "Please wait..." : "Login"}
                  </Button>
                </div>
              </Form>
              <div className="flex h-auto w-full flex-col gap-[2rem]">
                <Divider label="Or Login with" />
                <div className="flex h-auto w-full flex-row items-center justify-between gap-[1rem]">
                  {/* <Button className="flex w-full flex-row gap-[0.5rem] border border-[#21222D] bg-white px-[1.5rem] py-[0.81rem] text-Medium-Title-Medium text-primary-10">
                    <img src={facebook} alt="facebook" /> Facebook
                  </Button> */}
                  {/* <FacebookLoginButton /> */}
                  <FacebookLogin />
                  <GoogleLogin />
                </div>
              </div>

              <p className="py-[1rem] text-Regular-Body-Medium text-[#757575]">
                {"Don't have an account?"}
                <span
                  onClick={() => navigate("/signup")}
                  className="cursor-pointer pl-1 text-center text-primary-40 underline"
                >
                  Sign Up
                </span>
              </p>
            </div>
          </div>
        )}
      </Formik>
    </div>
  );
}
