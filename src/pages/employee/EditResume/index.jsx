/* eslint-disable react/prop-types */
import { TextArea, TextInput } from "../../../components/InputField";
import { Formik, Form, FieldArray } from "formik";
import {
  Briefcase,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  User,
} from "lucide-react";
import Button from "../../../components/Button";
import {
  useGetJobExperienceQuery,
  useUpdateExperienceMutation,
  useUpdateEducationMutation,
  useGetEducationQuery,
  useUpdateProfileMutation,
  useCreateExperienceMutation,
  useDeleteExperienceMutation,
  useDeleteEducationMutation,
  useCreateEducationMutation,
} from "../../../redux/profileSlice";
import Loading from "../../../components/Loading";
import { ChipInput } from "../EditEmployeeprofile";
import { toast } from "react-toastify";
import { validationSchema } from "./validation";
import {
  EDIT_RESUME_FIELD_LABELS,
  formatValidationToastMessage,
  touchAllErrorFields,
} from "../../../utils/formValidationToast";
import {
  defaultExperienceItem,
  defaultEducationItem,
  DEGREE_OPTIONS,
  GRADE_OPTIONS,
  LOCATION_OPTIONS,
} from "./constants";

/** API may return comma-separated string; ChipInput needs string[]. */
const skillsToArray = (skills) => {
  if (Array.isArray(skills)) return skills.map((s) => String(s).trim()).filter(Boolean);
  if (typeof skills === "string" && skills.trim())
    return skills.split(",").map((s) => s.trim()).filter(Boolean);
  return [];
};

const formatSkillsForApi = (skills) => {
  if (Array.isArray(skills)) return skills.filter(Boolean).join(", ");
  if (typeof skills === "string") return skills.trim();
  return "";
};

const buildEducationPayload = (edu) => {
  const payload = { ...edu };
  if (!String(payload.start_date ?? "").trim()) {
    delete payload.start_date;
  }
  if (payload.currently_in_school || !String(payload.end_date ?? "").trim()) {
    delete payload.end_date;
  }
  return payload;
};

/** Profile API expects both `skill_items` (array) and `skills` (comma string). */
const MAX_PROFILE_SKILLS = 5;
const aggregateSkillItemsFromExperience = (jobExperience) => {
  const seen = new Set();
  const list = [];
  for (const exp of jobExperience || []) {
    for (const s of skillsToArray(exp?.skills)) {
      const key = s.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push(s);
        if (list.length >= MAX_PROFILE_SKILLS) return list;
      }
    }
  }
  return list;
};

const EditResume = ({ profileData, setSelectedTab }) => {
  const {
    data: experienceData,
    isLoading: isExpLoading,
    refetch: refetchExperiences,
  } = useGetJobExperienceQuery();
  const {
    data: educationData,
    isLoading: isEduLoading,
    refetch: refetchEducation,
  } = useGetEducationQuery();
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

  return (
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
                skills: skillsToArray(exp.skills),
              }))
            : [{ ...defaultExperienceItem }],
          education: educationData?.length
            ? educationData.map((edu) => ({
                id: edu.id,
                university: edu.university,
                degree: edu.degree,
                field_of_study: edu.field_of_study,
                grade: edu.grade,
                currently_in_school: edu.currently_in_school ?? false,
                start_date: edu.start_date,
                end_date: edu.end_date,
              }))
            : [{ ...defaultEducationItem }],
        }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const skillItems = aggregateSkillItemsFromExperience(
              values.job_experience,
            );
            await updateProfile({
              name: values.name,
              last_name: values.last_name,
              email: values.email,
              phone: values.phone,
              current_role: values.current_role || null,
              bio: values.bio || null,
              skill_items: skillItems,
              skills: skillItems.join(", "),
            }).unwrap();
            const originalExpIds = experienceData?.map((exp) => exp.id) || [];
            const currentExpIds = values.job_experience
              .map((exp) => exp.id)
              .filter(Boolean);
            const deletedExpIds = originalExpIds.filter(
              (id) => !currentExpIds.includes(id),
            );
            for (const id of deletedExpIds) {
              await deleteExperience(id).unwrap();
            }
            for (const exp of values.job_experience) {
              const skillArr = skillsToArray(exp.skills);
              const payload = {
                ...exp,
                skills: formatSkillsForApi(exp.skills),
                skill_items: skillArr,
              };
              if (exp.id) {
                await updateExperience({ id: exp.id, ...payload }).unwrap();
              } else {
                await createExperience(payload).unwrap();
              }
            }
            const originalEduIds = educationData?.map((edu) => edu.id) || [];
            const currentEduIds = values.education
              .map((edu) => edu.id)
              .filter(Boolean);
            const deletedEduIds = originalEduIds.filter(
              (id) => !currentEduIds.includes(id),
            );
            for (const id of deletedEduIds) {
              await deleteEducation(id).unwrap();
            }
            for (const edu of values.education) {
              const payload = buildEducationPayload(edu);
              if (edu.id) {
                await updateEducation({ id: edu.id, ...payload }).unwrap();
              } else {
                await createEducation(payload).unwrap();
              }
            }
            toast.success("Profile updated successfully!");
            await Promise.all([refetchExperiences(), refetchEducation()]);
            setTimeout(() => setSelectedTab(0), 2000);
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
        {({
          values,
          errors,
          touched,
          setFieldValue,
          validateForm,
          setTouched,
          submitForm,
          isSubmitting,
        }) => (
          <Form className="flex w-full flex-col gap-12">
            {/* Figma 6086:33679 — white panel: header + sections */}
            <div className="flex flex-col gap-8 rounded-lg bg-white p-4 md:p-6">
              <header className="w-full border-b-[0.5px] border-solid border-black pb-4">
                <h1 className="text-Semi-bold-Headline-Small text-primary-10">
                  Edit Profile
                </h1>
                <p className="mt-1 w-full text-Regular-Body-Large tracking-wide text-neutral-40">
                  Your profile is the first thing employers see. Keeping it
                  up-to-date increases your chance of being hired.
                </p>
              </header>

              <div className="flex flex-col gap-6">
            {/* Figma 938:25127 — Personal Information (row dividers + lead icons) */}
            <div className="overflow-hidden rounded-3xl border border-primary-60 bg-white p-6">
              <h2 className="mb-2 text-Medium-Title-Large text-neutral-20">
                Personal Information
              </h2>
              <div className="flex flex-col">
                <div className="border-b border-neutral-90 pb-4 pt-3">
                  <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-8">
                    <TextInput
                      variant="inline"
                      leadingIcon={<User strokeWidth={1.5} />}
                      requiredMark
                      label="First Name"
                      name="name"
                      placeholder="Andrew"
                    />
                    <TextInput
                      variant="inline"
                      leadingIcon={<User strokeWidth={1.5} />}
                      requiredMark
                      label="Last Name"
                      name="last_name"
                      placeholder="Smith"
                    />
                  </div>
                </div>
                <div className="border-b border-neutral-90 pb-4 pt-5">
                  <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-8">
                    <TextInput
                      variant="inline"
                      leadingIcon={<Mail strokeWidth={1.5} />}
                      label="Email"
                      name="email"
                      placeholder="email@example.com"
                    />
                    <TextInput
                      variant="inline"
                      leadingIcon={<Phone strokeWidth={1.5} />}
                      label="Phone Number"
                      name="phone"
                      placeholder="+123 456 7890"
                    />
                  </div>
                </div>
                <div className="border-b border-neutral-90 pb-4 pt-5">
                  <TextInput
                    variant="inline"
                    leadingIcon={<Briefcase strokeWidth={1.5} />}
                    label="Current Role"
                    name="current_role"
                    placeholder="Architect"
                  />
                </div>
                <div className="pt-5">
                  <TextArea
                    variant="inline"
                    label="Biography"
                    name="bio"
                    footer={
                      <>
                        <div className="mt-3 border-b border-neutral-90" />
                        <p className="mt-2 text-right text-Regular-Body-Small text-neutral-50">
                          Maximum of 1000 words
                        </p>
                      </>
                    }
                  />
                </div>
              </div>
            </div>

            <FieldArray name="job_experience">
              {({ push, remove }) => (
                <div className="overflow-hidden rounded-3xl border border-primary-60 bg-white p-6">
                  <h2 className="mb-2 text-Medium-Title-Large text-neutral-20">
                    Job Experience
                  </h2>
                  <div className="flex flex-col">
                    {values.job_experience.map((exp, index) => (
                      <div
                        key={index}
                        className={
                          index > 0
                            ? "mt-5 border-t border-neutral-90 pt-5"
                            : ""
                        }
                      >
                        <div
                          className={`border-b border-neutral-90 pb-4 ${index === 0 ? "pt-3" : "pt-0"}`}
                        >
                          <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-8">
                            <TextInput
                              variant="inline"
                              name={`job_experience[${index}].job_title`}
                              label="Job Title"
                              placeholder="e.g. Structural Engineer"
                            />
                            <TextInput
                              variant="inline"
                              name={`job_experience[${index}].employment_type`}
                              label="Employment Type"
                              as="select"
                            >
                              <option value="">Select Type</option>
                              <option value="full_time">Full-Time</option>
                              <option value="part_time">Part-Time</option>
                              <option value="contract">Contract</option>
                            </TextInput>
                          </div>
                        </div>
                        <div className="border-b border-neutral-90 pb-4 pt-5">
                          <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-8">
                            <TextInput
                              variant="inline"
                              name={`job_experience[${index}].company`}
                              label="Company Name"
                              placeholder="Company"
                            />
                            <TextInput
                              variant="inline"
                              leadingIcon={<MapPin strokeWidth={1.5} />}
                              name={`job_experience[${index}].location`}
                              label="Location"
                              as="select"
                            >
                              <option value="">Select state</option>
                              {LOCATION_OPTIONS.map((state) => (
                                <option key={state.value} value={state.value}>
                                  {state.label}
                                </option>
                              ))}
                            </TextInput>
                          </div>
                        </div>
                        <div className="border-b border-neutral-90 py-3">
                          <label className="flex cursor-pointer items-center gap-3">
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
                              className="size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-neutral-30 bg-white checked:border-primary-40 checked:bg-primary-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40/30 focus-visible:ring-offset-2"
                            />
                            <span className="text-Regular-Body-Medium text-neutral-30">
                              I am currently working in this role.
                            </span>
                          </label>
                        </div>
                        <div className="border-b border-neutral-90 pb-4 pt-5">
                          <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-8">
                            <TextInput
                              variant="inline"
                              type="date"
                              name={`job_experience[${index}].start_date`}
                              label="Start Date"
                            />
                            <TextInput
                              variant="inline"
                              type="date"
                              name={`job_experience[${index}].end_date`}
                              label="End Date"
                            />
                          </div>
                        </div>
                        <div className="pt-5">
                          <ChipInput
                            variant="resume"
                            label="Skills"
                            name={`job_experience[${index}].skills`}
                            values={exp.skills || []}
                            setFieldValue={setFieldValue}
                            maxItems={5}
                          />
                        </div>
                        <div className="pt-5">
                          <TextArea
                            variant="inline"
                            name={`job_experience[${index}].job_description`}
                            label="Job Description"
                            footer={
                              <>
                                <div className="mt-3 border-b border-neutral-90" />
                                <p className="mt-2 text-right text-Regular-Body-Small text-neutral-50">
                                  Maximum of 1000 words
                                </p>
                              </>
                            }
                          />
                        </div>
                      </div>
                    ))}
                    <div className="mt-4 flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        onClick={() => push({ ...defaultExperienceItem })}
                        className="flex w-fit items-center gap-2 text-Regular-Body-Medium text-neutral-30 transition-colors hover:text-primary-40"
                      >
                        <Plus className="size-5 shrink-0" strokeWidth={1.75} />
                        Add Experience
                      </button>
                      {values.job_experience.length > 1 ? (
                        <button
                          type="button"
                          onClick={() =>
                            remove(values.job_experience.length - 1)
                          }
                          className="flex w-fit items-center gap-2 text-Regular-Body-Medium text-neutral-30 transition-colors hover:text-primary-40"
                        >
                          <Minus
                            className="size-5 shrink-0"
                            strokeWidth={1.75}
                          />
                          Remove Experience
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              )}
            </FieldArray>

            <FieldArray name="education">
              {({ push, remove }) => (
                <div className="overflow-hidden rounded-3xl border border-neutral-70 bg-white p-6">
                  <h2 className="mb-2 text-Medium-Title-Large text-neutral-20">
                    Education
                  </h2>
                  <div className="flex flex-col">
                    {values.education.map((edu, index) => (
                      <div
                        key={index}
                        className={
                          index > 0
                            ? "mt-5 border-t border-neutral-90 pt-5"
                            : ""
                        }
                      >
                        {/* University + Degree */}
                        <div className="border-b border-neutral-90 pb-4">
                          <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-8">
                          <TextInput
                            variant="inline"
                            name={`education[${index}].university`}
                            label="University"
                          />
                          <TextInput
                            variant="inline"
                            name={`education[${index}].degree`}
                            label="Degree"
                            as="select"
                          >
                            <option value="">Select degree type</option>
                            {DEGREE_OPTIONS.map((degree) => (
                              <option key={degree.value} value={degree.value}>
                                {degree.label}
                              </option>
                            ))}
                          </TextInput>
                        </div>
                        </div>

                        {/* Field of Study + Grade */}
                        <div className="border-b border-neutral-90 pb-4 pt-5">
                          <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-8">
                          <TextInput
                            variant="inline"
                            name={`education[${index}].field_of_study`}
                            label="Field of Study"
                          />
                          <TextInput
                            variant="inline"
                            name={`education[${index}].grade`}
                            label="Grade"
                            as="select"
                          >
                            <option value="">Select grade type</option>
                            {GRADE_OPTIONS.map((grade) => (
                              <option key={grade.value} value={grade.value}>
                                {grade.label}
                              </option>
                            ))}
                          </TextInput>
                        </div>
                        </div>

                        {/* Currently in school */}
                        <div className="border-b border-neutral-90 py-4">
                          <label className="flex cursor-pointer items-center gap-4">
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
                              className="size-4 shrink-0 cursor-pointer appearance-none rounded-full border border-neutral-30 bg-white checked:border-primary-40 checked:bg-primary-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-40/30 focus-visible:ring-offset-2"
                            />
                            <span className="text-Regular-Body-Medium text-neutral-30">
                              I am currently in school
                            </span>
                          </label>
                        </div>

                        {/* Start + End Dates */}
                        <div className="pt-5">
                          <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-8">
                          <TextInput
                            type="date"
                            variant="inline"
                            name={`education[${index}].start_date`}
                            label="Start Date"
                            error={
                              touched?.education?.[index]?.start_date &&
                              errors?.education?.[index]?.start_date
                            }
                          />
                          <TextInput
                            type="date"
                            variant="inline"
                            name={`education[${index}].end_date`}
                            label="End Date"
                            error={
                              touched?.education?.[index]?.end_date &&
                              errors?.education?.[index]?.end_date
                            }
                          />
                        </div>
                        </div>
                      </div>
                    ))}
                    <div className="mt-4 flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        onClick={() => push({ ...defaultEducationItem })}
                        className="flex w-fit items-center gap-2 text-Regular-Body-Medium text-neutral-30 transition-colors hover:text-primary-40"
                      >
                        <Plus className="size-5 shrink-0" strokeWidth={1.75} />
                        Add Education
                      </button>
                      {values.education.length > 1 ? (
                        <button
                          type="button"
                          onClick={() =>
                            remove(values.education.length - 1)
                          }
                          className="flex w-fit items-center gap-2 text-Regular-Body-Medium text-neutral-30 transition-colors hover:text-primary-40"
                        >
                          <Minus
                            className="size-5 shrink-0"
                            strokeWidth={1.75}
                          />
                          Remove Education
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              )}
            </FieldArray>
              </div>
            </div>

            {/* Figma 938:25292 — full-width primary pill below white panel */}
            <Button
              type="button"
              disabled={isSubmitting}
              onClick={async () => {
                const formErrors = await validateForm();
                if (Object.keys(formErrors).length > 0) {
                  touchAllErrorFields(formErrors, setTouched);
                  toast.error(
                    formatValidationToastMessage(
                      formErrors,
                      EDIT_RESUME_FIELD_LABELS,
                    ),
                  );
                  return;
                }
                await submitForm();
              }}
              className="!w-full rounded-full !border-primary-40 !bg-primary-40 !py-3 !text-Medium-Body-Large !text-white hover:!bg-primary-30 hover:!text-white"
            >
              Save Changes
            </Button>
          </Form>
        )}
      </Formik>
  );
};

export default EditResume;
