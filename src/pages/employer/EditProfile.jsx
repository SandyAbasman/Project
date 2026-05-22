import Button from "../../components/Button";
import { TextArea, TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import {
  useUpdateProfileMutation,
  useUploadProfilePhotoMutation,
} from "../../redux/profileSlice";
import * as Yup from "yup";
import { useMemo, useState } from "react";
import { STANDARD_INDUSTRIES } from "../../constants/standardIndustries";
import { Upload } from "lucide-react";
import { toast } from "react-toastify";
import {
  EDIT_EMPLOYER_PROFILE_FIELD_LABELS,
  formatValidationToastMessage,
  touchAllErrorFields,
} from "../../utils/formValidationToast";

const EDIT_PROFILE_PLACEHOLDER_IMAGE = "/images/editProfile_avater.svg";

const EditProfile = ({ setEditprofile, profileData }) => {
  const [updateProfile] = useUpdateProfileMutation();
  const [uploadProfilePhoto] = useUploadProfilePhotoMutation();
  const [selectedFile, setSelectedFile] = useState(null);

  const validationSchema = Yup.object().shape({
    companyName: Yup.string().required("Company name is required"),
    name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phoneNumber: Yup.string().required("Phone number is required"),
    description: Yup.string().required("Description is required"),
    website: Yup.string().url("Invalid URL format").nullable(),
    size: Yup.string().required("Company size is required"),
    location: Yup.string().required("Location is required"),
    industry: Yup.string().required("Industry is required"),
    linkedin: Yup.string().url("Invalid URL format").nullable().optional(),
    facebook: Yup.string().url("Invalid URL format").nullable().optional(),
    twitter: Yup.string().url("Invalid URL format").nullable().optional(),
  });

  const handleSubmit = async (values) => {
    try {
      const normalizedPhone = String(values.phoneNumber ?? "").trim();
      const formattedData = {
        company_name: values.companyName,
        name: values.name || "",
        last_name: values.last_name || "",
        industry: values.industry,
        email: values.email,
        phone: normalizedPhone || null,
        phone_number: normalizedPhone || null,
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

  const fieldClass = "py-[13px]";

  const industryOptions = useMemo(() => {
    const current = profileData?.industry?.trim();
    if (current && !STANDARD_INDUSTRIES.includes(current)) {
      return [current, ...STANDARD_INDUSTRIES];
    }
    return STANDARD_INDUSTRIES;
  }, [profileData?.industry]);

  return (
    <div className="flex w-full flex-col gap-12 rounded-[24px] border border-primary-60 bg-white p-6">
      <div className="flex w-full flex-col gap-4 md:flex-row md:items-center">
        <div className="relative h-[100px] w-[100px] shrink-0">
          <img
            src={
              selectedFile
                ? URL.createObjectURL(selectedFile)
                : profileData?.photo || EDIT_PROFILE_PLACEHOLDER_IMAGE
            }
            className="h-[100px] w-[100px] rounded-full object-cover"
            alt="Profile"
          />
          <label className="absolute -bottom-1 -right-1 cursor-pointer rounded-full border border-neutral-90 bg-white p-1.5 shadow-sm">
            <Upload className="h-5 w-5 text-primary-40" strokeWidth={2} />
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
        <div className="flex min-w-0 flex-col gap-4 text-center md:text-left">
          <div className="flex flex-col gap-1">
            <h2 className="font-inter text-[22px] font-semibold leading-7 text-primary-10">
              Profile Photo
            </h2>
            <p className="font-inter text-base font-normal leading-6 tracking-[0.5px] text-neutral-40">
              Add a professional profile photo to stand out.
            </p>
          </div>
          {selectedFile && (
            <p className="max-w-full truncate text-xs text-primary-40 sm:text-sm">
              Selected: {selectedFile.name}
            </p>
          )}
        </div>
      </div>

      <div className="w-full min-w-0">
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
            name: profileData.name,
            last_name: profileData.last_name,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ validateForm, setTouched, submitForm, isSubmitting }) => (
            <Form className="flex w-full flex-col gap-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
                <TextInput
                  className={fieldClass}
                  label="First Name *"
                  name="name"
                />
                <TextInput
                  className={fieldClass}
                  label="Last Name *"
                  name="last_name"
                />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
                <TextInput
                  className={fieldClass}
                  label="Company Name *"
                  name="companyName"
                  type="text"
                />
                <TextInput
                  className={fieldClass}
                  label="Industry *"
                  name="industry"
                  as="select"
                  type="text"
                >
                  <option value="">Select industry</option>
                  {industryOptions.map((label) => (
                    <option key={label} value={label}>
                      {label}
                    </option>
                  ))}
                </TextInput>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
                <TextInput
                  className={fieldClass}
                  label="Email *"
                  name="email"
                  type="email"
                />
                <TextInput
                  className={fieldClass}
                  label="Phone Number *"
                  name="phoneNumber"
                  type="tel"
                />
              </div>

              <TextArea
                className="min-h-[116px]"
                label="Company Description *"
                name="description"
                type="text-area"
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
                <TextInput
                  className={fieldClass}
                  label="Website"
                  name="website"
                  type="text"
                />
                <TextInput
                  className={fieldClass}
                  label="company Size *"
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
                className={fieldClass}
                label="Location *"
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

              <TextInput
                className={fieldClass}
                label="Linkedin"
                name="linkedin"
                type="text"
              />
              <TextInput
                className={fieldClass}
                label="Twitter"
                name="twitter"
                type="text"
              />
              <TextInput
                className={fieldClass}
                label="Facebook"
                name="facebook"
                type="text"
              />

              <div className="flex w-full min-w-0 flex-col gap-3 pt-2 md:flex-row md:flex-wrap md:items-center md:justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditprofile(false)}
                  className="box-border flex w-full min-h-[3rem] shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] border !border-primary-40 bg-primary-100 px-6 py-3 text-Medium-Body-Small tracking-[0.5px] text-primary-40 transition-colors duration-200 hover:!border-primary-40 hover:!bg-primary-40 hover:!text-white md:w-[13.25rem] md:max-w-none"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={async () => {
                    const errors = await validateForm();
                    if (Object.keys(errors).length > 0) {
                      touchAllErrorFields(errors, setTouched);
                      toast.error(
                        formatValidationToastMessage(
                          errors,
                          EDIT_EMPLOYER_PROFILE_FIELD_LABELS,
                        ),
                      );
                      return;
                    }
                    await submitForm();
                  }}
                  disabled={isSubmitting}
                  className="box-border flex w-full min-h-[3rem] shrink-0 items-center justify-center gap-2.5 rounded-[6.25rem] border border-transparent !bg-primary-40 px-6 py-3 text-Medium-Body-Small tracking-[0.5px] text-OnPrimaryColor transition-colors duration-200 hover:!border-transparent hover:!bg-primary-30 md:w-[17.875rem] md:max-w-none"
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
