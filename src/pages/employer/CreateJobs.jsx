import { File, X, SendHorizonal } from "lucide-react";
import { useNavigate } from "react-router";
import Button from "../../components/Button";
import { TextArea, TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import { useEffect, useState } from "react";
import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";
import * as Yup from "yup";
import { useCreateJobMutation } from "../../redux/employerSlice";
import { jobsSkill } from "../../utils/constant";

// const nigerianStates = [
//   "Abia",
//   "Adamawa",
//   "Akwa Ibom",
//   "Anambra",
//   "Bauchi",
//   "Bayelsa",
//   "Benue",
//   "Borno",
//   "Cross River",
//   "Delta",
//   "Ebonyi",
//   "Edo",
//   "Ekiti",
//   "Enugu",
//   "Federal Capital Territory",
//   "Gombe",
//   "Imo",
//   "Jigawa",
//   "Kaduna",
//   "Kano",
//   "Katsina",
//   "Kebbi",
//   "Kogi",
//   "Kwara",
//   "Lagos",
//   "Nasarawa",
//   "Niger",
//   "Ogun",
//   "Ondo",
//   "Osun",
//   "Oyo",
//   "Plateau",
//   "Rivers",
//   "Sokoto",
//   "Taraba",
//   "Yobe",
//   "Zamfara",
// ];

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
              ></X>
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
    salary: Yup.number(),

    description: Yup.string().required("Description is required"),
    responsibilities: Yup.string().required("Required"),
    requirements: Yup.string().required("Required"),
    qualifications: Yup.string().required("Required"),
    skills: Yup.array()
      .of(Yup.string().required("Skills are needed"))
      .min(1, "At least one skill is required"),
    compensation: Yup.string(),
  });

  const SubmitForApprovalOverlay = ({ setIsOverlay }) => (
    <div className="fixed inset-0 z-50 flex h-screen w-full items-center justify-center overflow-y-auto bg-[#93939380]/40 p-4 backdrop-blur-sm md:pl-20">
      <div className="flex w-full flex-col items-center gap-8 rounded-3xl bg-white p-4 md:w-1/2 md:p-12">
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
                Payment is required before your job goes live. Your funded
                account will be used to pay employees after they complete their
                tasks.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col gap-4">
            <Button type="submit">Proceed to Payment</Button>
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

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const formattedData = {
        ...values,
        salary: values.salary,
        status: "review",
        skills: values.skills.map((s) => s.toLowerCase()).join(","),
      };
      await createJob(formattedData).unwrap();
      setIsOverlay(true);
      resetForm(); // Reset the form after successful submission
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  const handleSubmitDraft = async (values) => {
    try {
      const formattedData = {
        ...values,
        salary: values.salary,
        status: "draft",
        skills: values.skills.map((s) => s.toLowerCase()).join(","),
      };
      await createJob(formattedData).unwrap();
      navigate("/employer/dashboard");
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  return (
    <div className="flex h-auto w-full flex-col items-start gap-6 bg-inherit p-4 md:p-0">
      <Upperlayout />
      <PageTitle subTitle="Create a new job posting" title="Create New Job" />

      <div className="flex w-full flex-col items-start gap-6 rounded-xl border border-neutral-80 p-4 md:p-8">
        <Formik
          initialValues={{
            title: "",
            location: "",
            type: "",
            salary: "",
            description: "",
            responsibilities: "",
            requirements: "",
            qualifications: "",
            compensation: "",
            skills: [],
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, setFieldValue, values }) => (
            <Form className="flex w-full flex-col gap-6">
              <TextInput label="Job Title" name="title" type="text" />

              <TextArea label="Job Description" name="description" />

              <TextArea label="Responsibilities" name="responsibilities" />

              <ChipInput
                label="Required Skills"
                value={values.skills}
                onChange={(newSkills) => setFieldValue("skills", newSkills)}
                suggestions={jobsSkill}
              />

              <TextArea label="Qualifications" name="qualifications" />
              <TextArea label="Compensation" name="compensation" />
              <TextArea label="Requirements" name="requirements" />

              <div className="flex flex-col gap-4 md:flex-row md:gap-8">
                <TextInput
                  label="Location"
                  name="location"
                  as="select"
                  error={touched.location && errors.location}
                >
                  {/* <option value="">Select Location</option> */}

                  <option value="abia">Abia</option>
                  <option value="adamawa">Adamawa</option>
                  <option value="akwa_ibom">Akwa Ibom</option>
                  <option value="anambra">Anambra</option>
                  <option value="bauchi">Bauchi</option>
                  <option value="bayelsa">Bayelsa</option>
                  <option value="benue">Benue</option>
                  <option value="borno">Borno</option>
                  <option value="cross_river">Cross River</option>
                  <option value="delta">Delta</option>
                  <option value="ebonyi">Ebonyi</option>
                  <option value="edo">Edo</option>
                  <option value="ekiti">Ekiti</option>
                  <option value="enugu">Enugu</option>
                  <option value="gombe">Gombe</option>
                  <option value="imo">Imo</option>
                  <option value="jigawa">Jigawa</option>
                  <option value="kaduna">Kaduna</option>
                  <option value="kano">Kano</option>
                  <option value="katsina">Katsina</option>
                  <option value="kebbi">Kebbi</option>
                  <option value="kogi">Kogi</option>
                  <option value="kwara">Kwara</option>
                  <option value="lagos">Lagos</option>
                  <option value="nasarawa">Nasarawa</option>
                  <option value="niger">Niger</option>
                  <option value="ogun">Ogun</option>
                  <option value="ondo">Ondo</option>
                  <option value="osun">Osun</option>
                  <option value="oyo">Oyo</option>
                  <option value="plateau">Plateau</option>
                  <option value="rivers">Rivers</option>
                  <option value="sokoto">Sokoto</option>
                  <option value="taraba">Taraba</option>
                  <option value="yobe">Yobe</option>
                  <option value="zamfara">Zamfara</option>

                  {/* {nigerianStates.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))} */}
                </TextInput>

                <TextInput
                  label="Job Type"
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
                  label=" Salary (₦)"
                  name="salary"
                  type="number"
                  error={touched.salary && errors.salary}
                />
              </div>

              <div className="flex flex-col gap-4 py-4 md:flex-row md:justify-between">
                <Button
                  type="button"
                  onClick={() => handleSubmitDraft(values)}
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

      {isOverlay && <SubmitForApprovalOverlay setIsOverlay={setIsOverlay} />}
    </div>
  );
};

export default CreateJobs;
