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
      {/* <div className="mb-8 flex flex-col gap-6 md:flex-row">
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
      </div> */}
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
                  <option value="1-10">1–10 employees</option>
                  <option value="11-20">11–20 employees</option>
                  <option value="21-50">21–50 employees</option>
                  <option value="51-100">51–100 employees</option>
                  <option value="101-200">101–200 employees</option>
                  <option value="201-500">201–500 employees</option>
                  <option value="501-1,000+">501+ employees</option>
                </TextInput>
              </div>
              <TextInput
                label="Location"
                as="select"
                name="location"
                type="text"
              >
                <option value="abia">Abia</option>
                <option value="adamawa">Adamawa</option>
                <option value="akwa_ibom">Akwa Ibom</option>
                <option value="anambra">Anambra</option>
                <option value="bauchi">Bauchi</option>
                <option value="bayelsa">Bayelsa</option>
                <option value="benue">Benue</option>
                <option value="borno">Borno</option>
                <option value="cross_river">Cross River</option>
                <option value="delta">Delta</option>
                <option value="ebonyi">Ebonyi</option>
                <option value="edo">Edo</option>
                <option value="ekiti">Ekiti</option>
                <option value="enugu">Enugu</option>
                <option value="gombe">Gombe</option>
                <option value="imo">Imo</option>
                <option value="jigawa">Jigawa</option>
                <option value="kaduna">Kaduna</option>
                <option value="kano">Kano</option>
                <option value="katsina">Katsina</option>
                <option value="kebbi">Kebbi</option>
                <option value="kogi">Kogi</option>
                <option value="kwara">Kwara</option>
                <option value="lagos">Lagos</option>
                <option value="nasarawa">Nasarawa</option>
                <option value="niger">Niger</option>
                <option value="ogun">Ogun</option>
                <option value="ondo">Ondo</option>
                <option value="osun">Osun</option>
                <option value="oyo">Oyo</option>
                <option value="plateau">Plateau</option>
                <option value="rivers">Rivers</option>
                <option value="sokoto">Sokoto</option>
                <option value="taraba">Taraba</option>
                <option value="yobe">Yobe</option>
                <option value="zamfara">Zamfara</option>
              </TextInput>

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
