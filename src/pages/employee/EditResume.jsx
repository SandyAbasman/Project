import { TextArea, TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import { Plus } from "lucide-react";
import * as Yup from "yup";
import Button from "../../components/Button";

const EditResume = () => {
  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Job title is required"),
    location: Yup.string().required("Location is required"),
    type: Yup.string().required("Job type is required"),
  });

  return (
    <div className="flex h-auto w-full flex-col items-start gap-4 py-[1rem] md:gap-5">
      <div className="item-start flex w-full flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
        <h2
          className={`text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large`}
        >
          Edit Profile
        </h2>
        <p className="text-wrap text-Regular-Body-Small text-neutral-40 md:w-fit md:text-nowrap md:text-Regular-Body-Large">
          Your profile is the first thing aemployers see. <br /> Keeping it
          up-to-date increases your chance of being hired.
        </p>
      </div>

      <Formik
        initialValues={{
          name: "",
          last_name: "",
          email: "",
          phone: "",
          current_role: "",
          biography: "",
          job_title: "",
          employment_type: "",
          company_name: "",
          location: "",
          start_date: "",
          end_date: "",
          job_description: "",
          university: "",
          degree: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => console.log(values)}
      >
        {({ errors, touched }) => (
          <Form className="w-full space-y-6">
            {/* Personal Information */}
            <div className="w-full rounded-2xl border border-primary-40 bg-white p-4 md:p-6">
              <h3 className="mb-4 text-Medium-Title-Large text-neutral-40">
                Personal Information
              </h3>
              <div className="space-y-4">
                <div className="flex flex-col gap-4 md:flex-row md:gap-2">
                  <TextInput
                    label="First Name"
                    name="name"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    placeholder="Andrew"
                    error={touched.name && errors.name}
                  />
                  <TextInput
                    label="Last Name"
                    name="last_name"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    placeholder="Smith"
                    error={touched.last_name && errors.last_name}
                  />
                </div>

                <div className="flex flex-col gap-4 md:flex-row md:gap-2">
                  <TextInput
                    label="Email"
                    name="email"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    placeholder="andrewsmith@gmail.com"
                    error={touched.email && errors.email}
                  />
                  <TextInput
                    label="Phone number"
                    name="phone"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    placeholder="+234 708 000 0000"
                    error={touched.phone && errors.phone}
                  />
                </div>

                <TextInput
                  label="Current Role"
                  name="current_role"
                  className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                  error={touched.current_role && errors.current_role}
                />

                <div className="w-full">
                  <TextArea
                    label="Biography"
                    name="biography"
                    error={touched.biography && errors.biography}
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                  />
                  <p className="mt-1 text-right text-Regular-Body-Small text-neutral-40">
                    Maximum of 1000 words
                  </p>
                </div>
              </div>
            </div>

            {/* Job Experience */}
            <div className="w-full rounded-2xl border border-primary-40 bg-white p-4 md:p-6">
              <h3 className="mb-4 text-Medium-Title-Large text-neutral-40">
                Job Experience
              </h3>
              <div className="space-y-4">
                <div className="flex flex-col gap-4 md:flex-row md:gap-2">
                  <TextInput
                    label="Job Title"
                    name="job_title"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.job_title && errors.job_title}
                  />
                  <TextInput
                    label="Employment Type"
                    name="employment_type"
                    as="select"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.employment_type && errors.employment_type}
                  >
                    <option value="full_time">Full time</option>
                    <option value="part_time">Part time</option>
                    <option value="contract">Contract</option>
                  </TextInput>
                </div>

                <div className="flex flex-col gap-4 md:flex-row md:gap-2">
                  <TextInput
                    label="Company Name"
                    name="company_name"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.company_name && errors.company_name}
                  />
                  <TextInput
                    label="Location"
                    name="location"
                    as="select"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.location && errors.location}
                  >
                    <option value="">Select Location</option>
                    <option value="location1">Location 1</option>
                    <option value="location2">Location 2</option>
                  </TextInput>
                </div>

                <div className="flex flex-col gap-4 md:flex-row md:gap-2">
                  <TextInput
                    label="Start Date"
                    name="start_date"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.start_date && errors.start_date}
                  />
                  <TextInput
                    label="End Date"
                    name="end_date"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.end_date && errors.end_date}
                  />
                </div>

                <div className="w-full">
                  <TextArea
                    label="Job Description"
                    name="job_description"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.job_description && errors.job_description}
                  />
                  <p className="mt-1 text-right text-Regular-Body-Small text-neutral-40">
                    Maximum of 1000 words
                  </p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="w-full rounded-2xl border border-primary-40 bg-white p-4 md:p-6">
              <h3 className="mb-4 text-Medium-Title-Large text-neutral-40">
                Education
              </h3>
              <div className="space-y-4">
                <div className="flex flex-col gap-4 md:flex-row md:gap-2">
                  <TextInput
                    label="University"
                    name="university"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.university && errors.university}
                  />
                  <TextInput
                    label="Degree"
                    name="degree"
                    as="select"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.degree && errors.degree}
                  >
                    <option value="Bachelor’s">Bachelor’s</option>
                    <option value="High School">High School</option>
                    <option value="Master’s">Master’s</option>
                  </TextInput>
                </div>

                <div className="flex flex-col gap-4 md:flex-row md:gap-2">
                  <TextInput
                    label="Start Date"
                    name="start_date"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.start_date && errors.start_date}
                  />
                  <TextInput
                    label="End Date"
                    name="end_date"
                    className="w-full border-l-0 border-r-0 border-t-0 py-[0.5rem]"
                    error={touched.end_date && errors.end_date}
                  />
                </div>

                <div className="flex items-center gap-2 text-Regular-Body-Medium text-primary-10">
                  <Plus className="h-5 w-5" />
                  <span>Add Education</span>
                </div>

                <Button className="w-full md:w-auto">Save Changes</Button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EditResume;
