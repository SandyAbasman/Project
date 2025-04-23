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

// ------------------------------------------------------------------------
// ChipInput component handles the addition and removal of skill and certification
// items. It enforces a maximum number of items (maxItems) and updates the Formik field value.
// ------------------------------------------------------------------------
export const ChipInput = ({ label, name, values, setFieldValue, maxItems }) => {
  const [inputValue, setInputValue] = useState("");

  // Handle adding a new chip; only add if trimmed value exists and maxItems not exceeded.
  const handleAdd = (e) => {
    e.preventDefault();
    if (inputValue.trim() && values.length < maxItems) {
      setFieldValue(name, [...values, inputValue.trim()]);
      setInputValue("");
    }
  };

  // Handle removing a chip by filtering the array.
  const handleRemove = (index) => {
    const updatedItems = values.filter((_, i) => i !== index);
    setFieldValue(name, updatedItems);
  };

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
          className="flex-grow rounded border border-gray-300 px-3 py-2"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="flex w-fit items-center gap-1 rounded-full border border-secondary-40 px-4 py-2 text-secondary-40 transition hover:bg-secondary-40 hover:text-white"
        >
          Add {label} <Plus size={16} />
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {values.length > 0 ? (
          values.map((item, index) => (
            <span
              key={index}
              className="flex items-center gap-1 rounded-full bg-secondary-40 px-4 py-2 text-sm text-white"
            >
              {item}
              <X
                size={16}
                className="cursor-pointer"
                onClick={() => handleRemove(index)}
              />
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

// ------------------------------------------------------------------------
// EditEmployerProfile component displays the form for updating the employer's
// profile, including profile photo, personal details and dynamic chip inputs for
// skills and certifications.
// ------------------------------------------------------------------------
const EditEmployerprofile = ({ setEditprofile, profileData }) => {
  // Set up Redux mutations for profile update and profile photo upload.
  const [updateProfile] = useUpdateProfileMutation();
  const [uploadProfilePhoto] = useUploadProfilePhotoMutation();
  // For handling a locally selected file for the profile image.
  const [selectedFile, setSelectedFile] = useState(null);

  // Validation schema for the fields that are present in the form.
  // Note: Only validate the fields that the user can update via this form.
  const validationSchema = Yup.object().shape({
    name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().required("Phone number is required"),
    current_role: Yup.string().required("Current role is required"),
    can_start_immediately: Yup.string().required("This field is required"),
    years_of_experience: Yup.number().required("This field is required"),
    skill_items: Yup.array()
      .max(5, "Max 5 skills allowed")
      .min(1, "Add at least 1 skill"),
    certification_items: Yup.array()
      .max(3, "Max 3 certifications allowed")
      .min(1, "Add at least 1 certification"),
  });

  return (
    <div className="mx-auto w-full rounded-2xl bg-white p-6 shadow-lg">
      {/* Profile photo section */}
      <div className="mb-8 flex flex-col items-center gap-4 md:flex-row md:gap-6">
        <div className="relative flex-shrink-0 md:self-start">
          <img
            src={
              selectedFile
                ? URL.createObjectURL(selectedFile)
                : profileData.photo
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
          // Map the initial skills array (stored as objects) to an array of string names.
          skill_items: profileData.skills
            ? profileData.skills.map((skill) => skill.name)
            : [],
          // Likewise, map certification objects to strings if provided.
          certification_items: profileData.certifications
            ? profileData.certifications.map((cert) => cert.name)
            : [],
        }}
        validationSchema={validationSchema}
        onSubmit={async (values) => {
          // Prepare the data to match the expected request body.
          // For fields that are not updated via the form (like employee_skill_category, job, etc.),
          // we use the values from the profileData.
          const formattedData = {
            name: values.name,
            last_name: values.last_name,
            email: values.email,
            phone: values.phone,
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
            // Use the chip input values for skills and certifications.
            certification_items: values.certification_items,
            skill_items: values.skill_items,
            years_of_experience: values.years_of_experience,
          };

          try {
            // Call the updateProfile mutation with the correctly formatted data.
            await updateProfile(formattedData).unwrap();

            // If a new profile photo was selected, upload it.
            if (selectedFile) {
              const formData = new FormData();
              formData.append("photo", selectedFile);
              await uploadProfilePhoto(formData).unwrap();
            }

            toast.success("Profile updated successfully!");
            setEditprofile(false);
          } catch (error) {
            console.error("Update failed:", error);
            toast.error("Failed to update profile. Please try again.");
          }
        }}
      >
        {({ values, setFieldValue, errors, touched }) => (
          <Form className="space-y-6">
            {/* Render inputs for the basic profile fields */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <TextInput
                label="First Name"
                name="name"
                error={touched.name && errors.name}
              />
              <TextInput
                label="Last Name"
                name="last_name"
                error={touched.last_name && errors.last_name}
              />
              <TextInput
                label="Email"
                name="email"
                type="email"
                error={touched.email && errors.email}
              />
              <TextInput
                label="Phone Number"
                name="phone"
                error={touched.phone && errors.phone}
              />
              <TextInput
                label="Current Role"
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
              label="Years of experience"
              name="years_of_experience"
              error={touched.years_of_experience && errors.years_of_experience}
            />

            {/* Chip input for skills */}
            <ChipInput
              label="Skills"
              name="skill_items"
              values={values.skill_items}
              setFieldValue={setFieldValue}
              maxItems={5}
            />

            {/* Chip input for certifications */}
            <ChipInput
              label="Certifications"
              name="certification_items"
              values={values.certification_items}
              setFieldValue={setFieldValue}
              maxItems={3}
            />

            {/* Field for converting the boolean to a select with "Yes" or "No" */}
            <div className="flex w-fit flex-col items-start">
              <div className="flex w-fit justify-center gap-[1rem]">
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Available to <br /> Start Immediately
                </label>
                <Field
                  as="select"
                  name="can_start_immediately"
                  className="w-fit rounded-lg border px-1 py-3"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </Field>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex justify-end gap-4">
              <Button
                type="button"
                onClick={() => setEditprofile(false)}
                className="border border-primary-40 bg-white text-primary-40"
              >
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EditEmployerprofile;
