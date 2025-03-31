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

const EditProfile = ({ setEditprofile, profileData }) => {
  const [updateProfile] = useUpdateProfileMutation();
  const [uploadProfilePhoto] = useUploadProfilePhotoMutation();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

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
        // These are required by backend but not in our form - set default values
        employee_skill_category: "",
        job: "",
        get_interview_reminders: true,
        get_job_alerts: true,
        get_application_updates: true,
        visible_profile: true,
        twitter: values.twitter,
      };

      await updateProfile(formattedData).unwrap();
      //   alert("Profile saved successfully!");

      if (selectedFile) {
        const formData = new FormData();
        formData.append("photo", selectedFile);
        await uploadProfilePhoto(formData).unwrap();
      }
      setIsSuccess(true);
      // console.log(response);
      setEditprofile(false);
    } catch (error) {
      console.log(error);
      //   alert("Oops! Something went wrong.");
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1.5rem] border border-primary-60 bg-white p-[1rem] md:p-[2rem]">
      {isSuccess && (
        <div className="flex h-auto w-full justify-center text-PrimaryColor">
          Your profile has been updated successfully!
        </div>
      )}
      <div className="flex items-start gap-[1rem] self-stretch rounded-[1rem] bg-white p-[1.5rem] md:items-center">
        <div className="relative h-fit w-fit">
          <img
            className="h-[2rem] w-[1.98181rem] rounded-[6.25rem] bg-center md:h-[6.875rem] md:w-[6.8125rem]"
            src={
              selectedFile
                ? URL.createObjectURL(selectedFile)
                : profileData.photo
            }
          />
          {selectedFile || profileData.photo ? null : (
            <div className="absolute left-[25%] top-[25%] cursor-pointer rounded-full bg-white/20 p-4">
              : <Upload className=" " />
            </div>
          )}
        </div>
        <div className="flex flex-col items-start gap-[1rem]">
          <div className="flex flex-col items-start justify-center gap-[0.25rem] self-stretch">
            <h2 className="text-Semi-bold-Title-Small text-primary-10 md:text-Semi-bold-Title-Large">
              Company Logo
            </h2>
            <p className="text-Regular-Body-Small text-neutral-60">
              Upload a high-resolution logo for your company profile
            </p>
          </div>
          <label className="flex h-auto w-[8.875rem] cursor-pointer items-center justify-center rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.375rem] text-Medium-Body-Small text-white hover:opacity-80">
            Choose File
            <input
              type="file"
              className="hidden"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              accept="image/*"
            />
          </label>
          {/* {selectedFile && (
            <p className="text-Regular-Body-Small text-primary-40">
              Selected file: {selectedFile.name}
            </p>
          )} */}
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
          // validateOnChange={false}
          // validateOnBlur={false}
        >
          {() => (
            <Form className="flex h-auto w-full flex-col gap-[1rem]">
              <div className="flex h-full w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
                <TextInput
                  label="Company Name"
                  name="companyName"
                  type="text"
                  // error={touched.companyName && errors.companyName}
                />
                <TextInput
                  label="Industry"
                  name="industry"
                  type="text"
                  // error={touched.industry && errors.industry}
                />
              </div>
              <div className="flex h-full w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
                <TextInput
                  label="Email"
                  name="email"
                  type="email"
                  // error={touched.email && errors.email}
                />
                <TextInput
                  label="Phone Number"
                  name="phoneNumber"
                  type="tel"
                  // error={touched.phoneNumber && errors.phoneNumber}
                />
              </div>

              <TextArea
                label="Company Description"
                name="description"
                type="text-area"
                // error={touched.description && errors.description}
              />
              <div className="flex h-full w-full flex-col items-center justify-between gap-[1rem] self-stretch md:flex-row">
                <TextInput label="Website" name="website" type="text" />
                <TextInput
                  label="company Size"
                  name="size"
                  as="select"
                  type="text"
                  // error={touched.size && errors.size}
                >
                  <option>Select size</option>
                  <option value="21-50">21-50 employees</option>
                  <option value="50-100">50-100 employees</option>
                </TextInput>
              </div>
              <TextInput
                label="Location"
                name="location"
                type="text"
                // error={touched.location && errors.location}
              />
              <TextInput
                label="Linkedin"
                name="linkedin"
                type="text"
                // error={touched.linkedin && errors.linkedin}
              />
              <TextInput
                label="Twitter"
                name="twitter"
                type="text"
                // error={touched.twitter && errors.twitter}
              />
              <TextInput
                label="Facebook"
                name="facebook"
                type="text"
                // error={touched.facebook && errors.facebook}
              />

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

//Form validation to be done here
