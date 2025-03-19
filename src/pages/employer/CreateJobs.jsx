/* eslint-disable react/prop-types */
/* eslint-disable react/prop-types */
import { File, SendHorizonal } from "lucide-react";
import Button from "../../components/Button";
import { TextArea, TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import { useState } from "react";
import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";
import * as Yup from "yup";
import { useCreateJobMutation } from "../../redux/employerSlice";

const CreateJobs = () => {
  const [isOverlay, setIsOverlay] = useState(false);
  const [createJob] = useCreateJobMutation();

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Job title is required"),
    location: Yup.string().required("Location is required"),
    type: Yup.string().required("Job type is required"),
    salary_range_min: Yup.number()
      .min(1, "Minimum salary required")
      .typeError("Must be a number"),
    salary_range_max: Yup.number()
      .min(1, "Maximum salary required")
      .typeError("Must be a number"),
    description: Yup.string().required("Description is required"),
    responsibilities: Yup.string().required("Required"),
    requirements: Yup.string().required("Required"),
    qualifications: Yup.string().required("Required"),
    skills: Yup.string().required("Skills are needed"),
    compensation: Yup.string(),
  });

  const handleSubmit = async (values) => {
    try {
      const formattedData = {
        ...values,
        salary_range_min: Number(values.salary_range_min),
        salary_range_max: Number(values.salary_range_max),
        status: "draft",
      };

      console.log(values);

      const response = await createJob(formattedData).unwrap();
      console.log("Response:", response);

      setIsOverlay(true);
    } catch (error) {
      console.log("Submission error:", error);
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />
      <PageTitle subTitle="Create a new job posting" tittle="Create New Job " />

      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border border-neutral-80 p-[2rem]">
        <Formik
          initialValues={{
            title: "",
            location: "",
            type: "",
            salary_range_min: "",
            salary_range_max: "",
            description: "",
            responsibilities: "",
            requirements: "",
            qualifications: "",
            compensation: "",
            skills: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            console.log(values);
            handleSubmit(values);
          }}
        >
          {({ errors, touched }) => (
            <Form className="flex h-auto w-full flex-col gap-[1rem]">
              {/* Job Title */}
              <TextInput
                label="Job Title"
                name="title"
                error={touched.title && errors.title}
              />

              {/* Job Description */}
              <TextArea
                label="Job Description"
                name="description"
                error={touched.description && errors.description}
              />

              {/* Responsibilities */}
              <TextArea
                label="Responsibilities"
                name="responsibilities"
                error={touched.responsibilities && errors.responsibilities}
              />

              {/* Skills */}
              <TextInput
                label="Required Skills"
                name="skills"
                error={touched.skills && errors.skills}
              />

              {/* Qualifications */}
              <TextInput
                label="Qualifications"
                name="qualifications"
                error={touched.qualifications && errors.qualifications}
              />

              {/* Compensation */}
              <TextInput
                label="Compensation"
                name="compensation"
                error={touched.compensation && errors.compensation}
              />
              <TextInput
                label="Requirements"
                name="requirements"
                error={touched.requirements && errors.requirements}
              />

              {/* Location and Job Type */}
              <div className="flex gap-[2rem]">
                <TextInput
                  label="Location"
                  name="location"
                  as="select"
                  error={touched.location && errors.location}
                >
                  <option value="">Select Location</option>
                  <option value="location1">Location 1</option>
                  <option value="location2">Location 2</option>
                </TextInput>

                <TextInput
                  label="Job Type"
                  name="type"
                  as="select"
                  error={touched.type && errors.type}
                >
                  <option value="full_time">Full time</option>
                  <option value="part_time">Part time</option>
                  <option value="contract">Contract</option>
                </TextInput>
              </div>

              {/* Salary Range */}
              <div className="flex gap-[1rem]">
                <TextInput
                  label="Minimum Salary"
                  name="salary_range_min"
                  type="number"
                  error={touched.salary_range_min && errors.salary_range_min}
                />
                <TextInput
                  label="Maximum Salary"
                  name="salary_range_max"
                  type="number"
                  error={touched.salary_range_max && errors.salary_range_max}
                />
              </div>

              <div className="flex justify-between py-[0.5rem]">
                <Button
                  type="button"
                  className="flex border border-primary-40 bg-white text-primary-40"
                >
                  Save As Draft
                  <File className="h-[1.25rem] w-[1.25rem]" />
                </Button>
                {/* Submit Button - Ensure type="submit" */}
                <Button className="flex" type="submit">
                  Submit For Approval
                  <SendHorizonal className="h-[1.25rem] w-[1.25rem]" />
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      {isOverlay && <SubmitForApprovalOverlay setIsOverlay={setIsOverlay} />}
    </div>
  );
};

export default CreateJobs;

 const SubmitForApprovalOverlay = ({ setIsOverlay }) => (
  <div className="absolute bottom-0 left-0 right-0 top-0 flex h-auto w-full flex-row items-start justify-center bg-[#93939380]/40 py-[1rem]">
    <div className="flex h-auto w-[40rem] flex-shrink-0 flex-col items-center gap-[2rem] rounded-[3rem] bg-white p-[3rem]">
      <div className="flex flex-col items-center justify-start gap-[2rem] self-stretch">
        <img src="/images/warning-circle.svg" />
        <h2 className="text-center text-Medium-Headline-Medium text-primary-10">
          Important Notice Before Posting Your Job
        </h2>
      </div>

      <div className="flex h-auto w-full flex-col items-center justify-start gap-[2rem]">
        <div className="text- flex h-auto w-full flex-col gap-[1.5rem] self-stretch">
          <div className="h-[7.1875rem] items-center justify-center gap-[0.625rem] self-stretch rounded-[1rem] bg-accent-95 p-[1rem]">
            <p className="text-Regular-Title-Medium text-accent-20">
              Once a job is posted, you cannot edit or modify it. Ensure all
              details are correct before submission.
            </p>
          </div>
          <div className="h-[7.1875rem] items-center justify-center gap-[0.625rem] self-stretch rounded-[1rem] bg-secondary-95 p-[1rem]">
            <p className="text-Regular-Title-Medium text-secondary-20">
              Payment is required before your job goes live. Your funded account
              will be used to pay employees after they complete their tasks.
            </p>
          </div>
        </div>

        <div className="flex h-auto w-full flex-col gap-[1rem]">
          <Button type="submit">Proceed to Payment</Button>
          <Button
            onClick={() => setIsOverlay(false)}
            className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40"
          >
            Go Back & Edit Job Details
          </Button>
        </div>
      </div>
    </div>
  </div>
);
