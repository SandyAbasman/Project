/* eslint-disable react/prop-types */
import { File, Plus, SendHorizonal } from "lucide-react";
import Button from "../../components/Button";

import { TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import { useState } from "react";
import Upperlayout from "../../components/Upperlayout";
import PageTitle from "../../components/PageTitle";

{
  /* required strings from backend */
}
{
  /* "title": "string",
  "location": "string",
  "type": "full_time",
  "status": "draft",
  "salary_range_min": 0,
  "salary_range_max": 0,
  "description": "string",
  "responsibilities": "string",
  "requirements": "string",
  "qualifications": "string",
  "compensation": "string",
  "skills": "string" */
}

export default function Jobs() {
  const [isOverlay, setIsOverlay] = useState(false);
  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit">
      {/* upper level */}
      <Upperlayout />
      <PageTitle
        subTitle=" Manage your job postings and create new opportunies"
        tittle="My Jobs"
      >
        <div>
          <Button className="flex">
            <span>
              <Plus />
            </span>
            Create New Job
          </Button>
        </div>
      </PageTitle>

      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border border-neutral-80 p-[2rem]">
        {/* form label */}
        <h2 className="text-Semi-bold-Title-Large text-primary-10">
          Create New Job Posting
        </h2>

        {/* form  */}
        <Formik
          initialValues={{ identifier: "" }}
          // validationSchema={}
          validateOnChange={false}
          validateOnBlur={false}
          // onSubmit={handleSubmit}
        >
          {() => (
            <Form className="flex h-auto w-full flex-col gap-[1rem]">
              {/* Job title  */}
              <TextInput label="Job Title" name="title" type="text" />
              {/* Job description */}
              <TextInput
                label="Job Description"
                name="description"
                type="text-area"
                className="flex h-[7.25rem] flex-shrink-0 flex-row items-start self-stretch rounded-[0.25rem] px-[1rem] py-[0rem]"
              />

              {/* required skills */}

              {/* to DO:  make the text appear when the text is inputed */}
              <div className="flex h-auto w-full flex-col gap-[0.5rem]">
                <TextInput label="Required Skills" name="skills" type="text" />

                <div className="flex h-auto w-full gap-[0.5rem]">
                  <Button className="flex bg-secondary-40">
                    AutoCad <Plus />
                  </Button>
                  <Button className="flex bg-secondary-40">
                    Plumbing <Plus />
                  </Button>
                  <Button className="flex bg-secondary-40">
                    Carpentry <Plus />
                  </Button>
                </div>
              </div>

              {/* location and job type */}
              <div className="flex h-auto w-full items-center justify-between gap-[2rem]">
                <TextInput label="Location" name="location" as="select">
                  <option>Select Location</option>
                  <option value="location1">location1</option>
                  <option value="location2">location2</option>
                </TextInput>

                {/* job type */}
                <TextInput label="Job Type" name="type" as="select">
                  <option>Select Job Type</option>
                  <option value="Full time">Full time</option>
                  <option value="Part time">Part time</option>
                </TextInput>
              </div>

              {/* salary range */}
              <TextInput
                label="Salary Range"
                name="salary_range_min"
                as="select"
              >
                <option>Select Location</option>
                <option value="Range1">Range1</option>
                <option value="Range2">Range2</option>
              </TextInput>

              <div className="flex h-auto w-full items-center justify-between py-[0.5rem]">
                <Button className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40">
                  Save As Draft
                  <File className="h-[1.25rem] w-[1.25rem]" />
                </Button>
                <Button
                  onClick={() => setIsOverlay(true)}
                  className="flex gap-[0.62rem]"
                >
                  Submit For Apporval
                  <SendHorizonal className="h-[1.25rem] w-[1.25rem]" />
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      {isOverlay && <SubmitForApprovalOverlay setIsOverlay={setIsOverlay} />}
    </div>
  );
}

const SubmitForApprovalOverlay = ({ setIsOverlay }) => (
  <div className="absolute bottom-0 left-0 right-0 top-0 flex h-auto w-full flex-row items-start justify-center bg-[#93939380]/40 py-[1rem]">
    <div className="flex h-auto w-[40rem] flex-shrink-0 flex-col items-center gap-[2rem] rounded-[3rem] bg-white p-[3rem]">
      <div className="flex flex-col items-center justify-start gap-[2rem] self-stretch">
        <img src="/images/warning-circle.svg" />
        <h2 className="text-center text-Medium-Headline-Medium text-primary-10">
          Important Notice Before Posting Your Job
        </h2>
      </div>

      <div className="flex h-auto w-full flex-col items-center justify-start gap-[2rem]">
        <div className="text- flex h-auto w-full flex-col gap-[1.5rem] self-stretch">
          <div className="h-[7.1875rem] items-center justify-center gap-[0.625rem] self-stretch rounded-[1rem] bg-accent-95 p-[1rem]">
            <p className="text-Regular-Title-Medium text-accent-20">
              Once a job is posted, you cannot edit or modify it. Ensure all
              details are correct before submission.
            </p>
          </div>
          <div className="h-[7.1875rem] items-center justify-center gap-[0.625rem] self-stretch rounded-[1rem] bg-secondary-95 p-[1rem]">
            <p className="text-Regular-Title-Medium text-secondary-20">
              Payment is required before your job goes live. Your funded account
              will be used to pay employees after they complete their tasks.
            </p>
          </div>
        </div>

        <div className="flex h-auto w-full flex-col gap-[1rem]">
          <Button>Proceed to Payment</Button>
          <Button
            onClick={() => setIsOverlay(false)}
            className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40"
          >
            Go Back & Edit Job Details
          </Button>
        </div>
      </div>
    </div>
  </div>
);
