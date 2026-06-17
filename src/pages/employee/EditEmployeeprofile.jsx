/* eslint-disable react/prop-types */
import { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import Button from "../../components/Button";
import { TextInput } from "../../components/InputField";
import { Upload, Plus, Info, X } from "lucide-react";
import {
  useUpdateProfileMutation,
  useUploadProfilePhotoMutation,
} from "../../redux/profileSlice";
import {
  getApiErrorToastMessage,
  getApiSuccessToastMessage,
} from "../../utils/authApiToast";
import {
  EDIT_PROFILE_FIELD_LABELS,
  formatValidationToastMessage,
  touchAllErrorFields,
} from "../../utils/formValidationToast";

const EDIT_PROFILE_PLACEHOLDER_IMAGE = "/images/editProfile_avater.svg";

function hasProfilePhoto(selectedFile, profilePhoto) {
  if (selectedFile) return true;
  return String(profilePhoto ?? "").trim() !== "";
}

/** Same pill height for skills & certifications (edit + resume). */
const CHIP_BADGE_CLASS =
  "inline-flex h-9 max-w-full min-w-0 items-center gap-1.5 rounded-full bg-primary-40 px-3.5 text-sm font-medium leading-tight text-white transition-colors duration-200 hover:bg-primary-30";

export const ChipInput = ({
  label,
  name,
  values,
  setFieldValue,
  maxItems,
  variant = "default",
}) => {
  const [inputValue, setInputValue] = useState("");
  const list = Array.isArray(values)
    ? values
    : typeof values === "string" && values.trim()
      ? values.split(",").map((s) => s.trim()).filter(Boolean)
      : [];

  // Handle adding a new chip; only add if trimmed value exists and maxItems not exceeded.
  const handleAdd = (e) => {
    e.preventDefault();
    const underMax = maxItems == null || list.length < maxItems;
    if (inputValue.trim() && underMax) {
      setFieldValue(name, [...list, inputValue.trim()]);
      setInputValue("");
    }
  };

  // Handle removing a chip by filtering the array.
  const handleRemove = (index) => {
    setFieldValue(
      name,
      list.filter((_, i) => i !== index),
    );
  };

  if (variant === "resume") {
    return (
      <div className="flex w-full flex-col gap-[0.4rem]">
        <label className="font-inter text-[14px] font-normal leading-[150%] text-neutral-60">
          {label}
          {maxItems != null ? (
            <span className="text-Regular-Body-Small text-neutral-50">
              {" "}
              (max {maxItems})
            </span>
          ) : null}
        </label>
        <div className="border-b border-neutral-90 pb-4">
          <div className="flex flex-wrap items-end gap-2 gap-y-3">
            {list.map((item, index) => (
              <span key={index} className={CHIP_BADGE_CLASS}>
                <span className="min-w-0 max-w-[14rem] truncate" title={item}>
                  {item}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${item}`}
                  className="flex size-6 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/20"
                  onClick={() => handleRemove(index)}
                >
                  <X size={14} className="shrink-0" strokeWidth={2} />
                </button>
              </span>
            ))}
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAdd(e);
                }
              }}
              placeholder="Add skill"
              className="min-h-[2.25rem] min-w-[6rem] flex-1 border-0 bg-transparent py-1.5 font-inter text-[0.875rem] font-medium leading-normal text-[#5F5F5F] outline-none placeholder:text-[0.875rem] placeholder:font-medium placeholder:leading-normal placeholder:text-[#5F5F5F]"
            />
            <button
              type="button"
              onClick={handleAdd}
              disabled={maxItems != null && list.length >= maxItems}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-primary-40 px-3 py-1.5 text-Medium-Body-Small text-primary-40 transition-colors hover:bg-primary-40 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add Skills
              <Plus size={16} className="shrink-0" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <label className="text-md flex gap-1 font-semibold text-black/50">
        {label}
        {maxItems && (
          <span className="flex items-center gap-1 text-sm font-medium text-black/20">
            (max.{maxItems})
            <Info size={16} className="inline-block" />
          </span>
        )}
      </label>
      <div className="mt-1 flex flex-col gap-2 md:flex-row">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={`Add ${label.toLowerCase()}`}
          className="flex-grow rounded border border-gray-300 px-3 py-2 font-inter text-[0.875rem] font-medium leading-normal text-[#5F5F5F] placeholder:text-[0.875rem] placeholder:font-medium placeholder:leading-normal placeholder:text-[#5F5F5F]"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="flex w-full items-center justify-center gap-1 rounded-full border border-primary-40 px-4 py-2 text-primary-40 transition-colors duration-200 hover:!bg-primary-40 hover:text-white md:w-fit md:justify-start"
        >
          Add {label} <Plus size={16} className="shrink-0" />
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {list.length > 0 ? (
          list.map((item, index) => (
            <span key={index} className={CHIP_BADGE_CLASS}>
              <span className="min-w-0 max-w-[14rem] truncate" title={item}>
                {item}
              </span>
              <button
                type="button"
                aria-label={`Remove ${item}`}
                className="flex size-6 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/20"
                onClick={() => handleRemove(index)}
              >
                <X size={14} className="shrink-0" strokeWidth={2} />
              </button>
            </span>
          ))
        ) : (
          <p className="mt-2 text-sm italic text-neutral-400">
            No {label.toLowerCase()} added yet.
          </p>
        )}
      </div>
    </div>
  );
};

const EditEmployerprofile = ({ setEditprofile, profileData }) => {
  const [updateProfile] = useUpdateProfileMutation();
  const [uploadProfilePhoto] = useUploadProfilePhotoMutation();
  // For handling a locally selected file for the profile image.
  const [selectedFile, setSelectedFile] = useState(null);
  const [photoError, setPhotoError] = useState(false);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().required("Phone number is required"),
    current_role: Yup.string().required("Current role is required"),
    can_start_immediately: Yup.string().required("This field is required"),
    years_of_experience: Yup.number().required("This field is required"),
    skill_items: Yup.array().max(5, "Max 5 skills allowed"),
    certification_items: Yup.array().max(3, "Max 3 certifications allowed"),
  });

  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1rem] rounded-[1rem] border border-neutral-80 bg-[#F8FAF3] p-[1rem] md:p-[1.5rem]">
      {/* Profile photo section — same shell as profile preview header card */}
      <div
        className={`flex w-full flex-col items-center gap-4 rounded-xl bg-white p-4 md:flex-row md:items-center md:gap-6 md:p-6 ${
          photoError ? "ring-2 ring-red-400" : ""
        }`}
      >
        <div className="relative flex-shrink-0 md:self-start">
          <img
            src={
              selectedFile
                ? URL.createObjectURL(selectedFile)
                : profileData?.photo || EDIT_PROFILE_PLACEHOLDER_IMAGE
            }
            className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
            alt="Profile"
          />
          <label className="absolute -bottom-2 right-0 cursor-pointer rounded-full bg-white p-1.5 shadow-md sm:p-2">
            <Upload className="h-5 w-5 text-primary-40 sm:h-6 sm:w-6" />
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                if (e.currentTarget.files) {
                  if (e.currentTarget.files[0].size > 1000000) {
                    toast.error("Image too large");
                  } else {
                    setSelectedFile(e.target.files[0]);
                    setPhotoError(false);
                  }
                }
              }}
              accept="image/*"
            />
          </label>
        </div>
        <div className="text-center md:text-left">
          <h2 className="mb-1 text-lg font-semibold sm:mb-2 sm:text-xl">
            Profile Photo
          </h2>
          <p className="mb-3 text-sm text-gray-500 sm:mb-4 sm:text-base">
            Add a professional profile photo to stand out.
          </p>
          {selectedFile && (
            <p className="max-w-[200px] truncate text-xs text-primary-40 sm:text-sm md:max-w-none">
              Selected: {selectedFile.name}
            </p>
          )}
          {photoError && (
            <p className="text-sm text-red-500">Profile photo is required</p>
          )}
        </div>
      </div>

      {/* Formik form for updating profile details */}
      <Formik
        // Set initial values for all the fields as required by the API.
        initialValues={{
          name: profileData.name || "",
          last_name: profileData.last_name || "",
          email: profileData.email || "",
          phone: profileData.phone || "",
          employee_skill_category: profileData.employee_skill_category || "",
          job: profileData.job || "",
          industry: profileData.industry || "",
          company_name: profileData.company_name || "",
          company_description: profileData.company_description || "",
          website: profileData.website || "",
          company_size: profileData.company_size || "",
          location: profileData.location || "",
          linkedin: profileData.linkedin || "",
          twitter: profileData.twitter || "",
          facebook: profileData.facebook || "",
          get_interview_reminders: profileData.get_interview_reminders,
          get_job_alerts: profileData.get_job_alerts,
          get_application_updates: profileData.get_application_updates,
          visible_profile: profileData.visible_profile,
          bio: profileData.bio || "",
          years_of_experience: profileData.years_of_experience || "",
          cv: profileData.cv || "",
          current_role: profileData.current_role || "",
          // Convert the boolean for can_start_immediately to a "Yes" or "No" string.
          can_start_immediately: profileData.can_start_immediately
            ? "Yes"
            : "No",
          skill_items: profileData.skills
            ? profileData.skills.map((skill) => skill.name)
            : [],
          certification_items: profileData.certifications
            ? profileData.certifications.map((cert) => cert.name)
            : [],
        }}
        validationSchema={validationSchema}
        onSubmit={async (values) => {
          // Prepare the data to match the expected request body.
          // For fields that are not updated via the form (like employee_skill_category, job, etc.),
          // we use the values from the profileData.
          const normalizedPhone = String(values.phone ?? "").trim();
          const formattedData = {
            name: values.name,
            last_name: values.last_name,
            email: values.email,
            phone: normalizedPhone || null,
            phone_number: normalizedPhone || null,
            employee_skill_category: profileData.employee_skill_category || "",
            job: profileData.job || "",
            industry: profileData.industry || "",
            company_name: profileData.company_name || "",
            company_description: profileData.company_description || "",
            website: values.website || profileData.website || "",
            company_size: profileData.company_size || "",
            location: profileData.location || "",
            linkedin: profileData.linkedin || "",
            twitter: profileData.twitter || "",
            facebook: profileData.facebook || "",
            get_interview_reminders: profileData.get_interview_reminders,
            get_job_alerts: profileData.get_job_alerts,
            get_application_updates: profileData.get_application_updates,
            visible_profile: profileData.visible_profile,
            bio: profileData.bio || "",
            cv: profileData.cv || "",
            current_role: values.current_role,
            // Convert the select value to a boolean.
            can_start_immediately: values.can_start_immediately === "Yes",
            certification_items: values.certification_items,
            skill_items: values.skill_items,
            skills: Array.isArray(values.skill_items)
              ? values.skill_items.filter(Boolean).join(", ")
              : "",
            years_of_experience: values.years_of_experience,
          };

          try {
            // Call the updateProfile mutation with the correctly formatted data.
            await updateProfile(formattedData).unwrap();

            if (selectedFile) {
              const formData = new FormData();
              formData.append("photo", selectedFile);
              const uploadResult = await uploadProfilePhoto(formData).unwrap();
              toast.success(
                getApiSuccessToastMessage(
                  uploadResult,
                  "Profile updated successfully!",
                ),
              );
            } else {
              toast.success("Profile updated successfully!");
            }

            setEditprofile(false);
          } catch (error) {
            console.error("Update failed:", error);
            toast.error(
              getApiErrorToastMessage(
                error,
                "Failed to update profile. Please try again.",
              ),
            );
          }
        }}
      >
        {({
          values,
          setFieldValue,
          errors,
          touched,
          validateForm,
          setTouched,
          submitForm,
          isSubmitting,
        }) => (
          <Form className="flex w-full flex-col gap-6">
            <div className="flex w-full flex-col gap-8 rounded-[1rem] bg-white p-[1.5rem]">
              <h2 className="self-stretch text-Semi-bold-Title-Large text-primary-10">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
              <TextInput
                label="First Name *"
                name="name"
                error={touched.name && errors.name}
              />
              <TextInput
                label="Last Name *"
                name="last_name"
                error={touched.last_name && errors.last_name}
              />
              <TextInput
                label="Email *"
                name="email"
                type="email"
                error={touched.email && errors.email}
              />
              <TextInput
                label="Phone Number *"
                name="phone"
                error={touched.phone && errors.phone}
              />
              <TextInput
                label="Current Role *"
                name="current_role"
                error={touched.current_role && errors.current_role}
              />
              {/* Additional fields such as website (or other company details) can be added here if desired */}
              <TextInput
                label="Website"
                name="website"
                error={touched.website && errors.website}
              />
            </div>
            <TextInput
              label="Years of experience *"
              name="years_of_experience"
              error={touched.years_of_experience && errors.years_of_experience}
            />

            {/* Field for converting the boolean to a select with "Yes" or "No" */}
            <div className="flex w-full min-w-0 flex-col gap-1">
              <div className="flex w-full min-w-0 flex-row items-center justify-start gap-3">
                <label className="shrink-0 text-sm font-medium leading-snug text-gray-700 whitespace-nowrap">
                  Available to start immediately *
                </label>
                <Field
                  as="select"
                  name="can_start_immediately"
                  className="select-arrow w-fit min-w-[5rem] shrink-0 rounded-lg border py-1.5 pl-2 text-sm leading-tight"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </Field>
              </div>
              {touched.can_start_immediately && errors.can_start_immediately && (
                <p className="text-sm text-red-500">
                  {errors.can_start_immediately}
                </p>
              )}
            </div>
            </div>

            <div className="flex w-full flex-col gap-8 rounded-[1rem] bg-white p-[1.5rem]">
            <ChipInput
              label="Skills"
              name="skill_items"
              values={values.skill_items}
              setFieldValue={setFieldValue}
              maxItems={5}
            />

            <ChipInput
              label="Certifications"
              name="certification_items"
              values={values.certification_items}
              setFieldValue={setFieldValue}
              maxItems={3}
            />

            {/* Action buttons: full-width equal pills on mobile; fixed Figma widths from md */}
            <div className="mt-8 flex w-full min-w-0 flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditprofile(false)}
                className="box-border flex w-full min-h-[3rem] shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] border !border-primary-40 bg-primary-100 px-6 py-3 text-Medium-Body-Small text-primary-40 transition-colors duration-200 hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white md:w-[13.25rem] md:max-w-none"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={async () => {
                  const formErrors = await validateForm();
                  const missingPhoto = !hasProfilePhoto(
                    selectedFile,
                    profileData?.photo,
                  );
                  const allErrors = missingPhoto
                    ? { ...formErrors, photo: "Profile photo is required" }
                    : formErrors;

                  if (Object.keys(allErrors).length > 0) {
                    touchAllErrorFields(formErrors, setTouched);
                    setPhotoError(missingPhoto);
                    toast.error(
                      formatValidationToastMessage(
                        allErrors,
                        EDIT_PROFILE_FIELD_LABELS,
                      ),
                    );
                    return;
                  }

                  setPhotoError(false);
                  await submitForm();
                }}
                disabled={isSubmitting}
                className="box-border flex w-full min-h-[3rem] shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] border border-transparent !bg-primary-40 px-6 py-3 text-Medium-Body-Small text-OnPrimaryColor transition-colors duration-200 hover:!border-transparent hover:!bg-primary-30 md:w-[17.875rem] md:max-w-none"
              >
                Save Changes
              </Button>
            </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EditEmployerprofile;
