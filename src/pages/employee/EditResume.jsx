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
  useUpdateProfileMutation,
  useCreateExperienceMutation,
  useDeleteExperienceMutation,
  useDeleteEducationMutation,
  useCreateEducationMutation
} from "../../redux/profileSlice";
import Loading from "../../components/Loading";
import { ChipInput } from "./EditEmployeeprofile";
import { toast } from "react-toastify";


const EditResume = ({ profileData }) => {
  const { data: experienceData, isLoading: isExpLoading, refetch: refetchExperiences } = useGetJobExperienceQuery();
  const { data: educationData, isLoading: isEduLoading, refetch: refetchEducation  } = useGetEducationQuery();
  const [createExperience] = useCreateExperienceMutation();
  const [updateExperience] = useUpdateExperienceMutation();
  const [deleteExperience] = useDeleteExperienceMutation();
  const [createEducation] = useCreateEducationMutation();
  const [updateEducation] = useUpdateEducationMutation();
  const [deleteEducation] = useDeleteEducationMutation();
  const [updateProfile] = useUpdateProfileMutation();

  if (isExpLoading || isEduLoading) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }
  const validationSchema = Yup.object().shape({
    name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().required("Phone number is required"),
    bio: Yup.string().required("Bio is required"),
    current_role: Yup.string().required("Current role is required"),
    website: Yup.string().url("Invalid URL").nullable(),

    skills: Yup.array().of(Yup.string()).nullable(),

    job_experience: Yup.array().of(
      Yup.object().shape({
        job_title: Yup.string().required("Job title is required"),
        company: Yup.string().required("Company name is required"),
        start_date: Yup.date().required("Start date is required"),
        end_date: Yup.date().nullable(),
        job_description: Yup.string().required("Job description is required"),
        currently_working_here: Yup.boolean(),
      }),
    ),

    education: Yup.array().of(
      Yup.object().shape({
        university: Yup.string().required("University is required"),
        degree: Yup.string().required("Degree is required"),
        field_of_study: Yup.string().required("Field of study is required"),
        end_date: Yup.date().nullable(),
        currently_in_school: Yup.boolean(),
      }),
    ),
  });

  return (
    <div className="flex w-full flex-col gap-4 py-4 md:gap-5">
      <div className="flex flex-col gap-2 md:w-fit">
        <h2 className="text-Semi-bold-Title-Large text-primary-10">
          Edit Profile
        </h2>
        <p className="text-Regular-Body-Small text-neutral-40 md:text-Regular-Body-Large">
          Your profile is the first thing employers see.
          <br />
          Keep it up-to-date to increase your chance of being hired.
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
            ? experienceData.map((exp) => ({
              ...exp,
              currently_working: exp.currently_working ?? false,
            }))
            : [
              {
                job_title: "",
                employment_type: "",
                company: "",
                location: "",
                start_date: "",
                end_date: "",
                job_description: "",
                skills: "",
                currently_working: false,
              },
            ],

          education: educationData?.length
            ? educationData.map((edu) => ({
              university: edu.university,
              degree: edu.degree,
              field_of_study: edu.field_of_study,
              grade: edu.grade,
              currently_in_school: edu.currently_in_school ?? false,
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
        onSubmit={async (values, { setSubmitting }) => {
          const formattedSkills = Array.isArray(values.skills)
            ? values.skills.join(", ")
            : values.skills;
          try {
            // 1. Update basic profile info
            await updateProfile({
              name: values.name,
              last_name: values.last_name,
              email: values.email,
              phone: values.phone,
              current_role: values.current_role || null,
              bio: values.bio || null,
            }).unwrap();
            // 2. Handle Job Experiences
            const originalExpIds = experienceData?.map(exp => exp.id) || [];
            const currentExpIds = values.job_experience
              .map(exp => exp.id)
              .filter(Boolean);

            // Find experiences that were deleted
            const deletedExpIds = originalExpIds.filter(id => !currentExpIds.includes(id));

            // Delete removed experiences
            for (const id of deletedExpIds) {
              await deleteExperience(id).unwrap();
            }
            // Create/Update remaining experiences
            for (const exp of values.job_experience) {
              const payload = {
                ...exp,
                skills: formattedSkills,
              };

              if (exp.id) {
                // Update existing experience
                await updateExperience({ id: exp.id, ...payload }).unwrap();
              } else {
                // Create new experience
                await createExperience(payload).unwrap();
              }

            }

            // 3. Handle Education
            const originalEduIds = educationData?.map(edu => edu.id) || [];
            const currentEduIds = values.education
              .map(edu => edu.id)
              .filter(Boolean);

            // Find education entries that were deleted
            const deletedEduIds = originalEduIds.filter(id => !currentEduIds.includes(id));

            // Delete removed education
            for (const id of deletedEduIds) {
              await deleteEducation(id).unwrap();
            }

            // Create/Update remaining education
            for (const edu of values.education) {
              if (edu.id) {
                // Update existing education
                await updateEducation({ id: edu.id, ...edu }).unwrap();
              } else {
                // Create new education
                await createEducation(edu).unwrap();
              }
            }

            toast.success("Profile updated successfully!");
            await Promise.all([
              refetchExperiences(),
              refetchEducation()
            ]);

            window.location.reload();
          } catch (error) {
            console.error("Error updating resume:", error);
            toast.error(
              error.data?.message ||
              "An error occurred while updating your resume. Please try again.",
            );
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ values, errors, touched, setFieldValue }) => (
          <Form className="w-full space-y-6">
            {/* Personal Info */}
            <div className="rounded-2xl border border-primary-40 bg-white p-4 md:p-6">
              <h3 className="mb-4 text-Medium-Title-Large text-neutral-40">
                Personal Information
              </h3>
              <div className="space-y-4">
                <div className="flex flex-col gap-4 md:flex-row">
                  <TextInput
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    label="First Name"
                    name="name"
                    placeholder="Andrew"
                    error={touched.name && errors.name}
                  />
                  <TextInput
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    label="Last Name"
                    name="last_name"
                    placeholder="Smith"
                    error={touched.last_name && errors.last_name}
                  />
                </div>
                <div className="flex flex-col gap-4 md:flex-row">
                  <TextInput
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    label="Email"
                    name="email"
                    placeholder="email@example.com"
                    error={touched.email && errors.email}
                  />
                  <TextInput
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    label="Phone"
                    name="phone"
                    placeholder="+123 456 7890"
                    error={touched.phone && errors.phone}
                  />
                </div>
                <TextInput
                  className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                  label="Current Role"
                  name="current_role"
                  error={touched.current_role && errors.current_role}
                />
                <TextArea
                  className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                  label="Bio"
                  name="bio"
                  error={touched.bio && errors.bio}
                />
              </div>
            </div>

            {/* Job Experience */}
            <FieldArray name="job_experience">
              {({ push, remove }) => (
                <div className="rounded-2xl border border-primary-40 bg-white p-4 md:p-6">
                  <h3 className="mb-4 text-Medium-Title-Large text-neutral-40">
                    Job Experience
                  </h3>
                  {values.job_experience.map((exp, index) => (
                    <div key={index} className="mb-4 space-y-4 border-b pb-4">
                      <div className="flex flex-col gap-4 md:flex-row">
                        <TextInput
                          className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                          name={`job_experience[${index}].job_title`}
                          label="Job Title"
                        />
                        <TextInput
                          className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                          name={`job_experience[${index}].employment_type`}
                          label="Employment Type"
                          as="select"
                        >
                          <option value="">Select Type</option>
                          <option value="full_time">Full-time</option>
                          <option value="part_time">Part-time</option>
                          <option value="contract">Contract</option>
                        </TextInput>
                      </div>
                      <div className="flex flex-col gap-4 md:flex-row">
                        <TextInput
                          className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                          name={`job_experience[${index}].company`}
                          label="Company"
                        />
                        <TextInput
                          className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                          name={`job_experience[${index}].location`}
                          label="Location"
                        />
                      </div>
                      <div className="flex flex-col gap-4 md:flex-row">
                        <TextInput
                          type="date"
                          name={`job_experience[${index}].start_date`}
                          label="Start Date"
                          error={
                            touched?.job_experience?.[index]?.start_date &&
                            errors?.job_experience?.[index]?.start_date
                          }
                        />

                        <TextInput
                          type="date"
                          name={`job_experience[${index}].end_date`}
                          label="End Date"
                          error={
                            touched?.job_experience?.[index]?.end_date &&
                            errors?.job_experience?.[index]?.end_date
                          }
                        />
                      </div>
                      <ChipInput
                        label="Skills"
                        name={`job_experience[${index}].skills`}
                        values={exp.skills || []}
                        setFieldValue={setFieldValue}
                        maxItems={5}
                      />
                      <TextArea
                        className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                        name={`job_experience[${index}].job_description`}
                        label="Job Description"
                      />
                      <label className="inline-flex items-center space-x-2">
                        <input
                          type="checkbox"
                          name={`job_experience[${index}].currently_working`}
                          checked={exp.currently_working}
                          onChange={(e) =>
                            setFieldValue(
                              `job_experience[${index}].currently_working`,
                              e.target.checked,
                            )
                          }
                        />
                        <span>Currently working here</span>
                      </label>
                      {index > 0 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="flex w-fit items-center gap-1 rounded-full border border-secondary-40 px-4 py-2 text-secondary-40 transition hover:bg-secondary-40 hover:text-white"
                        >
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
                <div className="rounded-2xl border border-primary-40 bg-white p-4 md:p-6">
                  <h3 className="mb-4 text-Medium-Title-Large text-neutral-40">
                    Education
                  </h3>
                  {values.education.map((edu, index) => (
                    <div key={index} className="mb-4 space-y-4 border-b pb-4">
                      <div className="flex flex-col gap-4 md:flex-row">
                        <TextInput
                          className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                          name={`education[${index}].university`}
                          label="University"
                        />
                        <TextInput
                          className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                          name={`education[${index}].degree`}
                          label="Degree"
                        />
                      </div>
                      <TextInput
                        className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                        name={`education[${index}].field_of_study`}
                        label="Field of Study"
                      />
                      <TextInput
                        className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                        name={`education[${index}].grade`}
                        label="Grade"
                      />
                      <div className="flex flex-col gap-4 md:flex-row">
                        <TextInput
                          type="date"
                          name={`education[${index}].start_date`}
                          label="Start Date"
                          error={
                            touched?.education?.[index]?.start_date &&
                            errors?.education?.[index]?.start_date
                          }
                        />

                        <TextInput
                          type="date"
                          name={`education[${index}].end_date`}
                          label="End Date"
                          error={
                            touched?.education?.[index]?.end_date &&
                            errors?.education?.[index]?.end_date
                          }
                        />
                      </div>
                      <label className="inline-flex items-center space-x-2">
                        <input
                          type="checkbox"
                          name={`education[${index}].currently_in_school`}
                          checked={edu.currently_in_school}
                          onChange={(e) =>
                            setFieldValue(
                              `education[${index}].currently_in_school`,
                              e.target.checked,
                            )
                          }
                        />
                        <span>Currently in school</span>
                      </label>

                      {index > 0 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="flex w-fit items-center gap-1 rounded-full border border-secondary-40 px-4 py-2 text-secondary-40 transition hover:bg-secondary-40 hover:text-white"
                        >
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
