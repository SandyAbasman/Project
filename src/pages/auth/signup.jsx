/* eslint-disable react/prop-types */
// Disable ESLint prop-types validation for this file

import { useCreateUserMutation } from "../../redux/authSlice"; // Import mutation hook for user creation
import { Formik, Form } from "formik"; // Import form handling components
import * as Yup from "yup"; // Import validation library
import { TextInput } from "../../components/InputField"; // Import custom input component
import { EyeOff, Eye } from "lucide-react"; // Import icons for password visibility
import arrowLeftIcon from "../../assets/arrowLeftIcon.svg"; // Import back arrow icon
import Button from "../../components/Button"; // Import custom button component
import DefaultButton from "../../components/DefaultButton"; // Import secondary button component
import { ArrowRight } from "lucide-react"; // Import right arrow icon
import AuthTitle from "./authTitle"; // Import authentication title component
import Divider from "./Divider"; // Import divider component
import { useState } from "react"; // Import React state hook
import { useNavigate } from "react-router"; // Import navigation hook
import GoogleLogin from "../../components/GoogleLogin"; // Import Google login component
import Toast from "../../components/Toast"; // Import toast notification component
import FacebookLogin from "../../components/FacebookLoginButton";
// import FacebookLoginButton from "../../components/FacebookLoginButton";
// import FacebookLoginButton from "../../components/FacebookLoginButton";

// Stepper component to show progress in multi-step form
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

// Define validation schema using Yup
const signupSchema = Yup.object().shape({
  // Email validation rules
  email: Yup.string()
    .email()
    .required("Email is required")
    .lowercase()
    .trim()
    .label("Email"),
  // Name validation rules
  name: Yup.string().required().trim().label("Full name"),
  // Phone validation rules
  // In Yup validation schema
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^0\d{10}$/, "Phone number must start with 0 and be 11 digits")
    .label("Phone Number"),
  //  phone: Yup.string()
  // .required("Phone number is required")
  // .matches(/^0\d{10}$/, "Phone number must start with 0 and be 11 digits")
  // .label("Phone Number"),
  // Password validation rules
  password: Yup.string()
    .required("Password is required")
    .trim()
    .label("Password")
    .min(8, "Password must be up to 8 characters"),
  // Role validation rules
  user_class: Yup.string().required().trim().label("select role"),
  // Skill category validation rules
  employee_skill_category: Yup.string().required().trim().label("select skill"),
  // Job validation rules
  job: Yup.string().required().trim().label("select job"),
});

// Main Signup component
export default function Signup() {
  // Initialize mutation hook for user creation
  const [signUp, { isLoading }] = useCreateUserMutation();
  // State for handling response messages
  const [responseDetails, setResponseDetails] = useState({
    status: "",
    message: "",
  });
  const navigate = useNavigate();

  // Handle form submission
  // const handleSubmit = async (values) => {
  //   // Convert phone to string
  //   const updatedValues = { ...values, phone: String(values.phone) };
  //   try {
  //     // Call signup mutation
  //     const response = await signUp(updatedValues).unwrap();
  //     // Navigate based on email verification status
  //     console.log(response);
  //     if (!response.email_verified) {
  //       navigate("/verifyemail ", { state: { email: updatedValues.email } });
  //     } else {
  //       navigate("/login");
  //     }
  //     // console.log(response);
  //   } catch (error) {
  //     // Handle error response
  //     setResponseDetails({ status: "error", message: error.detail });
  //     // console.log(error);
  //   }
  // };

  const handleSubmit = async (values) => {
    const updatedValues = { ...values, phone: String(values.phone) };
    try {
      const response = await signUp(updatedValues).unwrap();
      console.log(response);
      // Navigation logic based on user type and skill category
      if (
        updatedValues.user_class === "employee" &&
        updatedValues.employee_skill_category === "unskilled"
      ) {
        navigate("/verifyphone", { state: { phone: updatedValues.phone } });
      } else {
        navigate("/verifyemail", { state: { email: updatedValues.email } });
      }
    } catch (error) {
      setResponseDetails({ status: "error", message: error.detail });
    }
  };

  // Left side of signup form component
  const LeftSignUp = () => {
    // State for managing form steps
    const [currentStep, setCurrentStep] = useState(1);
    // State for password visibility
    const [showpassword, setShowpassword] = useState(false);
    const navigate = useNavigate();

    const totalSteps = 2;

    // Handle next step button click
    const handleClick = () => {
      setCurrentStep((prevStep) => prevStep + 1);
    };

    return (
      // Formik form wrapper with initial values and validation
      <Formik
        initialValues={{
          name: "",
          email: "",
          user_class: "",
          password: "",
          phone: "",
          employee_skill_category: "",
          job: "",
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
          console.log(values);
          handleSubmit(values);
        }}
      >
        {({ values }) => (
          // Form container
          <div className="h-auto w-full flex-row items-center justify-center lg:w-[45%]">
            <div className="flex h-auto w-full shrink-0 flex-col items-center gap-[0.1rem] rounded-[1.5rem] bg-white px-[1rem] py-[1.2rem] lg:w-full lg:px-[3rem] lg:py-[0.025rem]">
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
              <Form className="flex h-auto w-full flex-col gap-[0.2rem]">
                {/* Conditional rendering based on current step */}
                {currentStep === 1 ? (
                  // Step 1: Personal information
                  <div className="flex h-auto w-full flex-col items-end gap-[1rem] self-stretch">
                    {/* Input fields for step 1 */}
                    <TextInput
                      label="Full Name"
                      name="name"
                      type="text"
                      placeholder="Please enter your full name"
                    />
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
                  </div>
                ) : (
                  // Step 2: Role and skill information
                  <div className="flex h-auto w-full flex-col items-end gap-[1rem] self-stretch">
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
                        // className="flex w-full items-center gap-[1rem] self-stretch rounded-[0.25rem] border-[0.5px] border-r-8 border-white bg-white px-[1rem] py-[0.81rem] text-neutral-60/70 outline-none outline-[0.5px] outline-neutral-80 placeholder:text-[0.875rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-60/70"
                      >
                        <option>Please select</option>
                        <option value="skilled">Skilled</option>
                      </TextInput>
                    )}

                    {/* Job selection */}
                    <TextInput
                      // className="flex w-full items-center gap-[1rem] self-stretch rounded-[0.25rem] border-[0.5px] border-r-8 border-white bg-white px-[1rem] py-[0.81rem] text-neutral-60/70 outline-none outline-[0.5px] outline-neutral-80 placeholder:text-[0.875rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-60/70"
                      label="Select Job"
                      name="job"
                      as="select"
                    >
                      <option>Please select</option>
                      <option value="site-engineer">Site Engineer</option>
                      <option value="architect">Architect</option>
                      <option value="civil-engineer">Civil Engineer</option>
                    </TextInput>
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
                        values.password.length < 8 ||
                        values.name === "" ||
                        values.phone.length < 10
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
                  <div className="flex h-auto w-full flex-row items-center justify-between gap-[1rem]">
                    {/* <FacebookLoginButton /> */}
                    <FacebookLogin />
                    <GoogleLogin />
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
    );
  };

  // Main component render
  return (
    <div className="flex h-auto w-full flex-row items-center justify-center bg-[#F3F3F3] lg:w-screen lg:items-start lg:overflow-x-hidden lg:py-[1rem]">
      <LeftSignUp />
    </div>
  );
}
