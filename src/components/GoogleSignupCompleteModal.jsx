import { Formik, Form } from "formik";
import * as Yup from "yup";
import { EyeOff, Eye, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { getApiErrorToastMessage } from "../utils/authApiToast";
import { TextInput } from "./InputField";
import Button from "./Button";
import {
  useFacebookLoginMutation,
  useGoogleLoginMutation,
} from "../redux/authSlice";
import RoleTypeahead from "../pages/employer/BulkLaborRequestsCreate/RoleTypeahead";
import { JOB_ROLE_SUGGESTIONS } from "../pages/employer/BulkLaborRequestsCreate/constants";
import TermsAcceptanceField from "./TermsAcceptanceField";

const modalSchema = Yup.object().shape({
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^0\d{10}$/, "Phone number must start with 0 and be 11 digits")
    .label("Phone Number"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters long")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .required("Password is required")
    .label("password"),
  user_class: Yup.string().required().trim().label("select role"),
  employee_skill_category: Yup.string()
    .required()
    .trim()
    .label("select skill"),
  job: Yup.string().required().trim().label("select job"),
  agree_terms: Yup.boolean().oneOf(
    [true],
    "You must accept the Terms and Conditions",
  ),
});

/**
 * Collects signup fields not provided by Google/Facebook OAuth, then completes registration via google-basic or facebook.
 */
export default function GoogleSignupCompleteModal({
  open,
  onClose,
  accessToken,
  googleEmail = "",
  googleName = "",
  /** @type {"google" | "facebook"} */
  oauthProvider = "google",
}) {
  const navigate = useNavigate();
  const [googleLogin, { isLoading: googleLoading }] = useGoogleLoginMutation();
  const [facebookLogin, { isLoading: facebookLoading }] =
    useFacebookLoginMutation();
  const isLoading = oauthProvider === "facebook" ? facebookLoading : googleLoading;
  const [showPassword, setShowPassword] = useState(false);

  if (!open || !accessToken) return null;

  const handleSubmit = async (values) => {
    const payload = {
      token: accessToken,
      phone: String(values.phone),
      password: values.password,
      user_class: values.user_class,
      employee_skill_category: values.employee_skill_category,
      job: values.job,
    };
    try {
      const response =
        oauthProvider === "facebook"
          ? await facebookLogin(payload).unwrap()
          : await googleLogin(payload).unwrap();

      onClose();

      const phone = String(values.phone);
      const emailForVerify =
        googleEmail ||
        response?.user?.email ||
        response?.user?.username ||
        "";

      if (
        values.user_class === "employee" &&
        values.employee_skill_category === "unskilled"
      ) {
        navigate("/verifyphone", { state: { phone } });
        return;
      }

      if (!emailForVerify) {
        toast.error(
          "We could not determine your email for verification. Please try again or sign up with email.",
        );
        return;
      }

      navigate("/verifyemail", { state: { email: emailForVerify } });
    } catch (error) {
      toast.error(
        getApiErrorToastMessage(
          error,
          "Could not complete signup. Please try again.",
        ),
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex min-h-0 justify-center bg-black/40 max-sm:items-end sm:items-center sm:overflow-y-auto sm:p-4 sm:py-8"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="relative flex min-h-0 w-full min-w-0 max-w-4xl flex-col rounded-t-2xl bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] pt-5 shadow-lg max-sm:max-h-[92dvh] max-sm:overflow-y-auto max-sm:overscroll-contain sm:mx-auto sm:rounded-2xl sm:p-6 sm:pb-6 md:p-8 md:pb-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="google-signup-complete-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-2 top-[max(0.5rem,env(safe-area-inset-top,0px))] flex min-h-11 min-w-11 items-center justify-center rounded-full p-2 text-neutral-50 touch-manipulation hover:bg-neutral-95 hover:text-neutral-20 sm:right-4 sm:top-4 sm:min-h-0 sm:min-w-0 sm:p-1"
          aria-label="Close"
        >
          <X className="h-5 w-5 shrink-0 sm:h-5 sm:w-5" />
        </button>

        <h2
          id="google-signup-complete-title"
          className="pr-12 text-pretty text-Semi-bold-Headline-Small text-primary-10 max-sm:text-[1.125rem] max-sm:leading-snug sm:pr-10"
        >
          Complete your account
        </h2>
        <p className="mt-1.5 text-pretty text-Regular-Body-Medium text-neutral-40 max-sm:text-Regular-Body-Small max-sm:leading-relaxed">
          {oauthProvider === "facebook"
            ? "We pulled your details from Facebook. Add the rest to finish signing up."
            : "We pulled your details from Google. Add the rest to finish signing up."}
        </p>

        {(googleName || googleEmail) && (
          <div className="mt-3 flex flex-col gap-2 rounded-lg border border-neutral-90 bg-neutral-95 px-3 py-2.5 text-Regular-Body-Small text-neutral-30 max-sm:gap-1.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-6 sm:gap-y-0 sm:px-4 sm:py-2">
            {googleName ? (
              <p className="min-w-0 break-words">
                <span className="text-neutral-50">Name: </span>
                {googleName}
              </p>
            ) : null}
            {googleEmail ? (
              <p className="min-w-0 break-all sm:break-words sm:max-w-[min(100%,28rem)]">
                <span className="text-neutral-50">Email: </span>
                {googleEmail}
              </p>
            ) : null}
          </div>
        )}

        <Formik
          initialValues={{
            phone: "",
            password: "",
            user_class: "",
            employee_skill_category: "",
            job: "",
            agree_terms: false,
          }}
          validationSchema={modalSchema}
          onSubmit={handleSubmit}
        >
          {({ values }) => (
            <Form className="mt-4 grid min-w-0 grid-cols-1 gap-4 max-sm:gap-3.5 md:mt-5 md:grid-cols-2 md:gap-x-8 md:gap-y-3">
              <TextInput
                label="Phone Number"
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={11}
                placeholder="0800 000 0000"
                onInput={(e) => {
                  e.target.value = e.target.value
                    .replace(/[^0-9]/g, "")
                    .slice(0, 11);
                  if (
                    e.target.value.length === 1 &&
                    e.target.value !== "0"
                  ) {
                    e.target.value = "";
                  }
                }}
              />
              <TextInput
                label="Password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create your password"
                icon={
                  showPassword ? (
                    <Eye className="opacity-30" />
                  ) : (
                    <EyeOff className="opacity-30" />
                  )
                }
                toggleShowpassword={() => setShowPassword(!showPassword)}
              />

              <TextInput label="Select Role" name="user_class" as="select">
                <option value="">Please select</option>
                <option value="employer">Employer</option>
                <option value="employee">Employee</option>
              </TextInput>

              {values.user_class === "employee" ? (
                <TextInput
                  label="Skill Category"
                  name="employee_skill_category"
                  as="select"
                >
                  <option value="">Please select</option>
                  <option value="skilled">Skilled</option>
                  <option value="unskilled">Unskilled</option>
                </TextInput>
              ) : values.user_class === "employer" ? (
                <TextInput
                  label="Skill Category"
                  name="employee_skill_category"
                  as="select"
                >
                  <option value="">Please select</option>
                  <option value="skilled">Skilled</option>
                </TextInput>
              ) : (
                <TextInput
                  label="Skill Category"
                  name="employee_skill_category"
                  as="select"
                  disabled
                >
                  <option value="">Select a role first</option>
                </TextInput>
              )}

              <div className="min-w-0 md:col-span-2">
                <RoleTypeahead
                  label="Select Job"
                  name="job"
                  suggestions={JOB_ROLE_SUGGESTIONS}
                  placeholder="What is this job called? Start typing..."
                />
              </div>

              <TermsAcceptanceField className="md:col-span-2" />

              <div className="mt-2 flex flex-col gap-3 max-sm:pt-1 md:col-span-2 md:mt-0 md:flex-row md:justify-end md:gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full min-h-11 touch-manipulation sm:min-h-0 sm:w-auto"
                  onClick={onClose}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="w-full min-h-11 touch-manipulation sm:min-h-0 sm:w-auto"
                  disabled={isLoading || !values.agree_terms}
                >
                  {isLoading ? "Please wait..." : "Create account"}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
