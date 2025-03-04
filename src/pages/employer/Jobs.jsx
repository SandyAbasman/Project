import { File, Plus, SendHorizonal } from "lucide-react";
import Button from "../../components/Button";
import Search from "../../components/Search";
import { TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";
import { useState } from "react";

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

      <div className="flex h-auto w-full flex-row items-start justify-between self-stretch bg-white p-[1rem]">
        {/* search bar */}
        <div className="w-2/3">
          <Search />
        </div>

        <div className="flex h-auto w-1/3 flex-row items-center justify-center gap-[1.5rem]">
          <Button className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40">
            <Plus />
            Post a Job
          </Button>

          <div>
            <p className="text-Medium-Body-Large text-primary-10">Blog</p>
          </div>

          <div className="relative h-fit w-fit">
            <img src="/images/bell.svg" className="h-[1.5rem] w-[1.55563rem]" />
            <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
              0
            </span>
            {/* notification count */}
          </div>
        </div>
      </div>

      {/* page title  */}
      <div className="flex h-auto w-full flex-row items-center justify-between">
        <div className="item-start flex flex-shrink-0 flex-col gap-[0.6875rem]">
          <h2 className="text-Semi-bold-Headline-Medium text-primary-10">
            My Jobs
          </h2>
          <p className="text-Regular-Body-Large text-neutral-40">
            Manage your job postings and create new opportunies
          </p>
        </div>

        <div>
          <Button className="flex">
            <span>
              <Plus />
            </span>
            Create New Job
          </Button>
        </div>
      </div>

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

      {isOverlay && <SubmitForApprovalOverlay />}
    </div>
  );
}

const SubmitForApprovalOverlay = () => (
  <div className="absolute bottom-0 left-0 right-0 top-0 flex h-full w-full flex-row items-start justify-center bg-[#93939380]/40 py-[5rem]">
    <div className="flex h-[35rem] w-[40rem] flex-shrink-0 flex-col items-center gap-[5rem] rounded-[3rem] bg-white p-[3rem]"></div>
  </div>
);
