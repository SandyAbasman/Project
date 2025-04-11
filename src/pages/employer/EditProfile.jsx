import Button from "../../components/Button";
import { TextArea, TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import {
  useUpdateProfileMutation,
  useUploadProfilePhotoMutation,
} from "../../redux/profileSlice";
import * as Yup from "yup";
import { useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "react-toastify";

const EditProfile = ({ setEditprofile, profileData }) => {
  const [updateProfile] = useUpdateProfileMutation();
  const [uploadProfilePhoto] = useUploadProfilePhotoMutation();
  const [selectedFile, setSelectedFile] = useState(null);

  const validationSchema = Yup.object().shape({
    companyName: Yup.string().required("Company name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phoneNumber: Yup.string().required("Phone number is required"),
    description: Yup.string().required("Description is required"),
    website: Yup.string().url("Invalid URL format").nullable(),
    size: Yup.string().required("Company size is required"),
    location: Yup.string().required("Location is required"),
    linkedin: Yup.string().url("Invalid URL format").nullable().optional(),
    facebook: Yup.string().url("Invalid URL format").nullable().optional(),
    twitter: Yup.string().url("Invalid URL format").nullable().optional(),
  });

  const handleSubmit = async (values) => {
    try {
      const formattedData = {
        company_name: values.companyName,
        industry: values.industry,
        email: values.email,
        phone: values.phoneNumber,
        company_description: values.description,
        website: values.website,
        company_size: values.size,
        location: values.location,
        linkedin: values.linkedin,
        facebook: values.facebook,
        employee_skill_category: "",
        job: "",
        get_interview_reminders: true,
        get_job_alerts: true,
        get_application_updates: true,
        visible_profile: true,
        twitter: values.twitter,
      };

      await updateProfile(formattedData).unwrap();

      if (selectedFile) {
        const formData = new FormData();
        formData.append("photo", selectedFile);
        await uploadProfilePhoto(formData).unwrap();
      }

      toast.success("Profile updated successfully", {
        className: "bg-green-100 text-green-800",
      });
      setEditprofile(false);
    } catch (error) {
      console.log(error);
      toast.error("Oops! Something went wrong.");
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1.5rem] border border-primary-60 bg-white p-[1rem] md:p-[2rem]">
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
              size={100000}
              onChange={(e) => {
                if (e.currentTarget.files) {
                  if (e.currentTarget.files[0].size > 100000) {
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

      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem]">
        <Formik
          initialValues={{
            companyName: profileData.company_name,
            email: profileData.email,
            industry: profileData.industry,
            phoneNumber: profileData.phone,
            description: profileData.company_description,
            website: profileData.website,
            size: profileData.company_size,
            location: profileData.location,
            linkedin: profileData.linkedin,
            facebook: profileData.facebook,
            twitter: profileData.twitter,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form className="flex h-auto w-full flex-col gap-[1rem]">
              <div className="flex h-full w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
                <TextInput
                  label="Company Name"
                  name="companyName"
                  type="text"
                />
                <TextInput label="Industry" name="industry" type="text" />
              </div>
              <div className="flex h-full w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
                <TextInput label="Email" name="email" type="email" />
                <TextInput label="Phone Number" name="phoneNumber" type="tel" />
              </div>

              <TextArea
                label="Company Description"
                name="description"
                type="text-area"
              />
              <div className="flex h-full w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
                <TextInput label="Website" name="website" type="text" />
                <TextInput
                  label="company Size"
                  name="size"
                  as="select"
                  type="text"
                >
                  <option>Select size</option>
                  <option value="21-50">21-50 employees</option>
                  <option value="50-100">50-100 employees</option>
                </TextInput>
              </div>
              <TextInput label="Location" name="location" type="text" />
              <TextInput label="Linkedin" name="linkedin" type="text" />
              <TextInput label="Twitter" name="twitter" type="text" />
              <TextInput label="Facebook" name="facebook" type="text" />

              <div className="flex h-auto w-full flex-col items-center justify-between gap-[0.5rem] py-[0.5rem] md:flex-row">
                <Button
                  type="button"
                  onClick={() => setEditprofile(false)}
                  className="flex w-full gap-[0.62rem] border border-primary-40 bg-white text-primary-40 md:w-fit"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex w-full gap-[0.62rem] md:w-fit"
                >
                  Save changes
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default EditProfile;
