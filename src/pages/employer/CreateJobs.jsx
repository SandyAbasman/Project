import { File, SendHorizonal } from "lucide-react";
import { useNavigate } from "react-router";
import Button from "../../components/Button";
import { SelectInput, TextArea, TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import { useEffect, useState } from "react";
import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";
import * as Yup from "yup";
import { useCreateJobMutation } from "../../redux/employerSlice";
import { Select } from "antd";
import { jobsSkill } from "../../utils/constant";

const CreateJobs = () => {
  const navigate = useNavigate();
  const [isOverlay, setIsOverlay] = useState(false);
  const [createJob, { isLoading }] = useCreateJobMutation();

  useEffect(() => {
    if (isOverlay) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => document.body.classList.remove("overflow-hidden");
  }, [isOverlay]);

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
    skills: Yup.array()
      .of(Yup.string().required("Skills are needed"))
      .min(1, "At least one skill is required"),
    compensation: Yup.string(),
  });

  const requiredSkills = jobsSkill.map((item) => ({
    label: item,
    value: item.toLowerCase(), // or any transformation you need
  }));

  const SubmitForApprovalOverlay = ({ setIsOverlay }) => (
    <div className="fixed inset-0 z-50 flex h-screen w-full items-center justify-center overflow-y-auto bg-[#93939380]/40 p-[1rem] backdrop-blur-sm md:pl-[5rem]">
      <div className="flex h-auto w-full flex-col items-center gap-8 rounded-[3rem] bg-white px-[1rem] py-[2rem] md:w-[50%] md:p-[3rem] md:py-[4rem]">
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
                Payment is required before your job goes live. Your funded
                account will be used to pay employees after they complete their
                tasks.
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
  const handleSubmit = async (values) => {
    try {
      const formattedData = {
        ...values,
        salary_range_min: Number(values.salary_range_min),
        salary_range_max: Number(values.salary_range_max),
        status: "draft",
        skills: values.skills.toString(),
      };
      console.log(formattedData);
      const response = await createJob(formattedData).unwrap();
      console.log("Response:", response);

      setIsOverlay(true);
    } catch (error) {
      console.log("Submission error:", error);
    }
  };

  const handleSubmitDraft = async (values) => {
    try {
      const formattedData = {
        ...values,
        salary_range_min: Number(values.salary_range_min),
        salary_range_max: Number(values.salary_range_max),
        status: "draft",
        skills: values.skills.toString(),
      };
      // console.log(formattedData);

      const response = await createJob(formattedData).unwrap();
      console.log(response);
      navigate("/employer/dashboard");
    } catch (error) {
      console.log("Submission error:", error);
    }
  };

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit py-[1rem] md:py-[0px]">
      <Upperlayout />
      <PageTitle subTitle="Create a new job posting" tittle="Create New Job " />

      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border border-neutral-80 p-[1rem] md:p-[2rem]">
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
            skills: [],
          }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            // console.log(values);
            handleSubmit(values);
          }}
        >
          {({ errors, touched, setFieldValue, values }) => (
            <Form className="flex h-auto w-full flex-col gap-[1rem]">
              {/* Job Title */}

              <TextInput label="Job Title" name="title" type="text" />

              {/* Job Description */}
              <TextArea label="Job Description" name="description" />

              {/* Responsibilities */}
              <TextArea label="Responsibilities" name="responsibilities" />

              {/* Skills */}
              <SelectInput name="skills" label="Required Skillls">
                <Select
                  className="h-12"
                  mode="multiple"
                  allowClear
                  style={{
                    width: "100%",
                  }}
                  placeholder="Please select"
                  // onChange={handleChange}
                  onChange={(selectedOption) => {
                    setFieldValue("skills", selectedOption);
                    // console.log(values);
                  }}
                  options={requiredSkills}
                />
              </SelectInput>

              {/* Qualifications */}
              <TextInput label="Qualifications" name="qualifications" />

              {/* Compensation */}
              <TextInput label="Compensation" name="compensation" />
              <TextInput label="Requirements" name="requirements" />

              {/* Location and Job Type */}
              <div className="flex flex-col items-center gap-[1rem] md:flex-row md:gap-[2rem]">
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
                  // error={touched.type && errors.type}
                >
                  <option value="full_time">Full time</option>
                  <option value="part_time">Part time</option>
                  <option value="contract">Contract</option>
                </TextInput>
              </div>

              {/* Salary Range */}
              <div className="flex flex-col gap-[1rem] md:flex-row md:gap-[2rem]">
                <TextInput
                  label="Minimum Salary"
                  name="salary_range_min"
                  type="number"
                  // error={touched.salary_range_min && errors.salary_range_min}
                />
                <TextInput
                  label="Maximum Salary"
                  name="salary_range_max"
                  type="number"
                  // error={touched.salary_range_max && errors.salary_range_max}
                />
              </div>

              <div className="flex flex-col gap-[1rem] py-[1rem] md:flex-row md:justify-between md:py-[0.5rem]">
                <Button
                  type="button"
                  onClick={() => handleSubmitDraft(values)}
                  className="flex border border-primary-40 bg-white text-primary-40"
                >
                  {isLoading ? "Please wait" : "Save As Draft"}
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
