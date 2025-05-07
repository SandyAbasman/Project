import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

import { Edit, FileText, Upload, UploadIcon } from "lucide-react";
import Button from "../../components/Button";
import EditResume from "./EditResume";

import {
  useGetProfileQuery,
  useUploadProfilePhotoMutation,
  useGetJobExperienceQuery,
  useGetEducationQuery,
} from "../../redux/profileSlice";
import Loading from "../../components/Loading";
import { useState, useRef } from "react";
import { toast } from "react-toastify";
import EmployeeUpperLayout from "../../components/EmployeeUpperLayout";

const Resume = () => {
  const { data: profileData } = useGetProfileQuery();
  const [selectedIndex, setSelectedIndex] = useState(0);
  return (
    <div className="mb-8 flex h-auto w-full flex-col items-start gap-4 bg-inherit md:gap-6 md:px-[1rem]">
      <EmployeeUpperLayout />
      <Tabs selectedIndex={selectedIndex} onSelect={index => setSelectedIndex(index)} className="w-full">
        <TabList className="flex w-full flex-row justify-between text-nowrap md:justify-start md:gap-4">
          {[
            {
              icon: <FileText className="hidden h-5 w-5 md:block" />,
              text: "Preview",
            },
            {
              icon: <Edit className="hidden h-5 w-5 md:block" />,
              text: "Edit Resume",
            },
            {
              icon: <Upload className="hidden h-5 w-5 md:block" />,
              text: "Upload CV",
            },
          ].map((tab, index) => (
            <Tab
              key={index}
              selectedClassName="rounded-full bg-[#466804] text-white"
              className="flex items-center justify-center gap-1 rounded-full border border-primary-40 px-[0.80rem] py-2 text-Medium-Body-Large text-primary-40 hover:cursor-pointer md:gap-2 md:px-[1rem]"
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
          <EditResume setSelectedTab={setSelectedIndex} profileData={profileData} />
        </TabPanel>

        <TabPanel>
          <UploadCV setSelectedTab={setSelectedIndex} />
        </TabPanel>
      </Tabs>
    </div>
  );
};

const ResumeDetails = () => {
  const { data: profileData } = useGetProfileQuery();
  const { data: experienceData } = useGetJobExperienceQuery();
  const { data: educationData } = useGetEducationQuery();

  

  const getFileNameFromURL = (url) => url?.split("_").pop();

  if (!profileData || !experienceData || !educationData) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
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
          {experienceData?.map((exp) => (
            <div key={exp.id} className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-Medium-Title-Medium text-neutral-20">
                  {exp.job_title}
                </h3>
                <p className="text-Medium-Title-Medium text-neutral-40">
                  {exp.company} |{" "}
                  {new Date(exp.start_date).toLocaleString("default", {
                    month: "short",
                    year: "numeric",
                  })}{" "}
                  –{" "}
                  {exp.currently_working_here
                    ? "Present"
                    : new Date(exp.end_date).toLocaleString("default", {
                        month: "short",
                        year: "numeric",
                      })}
                </p>
              </div>
              <ul className="space-y-2 text-Regular-Body-Large text-neutral-40">
                {exp?.job_description?.split("\n").map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="text-Semi-bold-Title-Large text-primary-40">
            Education & Certification
          </h2>
          {educationData?.map((edu) => (
            <div key={edu.id} className="space-y-1">
              <h3 className="text-Medium-Title-Medium text-neutral-20">
                {edu.degree} in {edu.field_of_study}
              </h3>
              <p className="text-Medium-Title-Medium text-neutral-40">
                {edu.university},{" "}
                {edu.currently_in_school
                  ? "Present"
                  : new Date(edu.end_date).getFullYear()}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <div className="flex w-full flex-col gap-6 p-4 md:w-1/3">
        <div className="space-y-6">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Contact
          </h2>
          <div className="space-y-4">
            <ContactItem
              label="Email address"
              value={profileData.email || "N/A"}
            />
            <ContactItem
              label="Phone Number"
              value={profileData.phone || "N/A"}
            />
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
          <div className="flex flex-row flex-wrap items-start gap-2">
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
              <p className="text-sm text-neutral-60">No skills added yet.</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-Semi-bold-Headline-Small text-primary-10">
            Document
          </h2>
          <div>
            <h2 className="text-Semi-bold-Body-Medium text-neutral-20">
              Uploaded CV:
            </h2>
            <p className="text-Regular-Body-Medium text-neutral-60">
              {" "}
              {getFileNameFromURL(profileData.cv)}
            </p>
          </div>

          <a
            href={profileData.cv}
            target="_blank"
            download
            className="flex w-full items-center justify-center gap-2 rounded-full border border-primary-40 bg-white px-4 py-2 text-primary-40 hover:bg-primary-40/10"
          >
            Download Resume
            <UploadIcon className="h-5 w-5" />
          </a>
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

const UploadCV = ({setSelectedTab}) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProfilePhoto] = useUploadProfilePhotoMutation();
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);

    try {
      const formData = new FormData();
      formData.append("cv", file);
      await uploadProfilePhoto(formData).unwrap();
      toast.success("CV uploaded successfully!");
      setTimeout(() => {
        setSelectedTab(0); 
      }, 2000);
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Failed to upload CV. Please try again.");
    }
  };

  return (
    <div className="mt-[4rem] flex w-full flex-col items-center justify-center p-4">
      <div className="flex w-full max-w-[35.6875rem] flex-col items-center gap-4 rounded-xl border-2 border-dashed border-neutral-60 bg-white p-8 md:p-16">
        <img
          src={selectedFile ? "/images/uploadcv.svg" : "/images/uploadcv.svg"}
          className="md:h-15 md:w-15 h-12 w-12"
          alt="Upload CV"
        />
        <div className="space-y-2 text-center">
          <h2 className="text-Semi-bold-Title-Large text-primary-10">
            Drag and drop your CV here
          </h2>
          <p className="text-Medium-Body-Large text-neutral-40">
            Supported: PDF, DOC, DOCX (Max 5MB)
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={handleFileChange}
        />
        <Button
          className="flex gap-2"
          onClick={() => fileInputRef.current.click()}
        >
          <Upload className="h-5 w-5" />
          Browse Files
        </Button>
        {selectedFile && (
          <p className="text-sm text-primary-40">CV: {selectedFile.name}</p>
        )}
      </div>
    </div>
  );
};

export default Resume;
