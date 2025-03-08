/* eslint-disable react/prop-types */

import Button from "../../components/Button";
import { TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";

// Plus,

const EditProfile = () => {
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.5rem] rounded-[1.5rem] border border-primary-60 bg-white p-[2rem]">
      <div className="flex h-auto w-full items-center gap-[1rem] bg-white">
        <div className="h-fit w-fit">
          <img src="/images/userImage.svg" />
        </div>
        <div className="flex flex-col items-start gap-[1rem]">
          <div className="flex flex-col items-start justify-center gap-[0.25rem] self-stretch">
            <h2 className="self-stretch text-Semi-bold-Title-Large">
              Company Logo
            </h2>
            <p className="self-stretch text-Regular-Body-Large text-neutral-40">
              Upload a high-resolution logo for your company profile
            </p>
          </div>
          <button className="flex h-auto w-[8.875rem] items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-40 px-[1.5rem] py-[0.375rem] text-white">
            Choose File
          </button>
        </div>
      </div>

      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem]">
        <Formik
          initialValues={{ identifier: "" }}
          // validationSchema={}
          validateOnChange={false}
          validateOnBlur={false}
          // onSubmit={handleSubmit}
        >
          {() => (
            <Form className="flex h-auto w-full flex-col gap-[1rem]">
              <div className="flex h-full w-full items-center justify-between gap-[1rem] self-stretch">
                <TextInput
                  label="Company Name"
                  name="companyName"
                  type="text"
                />
                <TextInput label="Email" name="Email" type="text" />
              </div>
              <div className="flex h-full w-full items-center justify-between gap-[1rem] self-stretch">
                <TextInput label="Email" name="email" type="email" />
                <TextInput label="Phone Number" name="phoneNumber" type="tel" />
              </div>
              <TextInput
                label="Company Description"
                name="description"
                type="text-area"
                className="flex h-[7.25rem] flex-shrink-0 flex-row items-start self-stretch rounded-[0.25rem] px-[1rem] py-[0rem]"
              />
              <div className="flex h-full w-full items-center justify-between gap-[1rem] self-stretch">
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
              <TextInput label="Facebook" name="facebook" type="text" />

              <div className="flex h-auto w-full items-center justify-between py-[0.5rem]">
                <Button className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40">
                  Cancel
                </Button>
                <Button className="flex gap-[0.62rem]">Save changes</Button>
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
