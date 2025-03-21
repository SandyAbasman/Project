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

  //   const handleSubmit = async (values) => {
  //     try {
  //       const formattedData = {
  //         ...values,
  //         salary_range_min: Number(values.salary_range_min),
  //         salary_range_max: Number(values.salary_range_max),
  //         status: "draft",
  //       };

  //       console.log(values);

  //     //   const response = await createJob(formattedData).unwrap();
  //     //   console.log("Response:", response);

  //     //   setIsOverlay(true);
  //     } catch (error) {
  //       console.log("Submission error:", error);
  //     }
  //   };
  return (
    <div className="flex h-auto w-full flex-row items-start gap-[1.25rem] self-stretch">
      {/* Personal information */}

      <Formik
        initialValues={{
          first_name: " ",

          // last_name " ",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log(values);
          // handleSubmit(values);
        }}
      >
        {({ errors, touched }) => (
          <Form className="flex h-auto w-full flex-col gap-[1.5rem]">
            {/* personal information */}
            <div className="flex h-auto w-full flex-col gap-[1.5rem] self-stretch rounded-[1.5rem] border border-primary-40 bg-white p-[1.5rem]">
              <h3 className="text-Medium-Title-Large text-neutral-40">
                Personal Information
              </h3>
              <div className="flex h-auto w-full flex-col gap-[1.25rem]">
                <div className="flex h-auto w-full flex-row justify-between gap-[0.5rem]">
                  <TextInput
                    label="First Name"
                    name="first_name"
                    error={touched.first_name && errors.first_name}
                  />
                  <TextInput
                    label="Last Name"
                    name="last_name"
                    error={touched.last_name && errors.first_name}
                  />
                </div>
                {/* email and phone number */}
                <div className="flex h-auto w-full flex-row justify-between gap-[0.5rem]">
                  <TextInput
                    label="Email"
                    name="email"
                    error={touched.email && errors.email}
                  />
                  <TextInput
                    label="Phone number"
                    name="phone"
                    error={touched.phone && errors.phone}
                  />
                </div>
                {/* current role */}
                <TextInput
                  label="Current Role"
                  name="current_role"
                  error={touched.current_role && errors.current_role}
                />

                {/* Biography */}
                <div className="h-auto w-full">
                  <TextArea
                    label="Biography "
                    name="biography "
                    error={touched.biography && errors.biography}
                  />
                  <div className="flex h-auto w-full flex-row justify-end">
                    <p className="text-right text-Regular-Body-Small text-neutral-40">
                      Maximum of 1000 words
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* job experience */}
            <div className="flex h-auto w-full flex-col gap-[1.5rem] self-stretch rounded-[1.5rem] border border-primary-40 bg-white p-[1.5rem]">
              <h3 className="text-Medium-Title-Large text-neutral-40">
                Job Experience
              </h3>
              <div className="flex h-auto w-full flex-col gap-[1.25rem]">
                {/* job tile and type */}
                <div className="flex h-auto w-full flex-row justify-between gap-[0.5rem]">
                  <TextInput
                    label="Job Title"
                    name="job_title"
                    error={touched.job_title && errors.job_title}
                  />
                  <TextInput
                    label="Employment Type"
                    name="employment_type"
                    as="select"
                    error={touched.employment_type && errors.employment_type}
                  >
                    <option value="full_time">Full time</option>
                    <option value="part_time">Part time</option>
                    <option value="contract">Contract</option>
                  </TextInput>
                </div>

                {/* company name and location */}
                <div className="flex h-auto w-full flex-row justify-between gap-[0.5rem]">
                  <TextInput
                    label="Company Name"
                    name="company_name"
                    error={touched.company_name && errors.company_name}
                  />
                  <TextInput
                    label="Location"
                    name="location"
                    as="select"
                    error={touched.location && errors.location}
                  >
                    <option value="">Select Location</option>
                    <option value="location1">Location 1</option>
                    <option value="location2">Location 2</option>
                  </TextInput>
                </div>
                {/* start and end date*/}
                <div className="flex h-auto w-full flex-row justify-between gap-[0.5rem]">
                  <TextInput
                    label="Start Date"
                    name="start_date"
                    error={touched.start_date && errors.start_date}
                  />
                  <TextInput
                    label="End Date"
                    name="end_date"
                    error={touched.end_date && errors.end_date}
                  />
                </div>

                {/* Job Description*/}
                <div className="h-auto w-full">
                  <TextArea
                    label="Job Description"
                    name="job_description"
                    error={touched.job_description && errors.job_description}
                  />
                  <div className="flex h-auto w-full flex-row justify-end">
                    <p className="text-right text-Regular-Body-Small text-neutral-40">
                      Maximum of 1000 words
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* education  */}
            <div className="flex h-auto w-full flex-col gap-[1.5rem] self-stretch rounded-[1.5rem] border border-primary-40 bg-white p-[1.5rem]">
              <h3 className="text-Medium-Title-Large text-neutral-40">
                Education
              </h3>
              <div className="flex h-auto w-full flex-col gap-[1.25rem]">
                {/* University and degree */}
                <div className="flex h-auto w-full flex-row justify-between gap-[0.5rem]">
                  <TextInput
                    label="University"
                    name="university"
                    error={touched.university && errors.university}
                  />
                  <TextInput
                    label="Degree"
                    name="degree"
                    as="select"
                    error={touched.degree && errors.degree}
                  >
                    <option value="Bachelor’s">Bachelor’s</option>
                    <option value="part_time">High School</option>
                    <option value="contract"></option>
                  </TextInput>
                </div>

                {/* company name and location */}
                <div className="flex h-auto w-full flex-row justify-between gap-[0.5rem]">
                  <TextInput
                    label="Company Name"
                    name="company_name"
                    error={touched.company_name && errors.company_name}
                  />
                  <TextInput
                    label="Location"
                    name="location"
                    as="select"
                    error={touched.location && errors.location}
                  >
                    <option value="">Select Location</option>
                    <option value="location1">Location 1</option>
                    <option value="location2">Location 2</option>
                  </TextInput>
                </div>
                {/* start and end date*/}
                <div className="flex h-auto w-full flex-row justify-between gap-[0.5rem]">
                  <TextInput
                    label="Start Date"
                    name="start_date"
                    error={touched.start_date && errors.start_date}
                  />
                  <TextInput
                    label="End Date"
                    name="end_date"
                    error={touched.end_date && errors.end_date}
                  />
                </div>

                <div className="flex h-auto w-full flex-row justify-start">
                  <p className="flex items-end gap-[0.5rem] text-left text-Regular-Body-Medium text-primary-10">
                    <Plus /> Add Education
                  </p>
                </div>

                <div className="h-auto w-full">
                  <Button className={"h-auto w-full"}>Save Changes </Button>
                </div>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};





export default EditResume;
