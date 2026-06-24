import { useCreateUserMutation } from "../../redux/authSlice"; // Import mutation hook for user creation
import { Formik, Form } from "formik"; // Import form handling components
import * as Yup from "yup"; // Import validation library
import { TextInput } from "../../components/InputField"; // Import custom input component
import { EyeOff, Eye, Check } from "lucide-react"; // Import icons for password visibility
import arrowLeftIcon from "../../assets/arrowLeftIcon.svg"; // Import back arrow icon
import Button from "../../components/Button"; // Import custom button component
import DefaultButton from "../../components/DefaultButton"; // Import secondary button component
import { ArrowRight } from "lucide-react"; // Import right arrow icon
import AuthTitle from "./AuthTitle"; // Import authentication title component
import Divider from "./Divider"; // Import divider component
import { useState } from "react"; // Import React state hook
import { useNavigate } from "react-router"; // Import navigation hook
import GoogleLogin from "../../components/GoogleLogin"; // Import Google login component
import GoogleSignupCompleteModal from "../../components/GoogleSignupCompleteModal";
import Toast from "../../components/Toast"; // Import toast notification component
import FacebookLogin from "../../components/FacebookLoginButton";
import { toast } from "react-toastify";
import { getApiErrorToastMessage } from "../../utils/authApiToast";
import RoleTypeahead from "../employer/BulkLaborRequestsCreate/RoleTypeahead";
import { JOB_ROLE_SUGGESTIONS } from "../employer/BulkLaborRequestsCreate/constants";
import TermsAcceptanceField from "../../components/TermsAcceptanceField";

/** Matches Yup `phone` in `signupSchema` (11 digits, leading 0). */
function isSignupPhoneValid(phone) {
  return /^0\d{10}$/.test(String(phone ?? ""));
}

const PASSWORD_REQUIREMENTS = [
  {
    id: "length",
    label: "At least 8 characters",
    met: (p) => (p ?? "").length >= 8,
  },
  {
    id: "uppercase",
    label: "One uppercase letter",
    met: (p) => /[A-Z]/.test(p ?? ""),
  },
  {
    id: "number",
    label: "One number",
    met: (p) => /[0-9]/.test(p ?? ""),
  },
];

function PasswordRequirementChips({ password }) {
  const value = password ?? "";
  return (
    <ul
      className="mt-2 flex w-full flex-wrap gap-2"
      aria-label="Password requirements"
    >
      {PASSWORD_REQUIREMENTS.map((req) => {
        const satisfied = req.met(value);
        return (
          <li key={req.id}>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-Regular-Body-Small transition-colors ${
                satisfied
                  ? "border-success-70 bg-success-90 text-success-30"
                  : "border-neutral-80 bg-neutral-95 text-neutral-50"
              }`}
            >
              {satisfied ? (
                <Check
                  className="h-3.5 w-3.5 shrink-0 text-success-40"
                  strokeWidth={2.5}
                  aria-hidden
                />
              ) : null}
              {req.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function Signup() {



  const [currentStep, setCurrentStep] = useState(1);

  const [showpassword, setShowpassword] = useState(false);
  const navigate = useNavigate();

  const totalSteps = 2;

  const [signUp, { isLoading }] = useCreateUserMutation();

  const [responseDetails, setResponseDetails] = useState({
    status: "",
    message: "",
  });

  const [googleSignupModalOpen, setGoogleSignupModalOpen] = useState(false);
  const [googleAccessToken, setGoogleAccessToken] = useState(null);
  const [googleProfile, setGoogleProfile] = useState(null);
  /** Which OAuth flow opened the completion modal (`GoogleSignupCompleteModal`). */
  const [signupOauthProvider, setSignupOauthProvider] = useState("google");

  const handleSignupGoogleSuccess = async (accessToken) => {
    try {
      const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!res.ok) throw new Error("Failed userinfo");
      const data = await res.json();
      setGoogleProfile({
        email: data.email ?? "",
        name: data.name ?? "",
      });
    } catch {
      setGoogleProfile({ email: "", name: "" });
    }
    setSignupOauthProvider("google");
    setGoogleAccessToken(accessToken);
    setGoogleSignupModalOpen(true);
  };

  const handleSignupFacebookSuccess = async (accessToken) => {
    try {
      const res = await fetch(
        `https://graph.facebook.com/me?fields=name,email&access_token=${encodeURIComponent(accessToken)}`,
      );
      if (!res.ok) throw new Error("Failed userinfo");
      const data = await res.json();
      setGoogleProfile({
        email: data.email ?? "",
        name: data.name ?? "",
      });
    } catch {
      setGoogleProfile({ email: "", name: "" });
    }
    setSignupOauthProvider("facebook");
    setGoogleAccessToken(accessToken);
    setGoogleSignupModalOpen(true);
  };

  const closeGoogleSignupModal = () => {
    setGoogleSignupModalOpen(false);
    setGoogleAccessToken(null);
    setGoogleProfile(null);
    setSignupOauthProvider("google");
  };

  const signupSchema = Yup.object().shape({
    email: Yup.string()
      .email()
      .required("Email is required")
      .lowercase()
      .trim()
      .label("Email"),

    name: Yup.string().required().trim().label("First name"),
    last_name: Yup.string().required().trim().label("Last name"),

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

  const Stepper = ({ currentStep, totalSteps }) => {
    return (
      <div className="mt-2 flex justify-between gap-x-8">
        {/* Create array of steps and map through them */}
        {[...Array(totalSteps)].map((_, index) => (
          <div key={index} className="relative">
            {/* Step circle with dynamic styling based on current step */}
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full ${
                index < currentStep ? "bg-primary-40 text-white" : "bg-gray-300"
              }`}
            >
              {index + 1}
            </div>
            {/* Connector line between steps */}
            {index < totalSteps - 1 && (
              <div
                className={`absolute left-8 top-[0.9rem] h-1 w-full ${
                  index < currentStep - 1 ? "bg-primary-40" : "bg-gray-300"
                }`}
              ></div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const handleSubmit = async (values) => {
    const payload = {
      name: values.name.trim(),
      last_name: values.last_name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: String(values.phone),
      password: values.password,
      user_class: values.user_class,
      employee_skill_category: values.employee_skill_category,
      job: values.job,
    };
    try {
      await signUp(payload).unwrap();
      // Navigation logic based on user type and skill category
      if (
        payload.user_class === "employee" &&
        payload.employee_skill_category === "unskilled"
      ) {
        navigate("/verifyphone", { state: { phone: payload.phone } });
      } else {
        navigate("/verifyemail", { state: { email: payload.email } });
      }
    } catch (error) {
      const msg = getApiErrorToastMessage(
        error,
        "Failed to create account. Please try again.",
      );
      setResponseDetails({ status: "error", message: msg });
      toast.error(msg);
    }
  };

  // Handle next step button click
  const handleClick = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  return (
    <div className="flex min-h-dvh w-full flex-row items-center justify-center bg-[#F3F3F3] md:items-start md:py-[0.5rem]">
      {/* // Formik form wrapper with initial values and validation */}
      <Formik
        initialValues={{
          name: "",
          last_name: "",
          email: "",
          user_class: "",
          password: "",
          phone: "",
          employee_skill_category: "",
          job: "",
          agree_terms: false,
        }}
        // Add this to Formik's validate function if needed
        validate={(values) => {
          const errors = {};
          if (values.phone && !/^0\d{10}$/.test(values.phone)) {
            errors.phone = "Invalid phone number format";
          }
          return errors;
        }}
        validationSchema={signupSchema}
        onSubmit={(values) => {
          handleSubmit(values);
        }}
      >
        {({ values }) => (
          // Form container
          <div className="h-auto w-full flex-row items-center justify-center md:w-[58%]">
            <div className="flex h-auto w-full shrink-0 flex-col items-center gap-[0.1rem] rounded-[1.5rem] bg-white px-[1rem] py-[0.4rem] md:w-full md:px-[3rem]">
              {/* Form title */}
              <AuthTitle
                title="Create Account"
                subTitle="Please create your account to get started"
              />

              {/* Show toast message if there's a response */}
              {responseDetails.status.length > 0 && (
                <Toast
                  status={responseDetails.status}
                  message={responseDetails.message}
                />
              )}

              {/* Progress stepper */}
              <Stepper currentStep={currentStep} totalSteps={totalSteps} />

              {/* Form element */}
              <Form className="flex h-auto w-full flex-col gap-[0.1rem]">
                {/* Conditional rendering based on current step */}
                {currentStep === 1 ? (
                  // Step 1: Personal information
                  <div className="flex h-auto w-full flex-col items-end gap-[0.5rem] self-stretch">
                    {/* Input fields for step 1 */}
                    <div className="grid w-full grid-cols-1 gap-[0.5rem] sm:grid-cols-2 sm:gap-3">
                      <TextInput
                        label="First name"
                        name="name"
                        type="text"
                        placeholder="First name"
                      />
                      <TextInput
                        label="Last name"
                        name="last_name"
                        type="text"
                        placeholder="Last name"
                      />
                    </div>
                    <TextInput
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="Please enter your email address"
                    />
                    <TextInput
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={11}
                      placeholder="0800 000 0000"
                      trailingIcon={
                        isSignupPhoneValid(values.phone) ? (
                          <Check
                            className="h-5 w-5 text-success-40"
                            strokeWidth={2.5}
                            aria-hidden
                          />
                        ) : null
                      }
                      onInput={(e) => {
                        // Enforce numeric input and max length
                        e.target.value = e.target.value
                          .replace(/[^0-9]/g, "")
                          .slice(0, 11);

                        // Ensure starts with 0 after first input
                        if (
                          e.target.value.length === 1 &&
                          e.target.value !== "0"
                        ) {
                          e.target.value = "";
                        }
                      }}
                    />
                    {/* <TextInput
                      label="Phone Number"
                      name="phone"
                      type="number"
                      placeholder="+(234) 800 00 0000"
                    /> */}
                    <TextInput
                      label="Password"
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
                    <PasswordRequirementChips password={values.password} />
                  </div>
                ) : (
                  // Step 2: Role and skill information
                  <div className="flex h-auto w-full flex-col items-end gap-[0.5rem] self-stretch">
                    {/* Role selection */}
                    <TextInput
                      label="Select Role"
                      name="user_class"
                      as="select"
                      // className="flex w-full items-center gap-[1rem] self-stretch rounded-[0.25rem] border-[0.5px] border-r-8 border-white bg-white px-[1rem] py-[0.81rem] text-neutral-60/70 outline-none outline-[0.5px] outline-neutral-80 placeholder:text-[0.875rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-60/70"
                    >
                      <option>Please select</option>
                      <option value="employer">Employer</option>
                      <option value="employee">Employee</option>
                    </TextInput>

                    {/* Conditional skill category selection based on role */}
                    {values.user_class === "employee" ? (
                      <TextInput
                        label="Skill Category"
                        name="employee_skill_category"
                        as="select"
                        // className="flex w-full items-center gap-[1rem] self-stretch rounded-[0.25rem] border-[0.5px] border-r-8 border-white bg-white px-[1rem] py-[0.81rem] text-neutral-60/70 outline-none outline-[0.5px] outline-neutral-80 placeholder:text-[0.875rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-60/70"
                      >
                        <option>Please select</option>
                        <option value="skilled">Skilled</option>
                        <option value="unskilled">Unskilled</option>
                      </TextInput>
                    ) : (
                      <TextInput
                        label="Skill Category"
                        name="employee_skill_category"
                        as="select"
                      >
                        <option>Please select</option>
                        <option value="skilled">Skilled</option>
                      </TextInput>
                    )}

                    {/* Job selection (typeahead like employer bulk labour form) */}
                    <RoleTypeahead
                      label="Select Job"
                      name="job"
                      suggestions={JOB_ROLE_SUGGESTIONS}
                      placeholder="What is this job called? Start typing..."
                    />

                    <TermsAcceptanceField />
                  </div>
                )}

                {/* Button section */}
                <div className="w-full py-[1.0rem]">
                  {currentStep === 1 ? (
                    // Next button for step 1
                    <Button
                      onClick={() => handleClick(values)}
                      type="button"
                      className="flex w-full flex-row items-center justify-center px-[1.5rem] py-[0.7rem] disabled:opacity-10"
                      disabled={
                        values.email === "" ||
                        values.name.trim() === "" ||
                        values.last_name.trim() === "" ||
                        values.phone.length < 10 ||
                        !PASSWORD_REQUIREMENTS.every((req) =>
                          req.met(values.password),
                        )
                      }
                    >
                      Next <ArrowRight className="h-[1.25rem] w-[1.25rem]" />
                    </Button>
                  ) : (
                    // Submit and back buttons for step 2
                    <>
                      <Button
                        className="flex w-full flex-row items-center justify-center px-[1.5rem] py-[0.55rem] disabled:opacity-10"
                        type="submit"
                        disabled={isLoading || !values.agree_terms}
                      >
                        {isLoading ? "Please wait..." : "Create Account"}
                      </Button>

                      <DefaultButton
                        onClick={() => setCurrentStep(1)}
                        type="button"
                        className="mb-2 flex w-full flex-row items-center justify-center px-[1.5rem] py-[0.25rem] underline"
                      >
                        <img src={arrowLeftIcon} alt="arrow-left-icon" />
                        Back
                      </DefaultButton>
                    </>
                  )}
                </div>

                {/* Social login section */}
                <div className="flex h-auto w-full flex-col gap-[1.5rem]">
                  <Divider label="Or Register With" />
                  <div className="flex h-auto w-full flex-col items-center justify-between gap-[1rem] md:flex-row">
                    {/* <FacebookLoginButton /> */}
                    <FacebookLogin
                      variant="signup"
                      onSignupFacebookSuccess={handleSignupFacebookSuccess}
                    />
                    <GoogleLogin
                      variant="signup"
                      onSignupGoogleSuccess={handleSignupGoogleSuccess}
                    />
                  </div>
                </div>
              </Form>
              {/* Login link */}
              <p className="py-[1.00rem] text-Regular-Body-Medium text-[#757575]">
                Already have an account?
                <span
                  onClick={() => navigate("/login")}
                  className="cursor-pointer pl-1 text-center text-primary-40 underline"
                >
                  Login
                </span>
              </p>
            </div>
          </div>
        )}
      </Formik>

      <GoogleSignupCompleteModal
        open={googleSignupModalOpen}
        onClose={closeGoogleSignupModal}
        accessToken={googleAccessToken}
        googleEmail={googleProfile?.email ?? ""}
        googleName={googleProfile?.name ?? ""}
        oauthProvider={signupOauthProvider}
      />
    </div>
  );
}


  // todo 
  // fix search role category 
  // fix select job (add search functionality)
  

