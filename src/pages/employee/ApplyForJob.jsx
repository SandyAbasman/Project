/* eslint-disable react/prop-types */
import { File, SendHorizonal, X } from "lucide-react";
import { TextArea, TextInput } from "../../components/InputField";
import Button from "../../components/Button";
import { Form, Formik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { useSubmitEmployeeJobApplicationMutation } from "../../redux/employeeSlice";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const validationSchema = Yup.object().shape({
  motivation: Yup.string()
    .required("Motivation letter is required")
    .max(1000, "Maximum 1000 characters"),
  location: Yup.string().required("Location is required"),
  relocate: Yup.string().required("Relocation willingness is required"),
});

const ApplyForJob = ({ setIsApplyForJob, jobData }) => {
  const [isSuccess, setIsSuccess] = useState(false);

  const navigate = useNavigate();

  const [submitApplication] = useSubmitEmployeeJobApplicationMutation();

  const handleSubmit = async (values) => {
    try {
      const payload = {
        job_id: jobData.id,
        status: "pending",
        cover_letter: values.motivation,
        can_relocate: values.relocate,
        location: values.location,
      };

      const response = await submitApplication(payload).unwrap();
      console.log(response);
      toast.success(
        `You have successfully applied for the ${jobData.title} role`,
      );
      setIsSuccess(true);
      setTimeout(() => {
        navigate(`/employee/dashboard`);
      }, 5000);
    } catch (error) {
      console.error("Submission error:", error);
      toast.error(
        "Application was not successful. Please reload the page and try again",
      );
    }
  };

  console.log(jobData);

  return (
    <div className="flex h-auto w-full flex-col gap-4 md:gap-6 md:p-6">
      {!isSuccess ? (
        <div className="w-full">
          <div
            className={`flex w-full flex-col gap-3 border-b pb-4 md:flex-row md:items-start md:gap-4 ${jobData?.user?.company_name ? "md:justify-between" : "md:justify-end"}`}
          >
            <button
              type="button"
              onClick={() => setIsApplyForJob(false)}
              className="order-1 flex shrink-0 justify-end self-stretch rounded-md p-0 text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-40 focus:ring-offset-2 md:order-2 md:self-auto"
              aria-label="Close application form"
            >
              <X className="h-8 w-8" aria-hidden />
            </button>
            {jobData?.user?.company_name && (
              <h2 className="order-2 min-w-0 w-full text-Semi-bold-Title-Large md:order-1 md:flex-1 md:text-Semi-bold-Headline-Medium">
                {jobData.title} at {jobData?.user?.company_name}
              </h2>
            )}
          </div>

          {/* Application Form */}
          <div className="mt-4 w-full rounded-lg bg-white p-[1rem] shadow-md">
            <Formik
              initialValues={{
                motivation: "",
                location: "",
                relocate: "",
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, errors, touched }) => (
                <Form className="flex flex-col gap-4">
                  <div className="space-y-4">
                    <p className="mb-8 rounded-lg bg-secondary-90 p-4 text-Regular-Title-Small text-secondary-20 md:text-Regular-Title-Medium">
                      {jobData.description}
                    </p>

                    <TextArea
                      label="Why are you the best fit for this role?*"
                      name="motivation"
                      className="min-h-[200px] w-full"
                      error={touched.motivation && errors.motivation}
                    />

                    <div className="flex flex-col gap-4 md:flex-row md:gap-6">
                      <TextInput
                        label="Location*"
                        name="location"
                        as="select"
                        className="w-full py-[0.5rem]"
                        error={touched.location && errors.location}
                      >
                        <option value="">Select Location</option>
                        {/* List of Nigerian states */}
                        {[
                          "abia",
                          "adamawa",
                          "akwa_ibom",
                          "anambra",
                          "bauchi",
                          "bayelsa",
                          "benue",
                          "borno",
                          "cross_river",
                          "delta",
                          "ebonyi",
                          "edo",
                          "ekiti",
                          "enugu",
                          "gombe",
                          "imo",
                          "jigawa",
                          "kaduna",
                          "kano",
                          "katsina",
                          "kebbi",
                          "kogi",
                          "kwara",
                          "lagos",
                          "nasarawa",
                          "niger",
                          "ogun",
                          "ondo",
                          "osun",
                          "oyo",
                          "plateau",
                          "rivers",
                          "sokoto",
                          "taraba",
                          "yobe",
                          "zamfara",
                        ].map((state) => (
                          <option key={state} value={state}>
                            {state.charAt(0).toUpperCase() +
                              state.slice(1).replace("_", " ")}
                          </option>
                        ))}
                      </TextInput>

                      <TextInput
                        label="Willing to relocate?*"
                        name="relocate"
                        as="select"
                        className="w-full py-[0.5rem]"
                        error={touched.relocate && errors.relocate}
                      >
                        <option value="">Select Option</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </TextInput>
                    </div>

                    <div className="flex flex-col gap-3 md:flex-row md:justify-between">
                      <Button
                        type="button"
                        onClick={() => setIsApplyForJob(false)}
                        variant="outline"
                        className="flex w-full py-[0.5rem] md:w-auto"
                      >
                        Save Draft
                        <File className="mr-2 h-5 w-5" />
                      </Button>

                      <Button
                        type="submit"
                        disabled={isSubmitting || jobData.status === "pending"}
                        className="flex w-full py-[0.5rem] hover:bg-primary-40 md:w-auto"
                      >
                        {isSubmitting ? "Submitting..." : "Submit Application"}
                        <SendHorizonal className="mr-2 h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      ) : (
        <SuccessModal jobData={jobData} />
      )}
    </div>
  );
};

const SuccessModal = ({ jobData }) => {
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#93939380]/80 p-4"></div>

      <div className="fixed left-1/2 top-1/2 z-50 w-[98%] -translate-x-1/2 -translate-y-1/2 md:w-auto lg:pl-[12rem]">
        <div className="w-full rounded-xl bg-primary-20 px-6 py-8 sm:px-8 sm:py-10 md:p-[4rem] lg:mx-auto lg:w-[55rem]">
          {/* <div className="mb-6 flex w-full items-start justify-end border-b border-b-[#B3B3B3] pb-4"> */}
          {/* <button onClick={onClose}>
              <X className="text-primary-100" />
            </button> */}
          {/* </div> */}
          <div className="flex flex-col items-center gap-8">
            <h1 className="text-Medium-Display-Small text-primary-100">
              Congratulations!
            </h1>
            <img src="/images/success.png" alt="success" />
            <div className="flex flex-col">
              <p className="text-center text-Regular-Body-Large text-white">
                Your application for {jobData.title} been submitted
                successfully!
              </p>
              <p className="text-center text-Regular-Body-Large text-white">
                Our team will review your application, and you’ll be contacted
                via email or phone within 7 business days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// const ApplicationSuccess = ({ jobData }) => {
//   return (
//     <div className="flex h-auto w-full flex-row items-start justify-center pb-[4rem]">
//       <div className="flex h-auto w-full flex-col gap-[2.06rem] md:w-[65%]">
//         <div className="flex h-auto w-full flex-col items-center justify-start gap-[1.5rem] self-stretch rounded-[2rem] border border-[#ABABAB] bg-primary-40 px-[1rem] py-[2rem] md:px-[2rem]">
//           <h2 className="text-center text-Regular-Title-Large text-white">
//             Application Status
//           </h2>

//           <div className="flex h-auto w-full flex-shrink-0 flex-col items-center justify-center gap-[1.5rem] rounded-[1.5rem] bg-white p-[1rem] md:p-[2rem]">
//             <p className="text-center text-Regular-Body-Large text-neutral-40">
//               Your application for {jobData.title} been submitted successfully!
//             </p>

//             <div className="flex h-[10rem] w-[10rem] flex-col items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-40 p-[4rem]">
//               <img src="/images/check.svg" />
//             </div>
//             <p className="text-center text-Regular-Body-Large text-neutral-40">
//               Our team will review your application, and you’ll be contacted via
//               email or phone within 7 business days.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

export default ApplyForJob;
