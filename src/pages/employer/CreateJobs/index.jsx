import { useLocation, useNavigate } from "react-router";
import { File, SendHorizonal } from "lucide-react";
import { useEffect, useState } from "react";
import Button from "../../../components/Button";
import { TextArea, TextInput } from "../../../components/InputField";
import { Formik, Form } from "formik";
import PageTitle from "../../../components/PageTitle";
import Upperlayout from "../../../components/Upperlayout";
import {
  useCreateJobMutation,
  useEditJobMutation,
} from "../../../redux/employerSlice";
import { useGetProfileQuery } from "../../../redux/profileSlice";
// import { VerifyIdentityModal } from "../../../components/verification-modal";
import { validationSchema } from "./validation";
import { LOCATION_OPTIONS, JOB_ROLE_SUGGESTIONS } from "./constants";
import ChipInput from "./ChipInput";
import RoleTypeahead from "../BulkLaborRequestsCreate/RoleTypeahead";
import SubmitForApprovalOverlay from "./SubmitForApprovalOverlay";
import { toast } from "react-toastify";

const CreateJobs = () => {
  const navigate = useNavigate();
  const [isOverlay, setIsOverlay] = useState(false);
  // const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [createJob, { isLoading }] = useCreateJobMutation();
  const [EditJob] = useEditJobMutation();
  const location = useLocation();
  const person = location.state || {};
  const { refetch: refetchProfile } = useGetProfileQuery();

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOverlay);
    return () => document.body.classList.remove("overflow-hidden");
  }, [isOverlay]);

  const handleSuccessModalClose = () => {
    setIsOverlay(false);
    navigate("/employer/dashboard");
  };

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
        status: "review",
        skills: values.skills.map((s) => s.toLowerCase()).join(","),
      };
      await EditJob(formattedData).unwrap();
      setIsOverlay(true);
      resetForm();
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  const handleSubmitDraft = async (values, { resetForm }) => {
    try {
      const formattedData = {
        ...values,
        salary: values.salary,
        status: "draft",
        skills: values.skills.map((s) => s.toLowerCase()).join(","),
      };
      await createJob(formattedData).unwrap();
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
      resetForm();
      navigate("/employer/dashboard");
    } catch (error) {
      console.error("Draft submission error:", error);
    }
  };

  const handleSubmitForApproval = async (values, formikHelpers) => {
    const profileResult = await refetchProfile();
    if (profileResult.error || !profileResult.data) {
      toast.error(
        "Unable to verify your profile right now. Please try again shortly.",
      );
      return;
    }

    const profile = profileResult.data;
    const hasValue = (v) => String(v ?? "").trim() !== "";
    // Required employer profile fields before allowing "Submit For Approval"
    // on Create Job: first/last name, company, industry, phone, description,
    // company size, and location.
    const requiredProfileFields = [
      profile.name,
      profile.last_name,
      profile.phone ?? profile.phone_number,
      profile.company_name,
      profile.company_description,
      profile.company_size,
      profile.location,
      profile.industry,
    ];
    const isProfileComplete = requiredProfileFields.every(hasValue);
    if (!isProfileComplete) {
      toast.error(
        "Please complete your profile before submitting a job for approval.",
      );
      return;
    }

    // Verification gate temporarily disabled so employers can submit jobs
    // without ID verification.
    // const result = await refetchProfile(); // ID verification gate
    // if (result.error) {
    //   console.error("Profile refetch error:", result.error);
    //   return;
    // }
    // const verificationStatus = result.data?.id_verification_status;
    // if (verificationStatus !== "success") {
    //   setShowVerifyModal(true);
    //   return;
    // } // ID verification gate
    if (person.id) {
      await handleEditSubmit(values, formikHelpers);
    } else {
      await handleSubmit(values, formikHelpers);
    }
  };

  return (
    <div className="mb-10 flex h-auto w-full flex-col items-start gap-6 bg-inherit">
      <Upperlayout />
      <PageTitle
        tittle={person.id ? "Edit Job" : "Create New Job"}
        subTitle={
          person.id
            ? "Continue editing this job posting."
            : "Create a new job posting"
        }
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
            start_date: person.start_date || "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmitForApproval}
        >
          {({ errors, touched, setFieldValue, values, resetForm }) => (
            <Form className="flex w-full flex-col gap-6">
              <RoleTypeahead
                name="title"
                label="Job Title*"
                suggestions={JOB_ROLE_SUGGESTIONS}
                placeholder="What is this job called? Start typing..."
              />
              <TextArea label="Job Description*" name="description" />
              <TextArea label="Responsibilities" name="responsibilities" />
              <ChipInput
                label="Required Skills*"
                value={values.skills}
                onChange={(newSkills) => setFieldValue("skills", newSkills)}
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
                  {LOCATION_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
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
                  className="py-[0.7rem] max-md:min-h-[2.75rem]"
                  error={touched.start_date && errors.start_date}
                />
              </div>
              <div className="flex w-full flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between md:gap-6">
                <Button
                  type="button"
                  onClick={() =>
                    person.id
                      ? handleSubmitEditDraft(values, { resetForm })
                      : handleSubmitDraft(values, { resetForm })
                  }
                  className="group flex w-full items-center justify-center gap-[0.62rem] !border !border-solid !border-primary-40 !bg-transparent !py-3 !text-Medium-Body-Large text-primary-40 hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white md:w-auto md:!py-[0.375rem] md:min-h-[2.75rem]"
                  disabled={isLoading}
                >
                  {isLoading ? "Saving..." : "Save As Draft"}
                  <File className="size-[1.25rem] shrink-0 transition duration-200 group-hover:brightness-0 group-hover:invert" />
                </Button>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full items-center justify-center gap-2 max-md:!py-3 md:w-auto md:min-h-[2.75rem]"
                >
                  {isLoading ? "Submitting..." : "Submit For Approval"}
                  <SendHorizonal className="h-5 w-5 shrink-0" />
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
      {isOverlay && (
        <SubmitForApprovalOverlay onClose={handleSuccessModalClose} />
      )}
      {/* ID verification modal — disabled
      {showVerifyModal && (
        <VerifyIdentityModal
          setShowVerificationModal={setShowVerifyModal}
          setIsVerified={() => {}}
        />
      )}
      */}
    </div>
  );
};

export default CreateJobs;
