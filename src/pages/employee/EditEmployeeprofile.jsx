/* eslint-disable react/prop-types */
import Button from "../../components/Button";
import { TextInput } from "../../components/InputField";
import { Formik, Form, Field } from "formik";
import {
  useUpdateProfileMutation,
  useUploadProfilePhotoMutation,
} from "../../redux/profileSlice";
import * as Yup from "yup";
import { useState } from "react";
import { Upload, Plus, Info, X } from "lucide-react";
import { toast } from "react-toastify";

const mockProfileData = {
  first_name: "last_name",
  last_name: "sandy",
  email: "contact@techcorp.com",
  website: "https://techcorp.com",
  years_of_experience: "5",
  available_to_start_immediately: true,
  skill_items: ["React", "Node.js", "AWS"],
  certification_items: ["AWS Certified", "Google Cloud Professional"],
  photo: "https://via.placeholder.com/150",
};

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
      <div className="flex flex-col md:flex-row gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={`Add ${label.toLowerCase()}`}
          className="flex-grow border border-gray-300 px-3 py-2 rounded"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-1 w-fit px-4 py-2 rounded-full border border-secondary-40 text-secondary-40 hover:bg-secondary-40 hover:text-white transition"
        >
          Add {label} <Plus size={16} />
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        {values.length > 0 ? (
          values.map((item, index) => (
            <span
              key={index}
              className="flex items-center gap-1 bg-secondary-40 text-white px-4 py-2 rounded-full text-sm"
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
          <p className="text-sm text-neutral-400 italic mt-2">
            No {label.toLowerCase()} added yet.
          </p>
        )}
      </div>
    </div>
  );
};

const EditEmployerprofile = ({ setEditprofile, profileData = mockProfileData }) => {
  const [updateProfile] = useUpdateProfileMutation();
  const [uploadProfilePhoto] = useUploadProfilePhotoMutation();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone_number: Yup.string().required("Required"),
    current_role: Yup.string().required("Required"),
    website: Yup.string().url("Invalid URL"),
    years_of_experience: Yup.string().required("Years of experience required"),
    available_to_start: Yup.string().required("This field is required"),
    skill_items: Yup.array().max(5, "Max 5").min(1, "Add at least 1 skill"),
    certification_items: Yup.array().max(3, "Max 3").min(1, "Add at least 1 certification"),
  });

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
            src={selectedFile ? URL.createObjectURL(selectedFile) : profileData.photo}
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
          name: profileData.name|| "",
          last_name: profileData.last_name || "",
          email: profileData.email || "",
          phone_number: profileData?.phone_number || "",
          current_role: profileData?.current_role || "",
          website: profileData.website || "",
          years_of_experience: profileData.years_of_experience || "",
          available_to_start: profileData.available_to_start_immediately ? "Yes" : "No",
          skill_items: profileData?.skill_items || [],
          certification_items: profileData?.certification_items || [],
        }}
        validationSchema={validationSchema}
        onSubmit={async (values) => {
          try {
            const formattedData = {
              name: values.name,
              last_name: values.last_name,
              email: values.email,
              website: values.website,
              years_of_experience: values.years_of_experience,
              can_start_immediately: values.available_to_start === "Yes",
              skill_items: values.skill_items,
              certification_items: values.certification_items,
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
            toast.success("Profile updated successfully!");
            setEditprofile(false);
            setTimeout(() => setIsSuccess(false), 3000);
          } catch (error) {
            console.error("Update failed:", error);
            toast.error("Failed to update profile. Please try again.");
          }
        }}
      >
        {({ values, setFieldValue, errors, touched }) => (
          <Form className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <TextInput label="First Name" name="name" error={touched.name && errors.name} />
              <TextInput label="Last Name" name="last_name" error={touched.last_name && errors.last_name} />
              <TextInput label="Email" name="email" type="email" error={touched.email && errors.email} />
              <TextInput label="Website" name="website" type="url" error={touched.website && errors.website} />
              <TextInput label="Phone Number" name="phone_number" error={touched.phone_number && errors.phone_number} />
              <TextInput label="Current Role" name="current_role" error={touched.current_role && errors.current_role} />
              <div>
                <label className="text-sm font-medium text-neutral-60 mb-1 block">
                  Years of Experience
                </label>
                <Field
                  as="select"
                  name="years_of_experience"
                  className="w-full border-b text-neutral-60 border-neutral-50 p-[14px]"
                >
                  <option value="">Select...</option>
                  <option value="0-1 years">0-1 years</option>
                  <option value="2-5 years">2-5 years</option>
                  <option value="5-10 years">5-10 years</option>
                  <option value="10+ years">10+ years</option>
                </Field>
              </div>
              <ChipInput label="Skills" name="skill_items" values={values.skill_items} setFieldValue={setFieldValue} maxItems={5} />
              <ChipInput label="Certifications" name="certification_items" values={values.certification_items} setFieldValue={setFieldValue} maxItems={3} />
            </div>

            <div className="flex w-fit flex-col items-start">
              <div className="flex w-fit justify-center gap-[1rem]">
                <label className="mb-1 block flex-wrap text-wrap text-sm font-medium text-gray-700">
                  Available to <br /> Start Immediately
                </label>
                <Field
                  as="select"
                  name="available_to_start"
                  className="w-fit rounded-lg border px-1 py-3"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </Field>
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
