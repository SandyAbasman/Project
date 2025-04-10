import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

import { Edit, FileText, Upload, UploadIcon } from "lucide-react";
import Button from "../../components/Button";
import EditResume from "./EditResume";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";
import { useGetProfileQuery } from "../../redux/profileSlice";
import Loading from "../../components/Loading";

const Resume = () => {
  return (
    <div className="flex h-auto w-full flex-col items-start gap-4 bg-inherit md:gap-6">
      <EmployeeUpperLayout />

      <Tabs defaultIndex={0} className="w-full">
        <TabList className="flex w-full flex-row justify-between text-nowrap md:justify-start md:gap-4">
          {[
            { icon: <FileText className="h-5 w-5" />, text: "Preview" },
            { icon: <Edit className="h-5 w-5" />, text: "Edit Resume" },
            { icon: <Upload className="h-5 w-5" />, text: "Upload CV" },
          ].map((tab, index) => (
            <Tab
              key={index}
              selectedClassName="rounded-full bg-[#466804] text-white"
              className="flex items-center justify-center gap-1 rounded-full border border-primary-40 px-[0.5rem] py-2 text-Medium-Body-Large text-primary-40 hover:cursor-pointer md:gap-2"
            >
              {tab.icon}
              {tab.text}
            </Tab>
          ))}
        </TabList>

        <TabPanel>
          <ResumeDetails />
        </TabPanel>

        <TabPanel>
          <EditResume />
        </TabPanel>

        <TabPanel>
          <UploadCV />
        </TabPanel>
      </Tabs>
    </div>
  );
};

const ResumeDetails = () => {
  const { data: profileData } = useGetProfileQuery();
  if (!profileData) {
    return <div className="min-h-screen grid place-items-center w-full">
      <Loading />
    </div>
  }
  return (
    <div className="mt-4 flex flex-col gap-4 rounded-xl bg-white p-2 md:flex-row">
      {/* Main Content */}
      <div className="flex w-full flex-col gap-6 p-4 md:w-2/3">
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-Semi-bold-Headline-Small text-primary-10">
              {profileData.name + " " + profileData.last_name}
            </h2>
            <p className="text-Regular-Title-Medium text-neutral-40">
              {profileData.current_role || "N/A"}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-Semi-bold-Title-Large text-primary-40">Bio</h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              {profileData.bio || "N/A"}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-Semi-bold-Title-Large text-primary-40">
            Job Experience
          </h2>
          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-Medium-Title-Medium text-neutral-20">
                Senior Civil Engineer
              </h3>
              <p className="text-Medium-Title-Medium text-neutral-40">
                GreenBuild Construction Ltd | Jan 2020 – Present
              </p>
            </div>
            <ul className="space-y-2 text-Regular-Body-Large text-neutral-40">
              <li>• Conducted detailed structural analysis...</li>
              <li>• Optimized construction workflows...</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-Semi-bold-Title-Large text-primary-40">
            Education & Certification
          </h2>
          <div className="space-y-1">
            <h3 className="text-Medium-Title-Medium text-neutral-20">
              Bachelor of Science in Civil Engineering
            </h3>
            <p className="text-Medium-Title-Medium text-neutral-40">
              University of Lagos, 2015
            </p>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="flex w-full flex-col gap-6 p-4 md:w-1/3">
        <div className="space-y-6">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Contact
          </h2>
          <div className="space-y-4">
            <ContactItem label="Email address" value={profileData.email || "N/A"} />
            <ContactItem label="Phone Number" value={profileData.phone || "N/A"} />
            <ContactItem
              label="Portfolio Website"
              value={profileData.website}
            />
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Skills
          </h2>
          <div className="flex flex-col items-start gap-2">
            {profileData?.skills?.length > 0 ? (
              profileData.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex h-9 w-fit items-center justify-start rounded-full bg-secondary-60 px-4 text-start text-Regular-Body-Medium text-white"
                >
                  {skill.name}
                </div>
              ))
            ) : (
              <p className="text-sm text-neutral-60">No skills added yet.</p>)}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Document
          </h2>
          <Button className="flex w-full border border-primary-40 bg-white text-primary-40 hover:bg-primary-40/10">
            Download Resume
            <UploadIcon className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

const ContactItem = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-Regular-Body-Large text-neutral-40">{label}</p>
    <p className="text-Medium-Body-Large text-primary-10">{value}</p>
  </div>
);

const UploadCV = () => {
  return (
    <div className="mt-4 flex items-center justify-center p-4">
      <div className="flex w-full max-w-[35.6875rem] flex-col items-center gap-4 rounded-xl border-2 border-dashed border-neutral-60 bg-white p-8 md:p-16">
        <img
          src="/images/uploadcv.svg"
          className="md:h-15 md:w-15 h-12 w-12"
          alt="Upload CV"
        />
        <div className="space-y-2 text-center">
          <h2 className="text-Semi-bold-Title-Large text-primary-10">
            Drag and drop your CV here
          </h2>
          <p className="text-Medium-Body-Large text-neutral-40">
            Support PDF, DOC, DOCX (Max 5mb)
          </p>
        </div>
        <Button className="flex gap-2">
          <Upload className="h-5 w-5" />
          Browse Files
        </Button>
      </div>
    </div>
  );
};

export default Resume;
