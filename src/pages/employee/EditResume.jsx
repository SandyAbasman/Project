import { TextArea, TextInput } from "../../components/InputField";
import { Formik, Form, FieldArray } from "formik";
import { Plus } from "lucide-react";
import * as Yup from "yup";
import Button from "../../components/Button";
import {
  useGetJobExperienceQuery,
  useUpdateExperienceMutation,
  useUpdateEducationMutation,
  useGetEducationQuery,
  useUpdateProfileMutation
} from "../../redux/profileSlice";
import Loading from "../../components/Loading";
import { ChipInput } from "./EditEmployeeprofile";
import { toast } from "react-toastify";

const EditResume = ({ profileData }) => {
  const { data: experienceData, isLoading } = useGetJobExperienceQuery();
  const { data: educationData } = useGetEducationQuery();
  const [updateExperience] = useUpdateExperienceMutation();
  const [updateEducation] = useUpdateEducationMutation();
  const [updateProfile] = useUpdateProfileMutation();
  

  if (isLoading) {
    return (
      <div className="min-h-screen grid place-items-center w-full">
        <Loading />
      </div>
    );
  }

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().required("Phone number is required"),
    current_role: Yup.string().required("Current role is required"),
    bio: Yup.string().required("Please update your bio"),
    job_experience: Yup.array().of(
      Yup.object().shape({
        job_title: Yup.string().required("Job title is required"),
        employment_type: Yup.string().required("Employment type is required"),
        company: Yup.string().required("Company name is required"),
        location: Yup.string().required("Location is required"),
        start_date: Yup.string().required("Start date is required"),
        end_date: Yup.string().required("End date is required"),
        job_description: Yup.string().required("Job description is required"),
        skills: Yup.array().min(1, "At least one skill is required"),
      })
    ),
    education: Yup.array().of(
      Yup.object().shape({
        university: Yup.string().required("University is required"),
        degree: Yup.string().required("Degree is required"),
        field_of_study: Yup.string().required("Field of Study is required"),
        grade: Yup.string().required("Grade is required"),
        currently_in_school: Yup.boolean(),
        start_date: Yup.string().required("Start date is required"),
        end_date: Yup.string().required("End date is required"),
      })
    ),
  });

  return (
    <div className="flex flex-col gap-4 py-4 md:gap-5 w-full">
      <div className="flex flex-col md:w-fit gap-2">
        <h2 className="text-primary-10 text-Semi-bold-Title-Large">Edit Profile</h2>
        <p className="text-neutral-40 text-Regular-Body-Small md:text-Regular-Body-Large">
          Your profile is the first thing employers see.<br />Keep it up-to-date to increase your chance of being hired.
        </p>
      </div>

      <Formik
        initialValues={{
          name: profileData.name || "",
          last_name: profileData.last_name || "",
          email: profileData.email || "",
          phone: profileData.phone || "",
          current_role: profileData.current_role || "",
          bio: profileData.bio || "",
          job_experience: experienceData?.length
            ? experienceData
            : [
              {
                job_title: "",
                employment_type: "",
                company: "",
                location: "",
                start_date: "",
                end_date: "",
                job_description: "",
                skills: [],
              },
            ],
          education: educationData?.length
            ? educationData.map((edu) => ({
              university: edu.university,
              degree: edu.degree,
              field_of_study: edu.field_of_study,
              grade: edu.grade,
              currently_in_school: edu.currently_in_school,
              start_date: edu.start_date,
              end_date: edu.end_date,
            }))
            : [
              {
                university: "",
                degree: "",
                field_of_study: "",
                grade: "",
                currently_in_school: false,
                start_date: "",
                end_date: "",
              },
            ],
        }}
        validationSchema={validationSchema}
        onSubmit={async (values) => {
          try {
            
            await updateProfile({
              name: values.name,
              last_name: values.last_name,
              email: values.email,
              phone: values.phone,
              current_role: values.current_role,
              bio: values.bio,
            }).unwrap();
        
            
            await updateExperience(values.job_experience).unwrap();
        
            
            await updateEducation(values.education).unwrap();
        
            toast.success("Resume updated successfully!");
          } catch (error) {
            console.error("Error updating resume:", error);
            toast.error("An error occurred while updating your resume. Please try again.");
          }
        }}
      >
        {({ values, errors, touched, setFieldValue }) => (
          <Form className="space-y-6 w-full">
            {/* Personal Info */}
            <div className="p-4 md:p-6 bg-white border border-primary-40 rounded-2xl">
              <h3 className="mb-4 text-Medium-Title-Large text-neutral-40">Personal Information</h3>
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" label="First Name" name="name" placeholder="Andrew" error={touched.name && errors.name} />
                  <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" label="Last Name" name="last_name" placeholder="Smith" error={touched.last_name && errors.last_name} />
                </div>
                <div className="flex flex-col md:flex-row gap-4">
                  <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" label="Email" name="email" placeholder="email@example.com" error={touched.email && errors.email} />
                  <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" label="Phone" name="phone" placeholder="+123 456 7890" error={touched.phone && errors.phone} />
                </div>
                <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" label="Current Role" name="current_role" error={touched.current_role && errors.current_role} />
                <TextArea className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" label="Bio" name="bio" error={touched.bio && errors.bio} />
              </div>
            </div>

            {/* Job Experience */}
            <FieldArray name="job_experience">
              {({ push, remove }) => (
                <div className="p-4 md:p-6 bg-white border border-primary-40 rounded-2xl">
                  <h3 className="mb-4 text-Medium-Title-Large text-neutral-40">Job Experience</h3>
                  {values.job_experience.map((exp, index) => (
                    <div key={index} className="space-y-4 border-b pb-4 mb-4">
                      <div className="flex flex-col md:flex-row gap-4">
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`job_experience[${index}].job_title`} label="Job Title" />
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`job_experience[${index}].employment_type`} label="Employment Type" as="select">
                          <option value="">Select Type</option>
                          <option value="full_time">Full-time</option>
                          <option value="part_time">Part-time</option>
                          <option value="contract">Contract</option>
                        </TextInput>
                      </div>
                      <div className="flex flex-col md:flex-row gap-4">
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`job_experience[${index}].company`} label="Company" />
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`job_experience[${index}].location`} label="Location" />
                      </div>
                      <div className="flex flex-col md:flex-row gap-4">
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`job_experience[${index}].start_date`} label="Start Date" />
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`job_experience[${index}].end_date`} label="End Date" />
                      </div>
                      <ChipInput
                        label="Skills"
                        name={`job_experience[${index}].skills`}
                        values={exp.skills}
                        setFieldValue={setFieldValue}
                        index={index}
                      />
                      <TextArea className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`job_experience[${index}].job_description`} label="Job Description" />

                      {index > 0 && (
                        <button type="button" onClick={() => remove(index)} className="flex w-fit items-center gap-1 rounded-full border border-secondary-40 px-4 py-2 text-secondary-40 transition hover:bg-secondary-40 hover:text-white">
                          Remove Experience
                        </button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      push({
                        job_title: "",
                        employment_type: "",
                        company: "",
                        location: "",
                        start_date: "",
                        end_date: "",
                        job_description: "",
                        skills: [],
                      })
                    }
                    className="flex items-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add Experience
                  </Button>
                </div>
              )}
            </FieldArray>

            {/* Education */}
            <FieldArray name="education">
              {({ push, remove }) => (
                <div className="p-4 md:p-6 bg-white border border-primary-40 rounded-2xl">
                  <h3 className="mb-4 text-Medium-Title-Large text-neutral-40">Education</h3>
                  {values.education.map((edu, index) => (
                    <div key={index} className="space-y-4 border-b pb-4 mb-4">
                      <div className="flex flex-col md:flex-row gap-4">
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`education[${index}].university`} label="University" />
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`education[${index}].degree`} label="Degree" />
                      </div>
                      <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`education[${index}].field_of_study`} label="Field of Study" />
                      <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`education[${index}].grade`} label="Grade" />
                      <div className="flex flex-col md:flex-row gap-4">
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`education[${index}].start_date`} label="Start Date" />
                        <TextInput className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]" name={`education[${index}].end_date`} label="End Date" />
                      </div>
                      <label className="inline-flex items-center space-x-2">
                        <input
                          type="checkbox"
                          name={`education[${index}].currently_in_school`}
                          checked={edu.currently_in_school}
                          onChange={(e) =>
                            setFieldValue(
                              `education[${index}].currently_in_school`,
                              e.target.checked
                            )
                          }
                        />
                        <span>Currently in school</span>
                      </label>

                      {index > 0 && (
                        <button type="button" onClick={() => remove(index)} className="flex w-fit items-center gap-1 rounded-full border border-secondary-40 px-4 py-2 text-secondary-40 transition hover:bg-secondary-40 hover:text-white">
                          Remove Education
                        </button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      push({
                        university: "",
                        degree: "",
                        field_of_study: "",
                        grade: "",
                        currently_in_school: false,
                        start_date: "",
                        end_date: "",
                      })
                    }
                    className="flex items-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add Education
                  </Button>
                </div>
              )}
            </FieldArray>

            <Button type="submit" className="w-full md:w-auto">
              Save Changes
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EditResume;
