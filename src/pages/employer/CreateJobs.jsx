import { File, X, SendHorizonal } from "lucide-react";
// import { X, SendHorizonal } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import Button from "../../components/Button";
import { TextArea, TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import { useEffect, useState } from "react";
import PageTitle from "../../components/PageTitle";
import * as Yup from "yup";
import {
  useCreateJobMutation,
  useEditJobMutation,
  useLazyMakePaymentForJobQuery,
} from "../../redux/employerSlice";
import { jobsSkill } from "../../utils/constant";
import Upperlayout from "../../components/Upperlayout";
import { toast } from "react-toastify";

const ChipInput = ({ label, value = [], onChange, suggestions = [] }) => {
  const [inputValue, setInputValue] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    if (val) {
      const filtered = suggestions.filter((skill) =>
        skill.toLowerCase().includes(val.toLowerCase()),
      );
      setFilteredSuggestions(filtered);
    } else {
      setFilteredSuggestions([]);
    }
  };

  const handleAddSkill = (skill) => {
    const trimmedSkill = skill.trim();
    if (!trimmedSkill) return;

    const isDuplicate = value.some(
      (existingSkill) =>
        existingSkill.toLowerCase() === trimmedSkill.toLowerCase(),
    );

    if (!isDuplicate) {
      onChange([...value, trimmedSkill]);
    }
    setInputValue("");
    setFilteredSuggestions([]);
  };

  const handleRemoveSkill = (skillToRemove) => {
    onChange(value.filter((skill) => skill !== skillToRemove));
  };

  const handleKeyDown = (e) => {
    if (["Enter", ","].includes(e.key)) {
      e.preventDefault();
      handleAddSkill(inputValue);
    }
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <label className="text-sm font-medium text-neutral-20">{label}</label>
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Type and press enter to add skills"
        className="flex w-full items-center gap-[1rem] self-stretch rounded-[0.25rem] border-[1.5px] border-b bg-primary-100 px-[1rem] py-[0.7rem] text-neutral-60 placeholder:text-[0.87rem] placeholder:text-sm placeholder:font-normal placeholder:leading-normal placeholder:text-neutral-80 focus-visible:border-primary-10/70 focus-visible:outline-none"
      />
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((skill) => (
            <div
              key={skill}
              className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-secondary-40 px-[1.5rem] py-[0.35rem] text-Medium-Body-Medium text-white"
            >
              {skill}
              <X
                type="button"
                onClick={() => handleRemoveSkill(skill)}
                className="h-[1.25rem] w-[1.25rem] hover:text-primary-40"
              />
            </div>
          ))}
        </div>
      )}
      {filteredSuggestions.length > 0 && (
        <div className="rounded-lg border bg-white shadow-lg">
          {filteredSuggestions.map((skill) => (
            <button
              type="button"
              key={skill}
              onClick={() => handleAddSkill(skill)}
              className="w-full px-4 py-2 text-left hover:bg-neutral-95"
            >
              {skill}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const SubmitForApprovalOverlay = ({ setIsOverlay, jobId, handlePayment }) => (
  <div className="fixed inset-0 z-50 flex h-screen w-full items-center justify-center overflow-y-auto bg-[#93939380]/40 p-4 backdrop-blur-sm md:pl-20">
    <div className="flex w-full flex-col items-start gap-8 rounded-3xl bg-white p-4 md:w-1/2 md:items-center md:p-12">
      <div className="flex w-full flex-col items-center gap-8">
        <img
          src="/images/warning-circle.svg"
          alt="Warning"
          className="h-16 w-16"
        />
        <h2 className="text-center text-2xl font-medium text-primary-10">
          Important Notice Before Posting Your Job
        </h2>
      </div>

      <div className="flex w-full flex-col items-center gap-8">
        <div className="flex w-full flex-col gap-6">
          <div className="rounded-xl bg-accent-95 p-4">
            <p className="text-lg font-medium text-accent-20">
              Once a job is posted, you cannot edit or modify it. Ensure all
              details are correct before submission.
            </p>
          </div>
          <div className="rounded-xl bg-secondary-95 p-4">
            <p className="text-lg font-medium text-secondary-20">
              Payment is required before your job goes live. Your funded account
              will be used to pay employees after they complete their tasks.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4">
          <Button type="submit" onClick={() => handlePayment(jobId)}>
            Proceed to Payment
          </Button>
          <Button
            onClick={() => setIsOverlay(false)}
            className="flex items-center justify-center gap-2 border border-primary-40 bg-white text-primary-40 hover:bg-primary-50"
          >
            Go Back & Edit Job Details
          </Button>
        </div>
      </div>
    </div>
  </div>
);

const CreateJobs = () => {
  const navigate = useNavigate();
  const [isOverlay, setIsOverlay] = useState(false);
  const [createJob, { isLoading }] = useCreateJobMutation();
  const [EditJob] = useEditJobMutation();
  const [jobId, setJobId] = useState(null);
  const [triggerPayment] = useLazyMakePaymentForJobQuery();

  const location = useLocation();
  const person = location.state || {};
  console.log(person);

  // console.log(location.state);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOverlay);
    return () => document.body.classList.remove("overflow-hidden");
  }, [isOverlay]);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Job title is required"),
    location: Yup.string().required("Location is required"),
    type: Yup.string().required("Job type is required"),
    salary: Yup.number().required("Salary is required"),
    description: Yup.string().required("Description is required"),
    responsibilities: Yup.string(),
    requirements: Yup.string(),
    qualifications: Yup.string(),
    skills: Yup.array().of(Yup.string()),
    compensation: Yup.string(),
    start_date: Yup.string().required("Start Date is required"),
  });

  const handlePayment = async (jobId) => {
    try {
      const response = await triggerPayment({ job_id: jobId }).unwrap();
      // console.log("Payment response:", response);

      const paystackUrl = response;
      if (paystackUrl) {
        // Open the Paystack payment link in a new tab
        window.open(paystackUrl, "_blank");
      } else {
        toast.error("No Paystack link found in response.");
        console.error("No Paystack link found in response.");
      }

      setIsOverlay(false);
    } catch (error) {
      toast.error("Payment failed. Please try again.");
      console.error("Payment error:", error);
      setIsOverlay(false);
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const formattedData = {
        ...values,
        salary: values.salary,
        status: "draft",
        skills: values.skills.map((s) => s.toLowerCase()).join(","),
      };
      const response = await createJob(formattedData).unwrap();
      setJobId(response.id);
      console.log("Submission successful:", response);
      setIsOverlay(true);
      resetForm();
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  const handleEditSubmit = async (values, { resetForm }) => {
    try {
      const formattedData = {
        job_id: person.id,
        ...values,
        salary: values.salary,
        status: "draft",
        skills: values.skills.map((s) => s.toLowerCase()).join(","),
      };
      const response = await EditJob(formattedData).unwrap();
      setJobId(response.id);
      console.log("Submission successful:", response);
      setIsOverlay(true);
      resetForm();
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  //       job_id: person.id,
  //       ...values,
  //       salary: values.salary,
  //       status: "draft",
  //       skills: values.skills.map((s) => s.toLowerCase()).join(","),
  //     };
  //     await EditJob(formattedData).unwrap();
  //     // console.log(response);
  //     // setJobId(response.id);
  //     resetForm();
  //   } catch (error) {
  //     console.error("Submission error:", error);
  //   }
  // };

  const handleSubmitDraft = async (values, { resetForm }) => {
    try {
      const formattedData = {
        ...values,
        salary: values.salary,
        status: "draft",
        skills: values.skills.map((s) => s.toLowerCase()).join(","),
      };
      const response = await createJob(formattedData).unwrap();
      console.log("Draft saved:", response);
      resetForm();
      navigate("/employer/dashboard");
    } catch (error) {
      console.error("Draft submission error:", error);
    }
  };

  const handleSubmitEditDraft = async (values, { resetForm }) => {
    try {
      const formattedData = {
        job_id: person.id,
        ...values,
        salary: values.salary,
        status: "draft",
        skills: values.skills.map((s) => s.toLowerCase()).join(","),
      };
      await EditJob(formattedData).unwrap();
      // console.log("Draft saved:", response);
      resetForm();
      navigate("/employer/dashboard");
    } catch (error) {
      console.error("Draft submission error:", error);
    }
  };

  return (
    <div className="mb-10 flex h-auto w-full flex-col items-start gap-6 bg-inherit md:px-[2rem]">
      <Upperlayout />
      <PageTitle
        subTitle={
          person.id ? " Continue  Editing Job " : `Create a new job posting`
        }
        tittle={person.id ? " Edit Job " : `Create New Job`}
      />
      <div className="flex w-full flex-col items-start gap-6 rounded-xl border border-neutral-80 p-4 md:p-8">
        <Formik
          initialValues={{
            title: person.title || "",
            location: person.location || "",
            type: person.type || "",
            salary: person.salary || "",
            description: person.description || "",
            responsibilities: person.responsibilities || "",
            requirements: person.requirements || "",
            qualifications: person.qualifications || "",
            compensation: person.compensation || "",
            skills:
              person?.skills?.split(",").map((skill) => skill?.trim()) || [],
          }}
          validationSchema={validationSchema}
          onSubmit={person.id ? handleEditSubmit : handleSubmit}
        >
          {({ errors, touched, setFieldValue, values }) => (
            <Form className="flex w-full flex-col gap-6">
              <TextInput label="Job Title*" name="title" type="text" />
              <TextArea label="Job Description*" name="description" />
              <TextArea label="Responsibilities" name="responsibilities" />
              <ChipInput
                label="Required Skills*"
                value={values.skills}
                onChange={(newSkills) => setFieldValue("skills", newSkills)}
                suggestions={jobsSkill}
              />
              <TextArea label="Qualifications" name="qualifications" />
              <TextArea label="Compensation" name="compensation" />
              <TextArea label="Requirements" name="requirements" />

              <div className="flex flex-col gap-4 md:flex-row md:gap-8">
                <TextInput
                  label="Location*"
                  name="location"
                  as="select"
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
                  label="Job Type*"
                  name="type"
                  as="select"
                  error={touched.type && errors.type}
                >
                  <option value="">Select Job Type</option>
                  <option value="full_time">Full Time</option>
                  <option value="part_time">Part Time</option>
                  <option value="contract">Contract</option>
                </TextInput>
              </div>

              <div className="flex flex-col gap-4 md:flex-row md:gap-8">
                <TextInput
                  label=" Salary(₦)*"
                  name="salary"
                  type="number"
                  error={touched.salary && errors.salary}
                />
                <TextInput
                  label="Start Date*"
                  name="start_date"
                  type="date"
                  error={touched.start_date && errors.start_date}
                />
              </div>

              <div className="flex flex-col gap-4 py-4 md:flex-row md:justify-between">
                <Button
                  type="button"
                  onClick={() =>
                    person.id
                      ? handleSubmitEditDraft(values, { resetForm: () => {} })
                      : handleSubmitDraft(values, { resetForm: () => {} })
                  }
                  className="flex items-center gap-2 border border-primary-40 bg-white text-primary-40 hover:bg-primary-50"
                  disabled={isLoading}
                >
                  {isLoading ? "Saving..." : "Save As Draft"}
                  <File className="h-5 w-5" />
                </Button>
                <Button className={"flex"} type="submit" disabled={isLoading}>
                  {isLoading ? "Submitting..." : "Submit For Approval"}
                  <SendHorizonal className="h-5 w-5" />
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      {isOverlay && (
        <SubmitForApprovalOverlay
          setIsOverlay={setIsOverlay}
          jobId={jobId}
          handlePayment={handlePayment}
        />
      )}
    </div>
  );
};

export default CreateJobs;
