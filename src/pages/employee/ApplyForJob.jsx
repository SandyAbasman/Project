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
      }, 3000);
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
          {/* Header */}
          <div className="flex items-center justify-between border-b pb-4">
            <h2 className="text-Semi-bold-Headline-Medium md:text-Semi-bold-Headline-Large">
              {jobData.title} at {jobData?.user?.company_name}
            </h2>
            <X
              onClick={() => setIsApplyForJob(false)}
              className="h-6 w-6 cursor-pointer text-gray-600 hover:text-gray-800"
            />
          </div>

          {/* Application Form */}
          <div className="mt-4 w-full rounded-[1rem] border p-[1rem]">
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
                    <p className="text-gray-600">{jobData.description}</p>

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
                        className="flex w-full border border-primary-40 bg-white py-[0.5rem] text-primary-40 md:w-auto"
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
        <ApplicationSuccess jobData={jobData} />
      )}
    </div>
  );
};

const ApplicationSuccess = ({ jobData }) => {
  return (
    <div className="flex h-auto w-full flex-row items-start justify-center pb-[4rem]">
      <div className="flex h-auto w-full flex-col gap-[2.06rem] md:w-[65%]">
        <div className="flex h-auto w-full flex-col items-center justify-start gap-[1.5rem] self-stretch rounded-[2rem] border border-[#ABABAB] bg-primary-40 px-[1rem] py-[2rem] md:px-[2rem]">
          <h2 className="text-center text-Regular-Title-Large text-white">
            Application Status
          </h2>

          <div className="flex h-auto w-full flex-shrink-0 flex-col items-center justify-center gap-[1.5rem] rounded-[1.5rem] bg-white p-[1rem] md:p-[2rem]">
            <p className="text-center text-Regular-Body-Large text-neutral-40">
              Your application for {jobData.title} been submitted successfully!
            </p>

            <div className="flex h-[10rem] w-[10rem] flex-col items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-40 p-[4rem]">
              <img src="/images/check.svg" />
            </div>
            <p className="text-center text-Regular-Body-Large text-neutral-40">
              Our team will review your application, and you’ll be contacted via
              email or phone within 7 business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyForJob;
