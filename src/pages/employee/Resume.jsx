import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

import { Download, Edit, FileText, Upload } from "lucide-react";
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

function normalizeListResponse(raw) {
  if (Array.isArray(raw)) return raw.filter(Boolean);
  if (Array.isArray(raw?.results)) return raw.results.filter(Boolean);
  if (Array.isArray(raw?.data)) return raw.data.filter(Boolean);
  return [];
}

function getProfileSkills(profile) {
  if (Array.isArray(profile?.skills)) return profile.skills;
  if (Array.isArray(profile?.skill_items)) return profile.skill_items;
  return [];
}

const RESUME_COMPLETION_CHECKS = [
  (profile) => String(profile?.name ?? "").trim() !== "",
  (profile) => String(profile?.last_name ?? "").trim() !== "",
  (profile) => String(profile?.current_role ?? "").trim() !== "",
  (profile) => String(profile?.bio ?? "").trim() !== "",
  (profile) => String(profile?.email ?? "").trim() !== "",
  (profile) =>
    String(profile?.phone ?? profile?.phone_number ?? "").trim() !== "",
  (profile) => getProfileSkills(profile).length > 0,
  (profile) => String(profile?.cv ?? "").trim() !== "",
  (_profile, experience) => normalizeListResponse(experience).length > 0,
  (_profile, _experience, education) =>
    normalizeListResponse(education).length > 0,
];

function getResumeCompletionPercent(profile, experience, education) {
  const total = RESUME_COMPLETION_CHECKS.length;
  const completed = RESUME_COMPLETION_CHECKS.filter((check) =>
    check(profile, experience, education),
  ).length;
  return Math.round((completed / total) * 100);
}

const Resume = () => {
  const { data: profileData } = useGetProfileQuery();
  const [selectedIndex, setSelectedIndex] = useState(0);
  return (
    <div className="mb-8 flex h-auto w-full flex-col items-stretch gap-4 bg-inherit md:gap-6">
      <EmployeeUpperLayout />
      <Tabs selectedIndex={selectedIndex} onSelect={index => setSelectedIndex(index)} className="w-full">
        <TabList className="flex w-full flex-row flex-wrap justify-start gap-1.5 text-nowrap md:gap-4">
          {[
            {
              icon: (
                <FileText className="hidden h-5 w-5 shrink-0 transition-colors duration-200 md:block" />
              ),
              text: "Preview",
            },
            {
              icon: (
                <Edit className="hidden h-5 w-5 shrink-0 transition-colors duration-200 md:block" />
              ),
              text: "Edit Resume",
            },
            {
              icon: (
                <Upload className="hidden h-5 w-5 shrink-0 transition-colors duration-200 md:block" />
              ),
              text: "Upload CV",
            },
          ].map((tab, index) => (
            <Tab
              key={index}
              selectedClassName="!rounded-full !border-primary-40 !bg-primary-40 !text-white transition-colors duration-200 hover:!bg-primary-30 hover:!text-white"
              className="group flex items-center justify-center gap-1 rounded-full border border-primary-40 bg-transparent px-[0.80rem] py-2 text-Medium-Body-Large text-primary-40 transition-colors duration-200 hover:cursor-pointer hover:!border-primary-40 hover:!bg-primary-40 hover:text-white md:gap-2 md:px-[1rem]"
            >
              {tab.icon}
              {tab.text}
            </Tab>
          ))}
        </TabList>

        <TabPanel className="mt-6 md:mt-8">
          <ResumeDetails />
        </TabPanel>

        <TabPanel className="mt-6 md:mt-8">
          <EditResume setSelectedTab={setSelectedIndex} profileData={profileData} />
        </TabPanel>

        <TabPanel className="mt-6 md:mt-8">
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

  if (!profileData || !experienceData || !educationData) {
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );
  }
  const formatExpRange = (exp) => {
    const start = new Date(exp.start_date).toLocaleString("default", {
      month: "short",
      year: "numeric",
    });
    const end = exp.currently_working_here
      ? "Present"
      : new Date(exp.end_date).toLocaleString("default", {
          month: "short",
          year: "numeric",
        });
    return `${start} – ${end}`;
  };
  const experienceList = normalizeListResponse(experienceData);
  const educationList = normalizeListResponse(educationData);
  const skillList = getProfileSkills(profileData);
  const completionPercent = getResumeCompletionPercent(
    profileData,
    experienceData,
    educationData,
  );

  return (
    <div className="mt-4 w-full max-w-full rounded-3xl bg-primary-100 px-0 py-2 sm:px-2 md:px-2 md:py-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-stretch lg:gap-5">
        {/* Left: white column with mint section cards (Figma 938:25047) */}
        <div className="flex min-h-0 min-w-0 w-full max-w-full flex-1 flex-col gap-10 overflow-hidden rounded-2xl bg-white px-2 pt-0">
          <section className="flex flex-col gap-2 rounded-b-lg rounded-t-2xl bg-secondary-95 p-6">
            <div className="mb-2 flex w-full flex-col gap-1">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-90">
                <div
                  className="h-full rounded-full bg-primary-40 transition-[width] duration-500"
                  style={{ width: `${completionPercent}%` }}
                  aria-hidden
                />
              </div>
              <p className="text-Regular-Body-Small text-neutral-60">
                Resume completion: {completionPercent}%
              </p>
            </div>
            <ResumeSectionHeader>Personal Details</ResumeSectionHeader>
            <div className="flex flex-col items-start">
              <p className="text-Semi-bold-Title-Medium text-primary-10">
                {`${profileData.name} ${profileData.last_name}`.trim()}
              </p>
              <p className="text-Regular-Title-Small text-neutral-40 tracking-wide">
                {profileData.current_role || "N/A"}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-Semi-bold-Title-Large text-primary-10">Bio</h3>
              <p className="whitespace-pre-wrap text-Regular-Body-Large leading-6 tracking-wide text-neutral-40">
                {profileData.bio || "N/A"}
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-4 rounded-lg bg-secondary-95 p-6">
            <ResumeSectionHeader>Job Experience</ResumeSectionHeader>
            <div className="flex flex-col gap-6">
              {experienceList.map((exp) => (
                <div key={exp.id} className="flex flex-col gap-4">
                  <div>
                    <p className="text-Medium-Title-Medium text-neutral-20">
                      {exp.job_title}
                    </p>
                    <p className="text-Regular-Body-Large tracking-wide text-neutral-40">
                      {exp.company} | {formatExpRange(exp)}
                    </p>
                  </div>
                  {exp?.job_description?.trim() ? (
                    <ul className="list-disc space-y-2 pl-6 text-Regular-Body-Large leading-6 tracking-wide text-neutral-40">
                      {exp.job_description
                        .split("\n")
                        .map((line) => line.trim())
                        .filter(Boolean)
                        .map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4 rounded-lg bg-secondary-95 p-6">
            <ResumeSectionHeader>
              Education and Certifications
            </ResumeSectionHeader>
            <div className="flex flex-col gap-4">
              {educationList.map((edu) => (
                <div key={edu.id}>
                  <p className="text-base font-semibold leading-8 text-primary-10">
                    {edu.degree} in {edu.field_of_study}
                  </p>
                  <p className="text-Regular-Body-Large text-neutral-40">
                    {edu.university},{" "}
                    {edu.currently_in_school
                      ? "Present"
                      : new Date(edu.end_date).getFullYear()}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: mint column with nested white cards (Figma 938:25070) */}
        <aside className="flex w-full max-w-full shrink-0 flex-col justify-between gap-6 self-stretch rounded-2xl bg-secondary-95 p-4 sm:p-6 lg:min-h-0 lg:w-[min(100%,20.75rem)]">
          {/* Figma 938:25071 — Contact */}
          <div className="flex flex-col items-start justify-center gap-4 rounded-lg bg-white p-6">
            <ResumeSectionHeader>Contact</ResumeSectionHeader>
            <div className="flex w-full flex-col gap-4">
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
                truncate
                link
              />
            </div>
          </div>

          {/* Figma 938:25086 — Skills; mobile rhythm matches profile preview (keep secondary-60 chips). */}
          <div className="flex flex-col gap-[0.2rem] rounded-lg bg-white p-6 md:gap-4">
            <ResumeSectionHeader>Skills</ResumeSectionHeader>
            <div className="flex max-md:mt-2 flex-wrap items-start gap-x-2 gap-y-[0.4rem] md:mt-0 md:min-h-[155px] md:flex-col md:flex-nowrap md:gap-x-0 md:gap-y-3">
              {skillList.length > 0 ? (
                skillList.map((skill, index) => (
                  <div
                    key={skill?.id ?? `${String(skill)}-${index}`}
                    className="flex h-9 w-fit items-center justify-center rounded-full bg-secondary-60 px-3 py-2 text-Regular-Body-Medium text-white"
                  >
                    <span className="whitespace-nowrap">
                      {typeof skill === "string" ? skill : skill?.name}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-Regular-Body-Medium text-neutral-60">
                  No skills added yet.
                </p>
              )}
            </div>
          </div>

          {/* Figma 938:25101 — Documents */}
          <div className="flex flex-col items-stretch gap-4 rounded-lg bg-white p-6 opacity-80">
            <ResumeSectionHeader>Documents</ResumeSectionHeader>
            <a
              href={profileData.cv || undefined}
              target="_blank"
              rel="noopener noreferrer"
              download
              className={`group flex w-full items-center justify-center gap-[0.62rem] rounded-full border border-primary-40 bg-transparent px-6 py-3 text-Medium-Body-Large tracking-wide text-primary-40 transition-colors duration-200 hover:!bg-primary-40 hover:text-white md:justify-start ${
                !profileData.cv ? "pointer-events-none opacity-50" : ""
              }`}
            >
              Download Resume
              <Download
                className="size-5 shrink-0 transition-colors duration-200 group-hover:text-white"
                aria-hidden
              />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
};

const ResumeSectionHeader = ({ children }) => (
  <div className="flex w-full min-w-0 max-w-full flex-col self-stretch">
    <h2 className="pb-2 text-Semi-bold-Headline-Small text-primary-10">{children}</h2>
    <div
      className="h-[0.5px] w-full max-w-full shrink-0 bg-black"
      aria-hidden
    />
  </div>
);

const normalizeWebHref = (value) => {
  const t = String(value ?? "").trim();
  if (!t) return null;
  try {
    if (/^https?:\/\//i.test(t)) return new URL(t).href;
    return new URL(`https://${t.replace(/^\/+/, "")}`).href;
  } catch {
    return null;
  }
};

const ContactItem = ({ label, value, truncate: doTruncate, link }) => {
  const raw =
    value != null && String(value).trim() !== "" ? String(value) : "N/A";
  const href = link && raw !== "N/A" ? normalizeWebHref(raw) : null;
  const valueClass = `block w-full text-Medium-Body-Large font-medium tracking-wide text-primary-10 ${
    doTruncate ? "truncate" : ""
  }`;

  return (
    <div className="flex min-w-0 flex-col items-start gap-0">
      <p className="whitespace-nowrap text-Regular-Body-Large tracking-wide text-neutral-40">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${valueClass} underline-offset-2 hover:underline`}
          title={raw}
        >
          {raw}
        </a>
      ) : (
        <p className={valueClass}>{raw}</p>
      )}
    </div>
  );
};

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
