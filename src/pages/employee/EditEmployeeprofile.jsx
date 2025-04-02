/* eslint-disable react/prop-types */
import Button from "../../components/Button";
import { TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import {
  useUpdateProfileMutation,
  useUploadProfilePhotoMutation,
} from "../../redux/profileSlice";
import * as Yup from "yup";
import { useState } from "react";
import { Upload, Plus, Info, X } from "lucide-react";

// Mock data for employer profile
const mockProfileData = {
  first_name: "last_name",
  last_name: "sandy",
  email: "contact@techcorp.com",
  website: "https://techcorp.com",
  years_of_experience: "5",
  available_to_start_immediately: "Yes",
  skills: ["React", "Node.js", "AWS"],
  certifications: ["AWS Certified", "Google Cloud Professional"],
  photo: "https://via.placeholder.com/150",
};

// Reusable Chip Input Component
const ChipInput = ({ label, name, values, setFieldValue, maxItems }) => {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputValue.trim() && values.length < maxItems) {
      setFieldValue(name, [...values, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleRemove = (index) => {
    const updatedItems = values.filter((_, i) => i !== index);
    setFieldValue(name, updatedItems);
  };

  return (
    <div className="w-full">
      <label className="text-md flex gap-1 font-semibold text-black/50">
        {label}
        <span className="flex items-center gap-1 text-sm font-medium text-black/20">
          (max.{maxItems})
          <Info size={16} className="inline-block" />
        </span>
      </label>
      <div className="relative">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full rounded-xl border-2 border-black/10 p-3 pr-12"
          placeholder={`Add ${label.toLowerCase()}...`}
        />
        <button
          type="button"
          onClick={handleAdd}
          className="absolute right-3 top-3.5 p-1 hover:text-primary-40"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {values.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-[0.625rem] rounded-[6.25rem] bg-secondary-40 px-[1.5rem] py-[0.375rem] text-Medium-Body-Medium text-white hover:border hover:border-secondary-40 hover:bg-white hover:text-secondary-40 md:text-Medium-Body-Small"
          >
            {item}
            <X
              className="h-[1.25rem] w-[1.25rem]"
              onClick={() => handleRemove(index)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const EditEmployerprofile = ({
  setEditprofile,
  profileData = mockProfileData,
}) => {
  const [updateProfile] = useUpdateProfileMutation();
  const [uploadProfilePhoto] = useUploadProfilePhotoMutation();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const validationSchema = Yup.object().shape({
    first_name: Yup.string().required("first name is required"),
    last_name: Yup.string().required("last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    website: Yup.string().url("Invalid URL"),
    years_of_experience: Yup.string().required("Years of experience required"),
    available_to_start: Yup.string().required("This field is required"),
    skills: Yup.array()
      .max(5, "Maximum 5 skills allowed")
      .required("At least one skill is required"),
    certifications: Yup.array()
      .max(3, "Maximum 3 certifications allowed")
      .required("At least one certification is required"),
  });

  const handleSubmit = async (values) => {
    try {
      const formattedData = {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        website: values.website,
        years_of_experience: values.years_of_experience,
        available_to_start_immediately: values.available_to_start === "Yes",
        skills: values.skills.join(","),
        certifications: values.certifications.join(","),
        // Other required backend fields
        employee_skill_category: "",
        job: "",
        get_interview_reminders: true,
        get_job_alerts: true,
        get_application_updates: true,
        visible_profile: true,
      };

      await updateProfile(formattedData).unwrap();

      if (selectedFile) {
        const formData = new FormData();
        formData.append("photo", selectedFile);
        await uploadProfilePhoto(formData).unwrap();
      }

      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <div className="mx-auto w-full rounded-2xl bg-white p-6 shadow-lg">
      {isSuccess && (
        <div className="mb-4 rounded-lg bg-green-100 p-3 text-green-600">
          Profile updated successfully!
        </div>
      )}

      <div className="mb-8 flex flex-col gap-6 md:flex-row">
        <div className="relative flex-shrink-0">
          <img
            src={
              selectedFile
                ? URL.createObjectURL(selectedFile)
                : profileData.photo
            }
            className="h-32 w-32 rounded-full object-cover"
            alt="Profile"
          />
          <label className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-white p-2 shadow-md">
            <Upload className="text-primary-40" />
            <input
              type="file"
              className="hidden"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              accept="image/*"
            />
          </label>
        </div>
        <div>
          <h2 className="mb-2 text-xl font-semibold">Profile Photo</h2>
          <p className="mb-4 text-gray-500">
            Add a professional profile photo to stand out.
          </p>
          {selectedFile && (
            <p className="text-sm text-primary-40">
              Selected: {selectedFile.name}
            </p>
          )}
        </div>
      </div>

      <Formik
        initialValues={{
          first_name: profileData.first_name,
          email: profileData.email,
          website: profileData.website,
          last_name: profileData.last_name,
          years_of_experience: profileData.years_of_experience || "",
          available_to_start:
            profileData.available_to_start_immediately || "Yes",
          skills: profileData.skills || [],
          certifications: profileData.certifications || [],
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, errors, touched }) => (
          <Form className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <TextInput
                label="first_name"
                name="first_name"
                error={touched.first_name && errors.first_name}
              />
              <TextInput
                label="last_name"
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
                label="Website"
                name="website"
                type="url"
                error={touched.website && errors.website}
              />

              <TextInput
                label="Years of Experience"
                name="years_of_experience"
                type="number"
                error={
                  touched.years_of_experience && errors.years_of_experience
                }
              />

              <div className="w-full">
                <ChipInput
                  label="Skills"
                  name="skills"
                  values={values.skills}
                  setFieldValue={setFieldValue}
                  maxItems={5}
                />
              </div>

              <div className="w-full">
                <ChipInput
                  label="Certifications"
                  name="certifications"
                  values={values.certifications}
                  setFieldValue={setFieldValue}
                  maxItems={3}
                />
              </div>
            </div>

            <div className="flex w-fit flex-col items-start">
              <div className="flex w-fit justify-center gap-[1rem]">
                <label className="mb-1 block flex-wrap text-wrap text-sm font-medium text-gray-700">
                  Available to <br />
                  Start Immediately
                </label>
                <select
                  name="available_to_start"
                  className="w-fit rounded-lg border px-1 py-3"
                  onChange={(e) =>
                    setFieldValue("available_to_start", e.target.value)
                  }
                  value={values.available_to_start}
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>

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
