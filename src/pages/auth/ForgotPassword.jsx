import Button from "../../components/Button";
import DefaultButton from "../../components/DefaultButton";
import arrowLeftIcon from "../../assets/arrowLeftIcon.svg";
import AuthTitle from "./AuthTitle";
import { useNavigate } from "react-router";
import { useForgotPasswordMutation } from "../../redux/authSlice";
import { TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { getApiErrorToastMessage } from "../../utils/authApiToast";

const ForgotpasswordSchema = Yup.object().shape({
  identifier: Yup.string()
    .email("Invalid email format")
    .required("Email is required")
    .lowercase()
    .trim()
    .label("Email"),
});

function ForgotPassword() {
  const navigate = useNavigate();
  const [forgetpassword] = useForgotPasswordMutation();

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await forgetpassword(values).unwrap();
      navigate("/checkemail", { state: { email: values.identifier } });
    } catch (error) {
      console.log("Error:", error);
      toast.error(getApiErrorToastMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{ identifier: "" }}
      validationSchema={ForgotpasswordSchema}
      validateOnChange={false}
      validateOnBlur={false}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <div className="flex h-screen w-full flex-row items-center justify-center bg-[#f3f3f3]">
          <div className="flex h-auto w-full flex-col items-center justify-center px-[1rem] lg:w-1/2 lg:p-6">
            <div className="h-auto w-full rounded-3xl bg-white lg:w-[29.5625rem] lg:p-[1.5rem]">
              <div className="flex flex-col justify-center gap-[2rem] rounded-3xl bg-white px-[1rem] py-[1.5rem] align-middle lg:gap-1">
                <AuthTitle
                  title="Forgot Password?"
                  subTitle="Enter your email address and we’ll send you a link to reset your password."
                />
                <Form className="flex h-auto w-full flex-col items-center justify-start gap-[2rem] lg:py-[2rem]">
                  <TextInput
                    label="Email"
                    name="identifier"
                    type="email"
                    placeholder="Please enter your email address"
                  />
                  <div className="flex h-auto w-full flex-col items-center justify-center bg-white">
                    <Button
                      type="submit"
                      className="h-auto w-full py-[0.81rem]"
                      disabled={isSubmitting}
                    >
                      Send Reset Link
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
          {/* Uncomment below if you want to display a right-side image */}
          {/* <div className="h-auto w-1/2">
            <img className="h-full w-full" src={background} alt="background" />
          </div> */}
        </div>
      )}
    </Formik>
  );
}

export default ForgotPassword;
