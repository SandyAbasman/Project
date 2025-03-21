/* eslint-disable react/prop-types */
// import Button from "../../components/Button";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Upperlayout from "../../components/Upperlayout";
import { Edit, FileText, Upload, UploadIcon } from "lucide-react";
import Button from "../../components/Button";
import EditResume from "./EditResume";

const Resume = () => {
  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <Tabs defaultIndex={0} className="flex h-auto w-full flex-col gap-[2rem]">
        <TabList className="flex h-auto w-[100%] flex-row justify-start gap-[2rem]">
          <Tab
            selectedClassName="rounded-[6.25rem]  flex gap-[0.62rem] bg-[#466804] text-white outline-none"
            className="flex items-center justify-center gap-[0.62rem] rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            <FileText className="h-[1.25rem] w-[1.25rem]" />
            Preview
          </Tab>
          <Tab
            selectedClassName="rounded-[6.25rem] flex  gap-[0.62rem] bg-[#466804] text-white outline-none"
            className="flex items-center justify-center gap-[0.62rem] rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            <Edit />
            Edit Resume
          </Tab>
          <Tab
            selectedClassName="rounded-[6.25rem] flex  gap-[0.62rem]   bg-[#466804] text-white outline-none"
            className="flex items-center justify-center gap-[0.62rem] rounded-[6.25rem] border border-primary-40 px-[1.5rem] py-[0.75rem] text-center text-Medium-Body-Large text-primary-40 hover:cursor-pointer"
          >
            <Upload />
            Upload CV
          </Tab>
        </TabList>

        {/* resume details */}
        <TabPanel>
          <ResumeDetails />
        </TabPanel>

        {/* edit resume*/}
        <TabPanel>
          <EditResume />
        </TabPanel>

        {/* upload cv  */}
        <TabPanel>
          <UploadCV />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Resume;

const ResumeDetails = () => {
  return (
    <div className="flex h-auto w-full flex-row items-start gap-[1.25rem] self-stretch rounded-[1.5rem] bg-white p-[0.5rem]">
      <div className="flex h-auto w-2/3 flex-col items-center gap-[2.5rem] p-[2rem]">
        <div className="flex h-auto w-full flex-col gap-[1rem]">
          <div className="flex h-auto w-full flex-col gap-[0.5rem]">
            <h2 className="text-Semi-bold-Headline-Small text-primary-10">
              Andrew Smith
            </h2>
            <p className="text-Regular-Title-Medium text-neutral-40">
              Architect
            </p>
          </div>
          {/* BIO */}
          <div className="flex h-auto w-full flex-col gap-[0.5rem]">
            <h2 className="text-Semi-bold-Title-Large text-primary-40">Bio</h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              Hi, I’m Andrew, a passionate and experienced Civil Engineer with 4
              years in the construction industry. I specialize in structural
              design, project management and cost estimation, and I have
              successfully led diverse teams, delivered projects on time,
              optimized resources.
            </p>
          </div>
        </div>

        {/* Job Experience  */}
        <div className="flex h-auto w-full flex-col gap-[1rem]">
          <h2 className="text-Semi-bold-Title-Large text-primary-40">
            Job Experience
          </h2>

          <div className="flex h-auto w-full flex-col gap-[1rem]">
            <div className="flex h-auto w-full flex-col gap-[0.1rem]">
              <h3 className="text-Medium-Title-Medium text-neutral-20">
                Senior Civil Engineer
              </h3>
              <p className="text-Medium-Title-Medium text-neutral-40">
                GreenBuild Construction Ltd | Jan 2020 – Present
              </p>
            </div>
            <div>
              <ul className="text-Regular-Body-Large text-neutral-40">
                <li>
                  Conducted detailed structural analysis to ensure projects met
                  safety, regulatory, and environmental standards.
                </li>
                <li>
                  Optimized construction workflows, reducing project timelines
                  by 20% through strategic planning and technology adoption.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="flex h-auto w-full flex-col gap-[1rem]">
          <h2 className="text-Semi-bold-Title-Large text-primary-40">
            Education & Certification
          </h2>

          <div className="flex h-auto w-full flex-col gap-[0.5rem]">
            <h3 className="text-Medium-Title-Medium text-neutral-20">
              Bachelor of Science in Civil Engineering
            </h3>
            <p className="text-Medium-Title-Medium text-neutral-40">
              University of Lagos, 2015
            </p>
          </div>
        </div>
      </div>

      {/* contact */}
      <div className="flex h-auto w-1/3 flex-col gap-[2.5rem] p-[2rem]">
        {/* contact */}

        <div className="flex h-auto w-full flex-col gap-[2rem]">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Contact
          </h2>
          <div className="flex h-auto w-full flex-col gap-[0.5rem]">
            <p className="text-Regular-Body-Large text-neutral-40">
              Email address
            </p>
            <p className="text-Medium-Body-Large text-primary-10">
              andrewsmith@gmail.com
            </p>
          </div>
          <div className="flex h-auto w-full flex-col gap-[0.5rem]">
            <p className="text-Regular-Body-Large text-neutral-40">
              Phone Number
            </p>
            <p className="text-Medium-Body-Large text-primary-10">
              +234 708 000 0000
            </p>
          </div>
          <div className="flex h-auto w-full flex-col gap-[0.5rem]">
            <p className="text-Regular-Body-Large text-neutral-40">
              Portfolio Website
            </p>
            <p className="text-Medium-Body-Large text-primary-10">
              https://www.dribbble.com/...
            </p>
          </div>
        </div>
        {/* skills */}
        <div className="flex h-auto w-full flex-col gap-[2rem]">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Skills
          </h2>

          <div className="flex h-auto w-full flex-col gap-[1rem]">
            <div className="flex h-[2.25rem] w-[10.8125rem] shrink-0 items-center justify-center gap-[0.5rem] rounded-[6.25rem] bg-secondary-60 px-[0.5rem] py-[0.5rem] text-center text-Regular-Body-Medium text-white">
              Structural Design
            </div>
            <div className="flex h-[2.25rem] w-[10.8125rem] shrink-0 items-center justify-center gap-[0.5rem] rounded-[6.25rem] bg-secondary-60 px-[0.5rem] py-[0.5rem] text-center text-Regular-Body-Medium text-white">
              AutoCAD
            </div>
            <div className="flex h-[2.25rem] w-[10.8125rem] shrink-0 items-center justify-center gap-[0.5rem] rounded-[6.25rem] bg-secondary-60 px-[0.5rem] py-[0.5rem] text-center text-Regular-Body-Medium text-white">
              Cost Estimation
            </div>
          </div>
        </div>
        {/* document */}
        <div className="flex h-auto w-full flex-col gap-[1.5rem]">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Document
          </h2>
          <Button
            className={"flex border border-primary-40 bg-white text-primary-40"}
          >
            Download Resume
            <UploadIcon className="h-[1.25rem] w-[1.25rem]" />
          </Button>
        </div>
      </div>
    </div>
  );
};

const UploadCV = () => {
  return (
    <div className="flex h-full w-full flex-row items-center justify-center px-[10rem] py-[1rem]">
      <div className="flex w-[35.6875rem] flex-col items-center gap-[1.5rem] rounded-[1.5rem] border border-dashed border-neutral-60 bg-white p-[6.25rem]">
        <img src="/images/uploadcv.svg" className="h-[3.75rem] w-[3.75rem]" />

        <div className="flex flex-col gap-[1rem]">
          <h2 className="text-center text-Semi-bold-Title-Large text-primary-10">
            Drag and drop your CV here
          </h2>
          <p className="text-Medium-Body-Large text-neutral-40">
            Support PDF, DOC, DOCX (Max 5mb)
          </p>
        </div>
        <Button className="flex">
          <Upload />
          Browse Files
        </Button>
      </div>
    </div>
  );
};
