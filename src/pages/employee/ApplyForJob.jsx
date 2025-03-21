/* eslint-disable react/prop-types */
import { File, SendHorizonal, X } from "lucide-react";
import { TextArea, TextInput } from "../../components/InputField";
import Button from "../../components/Button";
import { Form, Formik } from "formik";
import { useState } from "react";

// const validationSchema = Yup.object().shape({
//     title: Yup.string().required("Job title is required"),
//     location: Yup.string().required("Location is required"),
//
//   });

//   const handleSubmit = async (values) => {
//     try {
//       const formattedData = {
//         ...values,
//         salary_range_min: Number(values.salary_range_min),
//         salary_range_max: Number(values.salary_range_max),
//         status: "draft",
//       };

//       console.log(values);

//       const response = await createJob(formattedData).unwrap();
//       console.log("Response:", response);

//       setIsOverlay(true);
//     } catch (error) {
//       console.log("Submission error:", error);
//     }
//   };

const ApplyForJob = ({ setIsApplyForJob }) => {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div className="flex h-auto w-full flex-col gap-[1.5rem]">
      {/* title */}
      {!isSuccess ? (
        <div>
          <div className="flex h-auto w-full flex-row items-center justify-between">
            <h2 className="text-Medium-Headline-Small text-primary-10">
              New Job Alert: Hiring for a Painter
            </h2>
            <X
              onClick={() => setIsApplyForJob(false)}
              className="h-[1.5rem] w-[1.5rem] cursor-pointer text-primary-10"
            />
          </div>
          <div className="flex h-full w-full flex-col items-start gap-[1.62rem] rounded-[1rem] border border-neutral-80 p-[2rem]">
            <h1>Kindly fill in your details correctly</h1>

            {/* form  */}

            <Formik
              initialValues={{
                title: "",
                location: "",
              }}
              // validationSchema={validationSchema}
              onSubmit={(values) => {
                console.log(values);
                // handleSubmit(values);
              }}
            >
              {/* {({ errors, touched }) => ( */}
              {() => (
                <Form className="flex h-auto w-full flex-col gap-[1rem]">
                  <div className="flex h-auto w-full flex-col gap-[1.5rem]">
                    <p>Kindly tell us why you are the best fit for this role</p>

                    <TextArea
                      label="Kindly tell us why you are the best fit for this role"
                      name="#"
                      className="h-[15.75rem] px-[1rem] py-[0.8125rem]"
                    />

                    <div className="flex h-auto w-full justify-between gap-[2rem]">
                      <TextInput label="Location" name="location" as="select">
                        <option value="">Select Location</option>
                        <option value="location1">Location 1</option>
                        <option value="location2">Location 2</option>
                      </TextInput>

                      <TextInput
                        label="willing to relocate"
                        name="#"
                        as="select"
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">NO</option>
                      </TextInput>
                    </div>

                    <div className="flex justify-between py-[0.5rem]">
                      <Button
                        type="button"
                        onClick={() => setIsApplyForJob(false)}
                        className="flex border border-primary-40 bg-white text-primary-40"
                      >
                        Save As Draft
                        <File className="h-[1.25rem] w-[1.25rem]" />
                      </Button>
                      {/* Submit Button - Ensure type="submit" */}
                      <Button
                        className="flex"
                        type="submit"
                        onClick={() => setIsSuccess(true)}
                      >
                        Submit For Approval
                        <SendHorizonal className="h-[1.25rem] w-[1.25rem]" />
                      </Button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      ) : (
        <SummitedSuccessOverlay />
      )}
    </div>
  );
};

const SummitedSuccessOverlay = () => {
  return (
    <div className="flex h-auto w-full flex-row items-start justify-center pb-[4rem]">
      <div className="flex h-auto w-[65%] flex-col gap-[2.06rem]">
        <div className="flex h-auto w-full flex-col items-center justify-center gap-[1.31rem]">
          <h2 className="text-center text-Semi-bold-Headline-Large text-primary-10">
            Apply for Your Dream Job in Construction
          </h2>
          <p className="text-center text-Regular-Headline-Small">
            Submit Your Application
          </p>
        </div>

        <div className="flex h-auto w-full flex-col items-center justify-start gap-[1.5rem] self-stretch rounded-[2rem] border border-[#ABABAB] bg-primary-40 px-[2rem] py-[2rem]">
          <h2 className="text-center text-Regular-Title-Large text-white">
            Application Status
          </h2>

          <div className="flex h-auto w-full flex-shrink-0 flex-col items-center justify-center gap-[1.5rem] rounded-[1.5rem] bg-white p-[2rem]">
            <p className="text-center text-Regular-Body-Large text-neutral-40">
              Your application has been submitted successfully!{" "}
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
